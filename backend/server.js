
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const pool = require("./db");
const multer = require("multer");
const { randomUUID } = require("crypto");
const supabase = require("./supabase");
const app = express();
const PORT = 3000;

// ========================================
// MIDDLEWARE
// ========================================

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());
// ========================================
// OFFICIAL PDF UPLOAD CONFIGURATION
// ========================================
// ========================================
// STUDENT AVATAR IMAGE UPLOAD
// ========================================

const avatarUpload = multer({
    storage: multer.memoryStorage(),

    limits: {
        fileSize: 3 * 1024 * 1024,
        files: 1
    },

    fileFilter: (req, file, callback) => {
        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.mimetype)) {
            return callback(
                new Error("Only JPG, PNG, and WEBP images are allowed.")
            );
        }

        callback(null, true);
    }
});

function handleAvatarUpload(req, res, next) {
    avatarUpload.single("avatar")(req, res, (error) => {
        if (error) {
            return res.status(400).json({
                message: error.code === "LIMIT_FILE_SIZE"
                    ? "Profile pictures must be 3 MB or smaller."
                    : error.message
            });
        }

        next();
    });
}
const pdfUpload = multer({
    storage: multer.memoryStorage(),

    limits: {
        fileSize: 25 * 1024 * 1024,
        files: 1
    },

    fileFilter: (req, file, callback) => {
        if (file.mimetype !== "application/pdf") {
            return callback(new Error("Only PDF files are allowed."));
        }

        callback(null, true);
    }
});

function handlePdfUpload(req, res, next) {
    pdfUpload.single("document")(req, res, (error) => {
        if (error) {
            return res.status(400).json({
                message: error.code === "LIMIT_FILE_SIZE"
                    ? "PDF must be 25 MB or smaller."
                    : error.message
            });
        }

        next();
    });
}

// Verify logged-in users
function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            message: "Access denied. Please log in."
        });
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;
        next();

    } catch (error) {
        return res.status(403).json({
            message: "Invalid or expired login session."
        });
    }
}

// Administrator-only access
function requireAdmin(req, res, next) {
    if (req.user.role !== "admin") {
        return res.status(403).json({
            message: "Administrator access required."
        });
    }

    next();
}

// ========================================
// HOME AND HEALTH CHECK
// ========================================

app.get("/", (req, res) => {
    res.send("Madrasah Learning API is running!");
});

app.get("/api/health", (req, res) => {
    res.json({
        status: "healthy",
        message: "Backend is working!"
    });
});

// ========================================
// USER LOGIN
// ========================================

app.post("/api/login", async (req, res) => {
    try {
        const { email, password, role } = req.body;

        if (!email || !password || !role) {
            return res.status(400).json({
                message: "Email, password and account type are required."
            });
        }

        if (!["student", "teacher", "admin"].includes(role)) {
            return res.status(400).json({
                message: "Invalid account type."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const result = await pool.query(
            `SELECT
                id,
                full_name,
                email,
                password_hash,
                role,
                account_status
             FROM users
             WHERE email = $1`,
            [normalizedEmail]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        const user = result.rows[0];

        const passwordMatches = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!passwordMatches || user.role !== role) {
            return res.status(401).json({
                message: "Invalid email, password, or account type."
            });
        }

        if (user.account_status !== "approved") {
            return res.status(403).json({
                message: user.account_status === "pending"
                    ? "Your teacher application is awaiting approval."
                    : "This account is not approved. Please contact an administrator."
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "30d"
            }
        );

        return res.json({
            message: "Login successful!",
            token,
            user: {
                id: user.id,
                fullName: user.full_name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Something went wrong during login."
        });
    }
});

// ========================================
// USER REGISTRATION
// ========================================

app.post("/api/register", async (req, res) => {
    try {
        const { fullName, email, password, role } = req.body;

        if (!fullName || !email || !password || !role) {
            return res.status(400).json({
                message: "All fields are required."
            });
        }

        if (!["student", "teacher"].includes(role)) {
            return res.status(400).json({
                message: "Please select Student or Teacher."
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({
                message: "Please enter a valid email address."
            });
        }

        const existingUser = await pool.query(
            "SELECT id FROM users WHERE email = $1",
            [normalizedEmail]
        );

        if (existingUser.rows.length > 0) {
            return res.status(409).json({
                message: "An account with this email already exists."
            });
        }

        const passwordHash = await bcrypt.hash(password, 12);

        const accountStatus =
            role === "student" ? "approved" : "pending";

        const result = await pool.query(
            `INSERT INTO users
                (full_name, email, password_hash, role, account_status)
             VALUES ($1, $2, $3, $4, $5)
             RETURNING id, full_name, email, role, account_status, created_at`,
            [
                fullName.trim(),
                normalizedEmail,
                passwordHash,
                role,
                accountStatus
            ]
        );

        return res.status(201).json({
            message: role === "student"
                ? "Student account created successfully!"
                : "Teacher application submitted! Awaiting approval.",
            user: result.rows[0]
        });

    } catch (error) {
        console.error("Registration error:", error);

        return res.status(500).json({
            message: "Something went wrong during registration."
        });
    }
});
// ========================================
// STUDENT: UPDATE PROFILE
// ========================================

app.patch(
    "/api/student/profile",
    authenticateToken,
    async (req, res) => {
        try {
            if (req.user.role !== "student") {
                return res.status(403).json({
                    message: "Only students can update their profile."
                });
            }

            const { fullName } = req.body;

            if (
                typeof fullName !== "string" ||
                !fullName.trim() ||
                fullName.trim().length > 100
            ) {
                return res.status(400).json({
                    message: "Please enter a valid name (maximum 100 characters)."
                });
            }

            const result = await pool.query(
                `UPDATE users
                 SET full_name = $1
                 WHERE id = $2
                   AND role = 'student'
                 RETURNING id, full_name, email`,
                [fullName.trim(), req.user.id]
            );

            if (result.rows.length === 0) {
                return res.status(404).json({
                    message: "Student profile not found."
                });
            }

            return res.json({
                message: "Profile updated successfully!",
                user: result.rows[0]
            });

        } catch (error) {
            console.error("Update profile error:", error);

            return res.status(500).json({
                message: "Could not update your profile."
            });
        }
    }
);
// ========================================
// TEACHER: UPDATE PROFILE
// ========================================

app.patch(
    "/api/teacher/profile",
    authenticateToken,
    async (req, res) => {
        try {
            if (req.user.role !== "teacher") {
                return res.status(403).json({
                    message: "Only teachers can update their profile."
                });
            }

            const { fullName } = req.body;

            if (
                typeof fullName !== "string" ||
                !fullName.trim() ||
                fullName.trim().length > 100
            ) {
                return res.status(400).json({
                    message: "Please enter a valid name (maximum 100 characters)."
                });
            }

            const result = await pool.query(
                `UPDATE users
                 SET full_name = $1
                 WHERE id = $2
                   AND role = 'teacher'
                 RETURNING id, full_name, email`,
                [fullName.trim(), req.user.id]
            );

            if (result.rows.length === 0) {
                return res.status(404).json({
                    message: "Teacher profile not found."
                });
            }

            return res.json({
                message: "Profile updated successfully!",
                user: result.rows[0]
            });

        } catch (error) {
            console.error("Update teacher profile error:", error);

            return res.status(500).json({
                message: "Could not update your profile."
            });
        }
    }
);
// ========================================
// TEACHER: RESET PROFILE AVATAR
// ========================================

app.patch(
    "/api/teacher/avatar/reset",
    authenticateToken,
    async (req, res) => {
        try {
            if (req.user.role !== "teacher") {
                return res.status(403).json({
                    message: "Only teachers can reset their avatar."
                });
            }

            const result = await pool.query(
                `UPDATE users
                 SET avatar_type = 'initial',
                     avatar_url = NULL
                 WHERE id = $1
                   AND role = 'teacher'
                 RETURNING id, full_name, email, avatar_type, avatar_url`,
                [req.user.id]
            );

            if (result.rows.length === 0) {
                return res.status(404).json({
                    message: "Teacher profile not found."
                });
            }

            return res.json({
                message: "Profile picture reset successfully!",
                user: result.rows[0]
            });

        } catch (error) {
            console.error("Reset teacher avatar error:", error);

            return res.status(500).json({
                message: "Could not reset your profile picture."
            });
        }
    }
);
// ========================================
// STUDENT: UPLOAD PROFILE AVATAR
// ========================================

app.post(
    "/api/student/avatar",
    authenticateToken,
    handleAvatarUpload,
    async (req, res) => {
        let uploadedPath = null;

        try {
            if (req.user.role !== "student") {
                return res.status(403).json({
                    message: "Only students can upload profile pictures."
                });
            }

            if (!req.file) {
                return res.status(400).json({
                    message: "Please select an image."
                });
            }

            const extensionMap = {
                "image/jpeg": "jpg",
                "image/png": "png",
                "image/webp": "webp"
            };

            const extension = extensionMap[req.file.mimetype];

            const { randomUUID } = require("crypto");

            uploadedPath =
                `${req.user.id}/${randomUUID()}.${extension}`;

            const { error: uploadError } = await supabase.storage
                .from("madrasah-student-avatars")
                .upload(uploadedPath, req.file.buffer, {
                    contentType: req.file.mimetype,
                    upsert: false
                });

            if (uploadError) {
                console.error("Avatar upload error:", uploadError);

                return res.status(500).json({
                    message: "Could not upload your profile picture."
                });
            }

            const result = await pool.query(
                `UPDATE users
                 SET avatar_type = 'uploaded',
                     avatar_url = $1
                 WHERE id = $2
                   AND role = 'student'
                 RETURNING id, full_name, email, avatar_type, avatar_url`,
                [uploadedPath, req.user.id]
            );

            if (result.rows.length === 0) {
                await supabase.storage
                    .from("madrasah-student-avatars")
                    .remove([uploadedPath]);

                return res.status(404).json({
                    message: "Student profile not found."
                });
            }

            return res.json({
                message: "Profile picture uploaded successfully!",
                user: result.rows[0]
            });

        } catch (error) {
            console.error("Avatar upload error:", error);

            if (uploadedPath) {
                await supabase.storage
                    .from("madrasah-student-avatars")
                    .remove([uploadedPath]);
            }

            return res.status(500).json({
                message: "Could not update your profile picture."
            });
        }
    }
);
// ========================================
// TEACHER: UPLOAD PROFILE AVATAR
// ========================================

app.post(
    "/api/teacher/avatar",
    authenticateToken,
    handleAvatarUpload,
    async (req, res) => {
        let uploadedPath = null;

        try {
            if (req.user.role !== "teacher") {
                return res.status(403).json({
                    message: "Only teachers can upload profile pictures."
                });
            }

            if (!req.file) {
                return res.status(400).json({
                    message: "Please select an image."
                });
            }

            const extensionMap = {
                "image/jpeg": "jpg",
                "image/png": "png",
                "image/webp": "webp"
            };

            const extension = extensionMap[req.file.mimetype];

            if (!extension) {
                return res.status(400).json({
                    message: "Unsupported image format."
                });
            }

            const { randomUUID } = require("crypto");

            uploadedPath =
                `${req.user.id}/${randomUUID()}.${extension}`;

            const { error: uploadError } = await supabase.storage
                .from("madrasah-teacher-avatars")
                .upload(uploadedPath, req.file.buffer, {
                    contentType: req.file.mimetype,
                    upsert: false
                });

            if (uploadError) {
                console.error("Teacher avatar upload error:", uploadError);

                return res.status(500).json({
                    message: "Could not upload your profile picture."
                });
            }

            const result = await pool.query(
                `UPDATE users
                 SET avatar_type = 'uploaded',
                     avatar_url = $1
                 WHERE id = $2
                   AND role = 'teacher'
                 RETURNING id, full_name, email, avatar_type, avatar_url`,
                [uploadedPath, req.user.id]
            );

            if (result.rows.length === 0) {
                await supabase.storage
                    .from("madrasah-teacher-avatars")
                    .remove([uploadedPath]);

                return res.status(404).json({
                    message: "Teacher profile not found."
                });
            }

            return res.json({
                message: "Profile picture uploaded successfully!",
                user: result.rows[0]
            });

        } catch (error) {
            console.error("Teacher avatar upload error:", error);

            if (uploadedPath) {
                await supabase.storage
                    .from("madrasah-teacher-avatars")
                    .remove([uploadedPath]);
            }

            return res.status(500).json({
                message: "Could not update your profile picture."
            });
        }
    }
);
// ========================================
// STUDENT: GET PROFILE AVATAR
// ========================================

app.get(
    "/api/student/avatar",
    authenticateToken,
    async (req, res) => {
        try {
            if (req.user.role !== "student") {
                return res.status(403).json({
                    message: "Only students can access this route."
                });
            }

            const result = await pool.query(
                `SELECT avatar_type, avatar_url
                 FROM users
                 WHERE id = $1
                   AND role = 'student'`,
                [req.user.id]
            );

            if (result.rows.length === 0) {
                return res.status(404).json({
                    message: "Student profile not found."
                });
            }

            const { avatar_type, avatar_url } = result.rows[0];

            if (avatar_type === "illustrated") {
    return res.json({
        avatarType: "illustrated",
        avatarUrl: null,
        avatarKey: avatar_url
    });
}

if (avatar_type !== "uploaded" || !avatar_url) {
    return res.json({
        avatarType: "initial",
        avatarUrl: null,
        avatarKey: null
    });
}

            // Only allow this student to access their own image.
            if (!avatar_url.startsWith(`${req.user.id}/`)) {
                return res.status(403).json({
                    message: "Invalid avatar location."
                });
            }

            const { data, error } = await supabase.storage
                .from("madrasah-student-avatars")
                .createSignedUrl(avatar_url, 60 * 60);

            if (error) {
                console.error("Avatar URL error:", error);

                return res.status(500).json({
                    message: "Could not load profile picture."
                });
            }

            return res.json({
                avatarType: "uploaded",
                avatarUrl: data.signedUrl
            });

        } catch (error) {
            console.error("Get avatar error:", error);

            return res.status(500).json({
                message: "Could not load profile picture."
            });
        }
    }
);
// ========================================
// GET TEACHER AVATAR
// ========================================

app.get(
    "/api/teacher/avatar",
    authenticateToken,
    async (req, res) => {
        try {
            if (req.user.role !== "teacher") {
                return res.status(403).json({
                    message: "Only teachers can access this route."
                });
            }

            const result = await pool.query(
                `SELECT avatar_type, avatar_url
                 FROM users
                 WHERE id = $1
                   AND role = 'teacher'`,
                [req.user.id]
            );

            if (result.rows.length === 0) {
                return res.status(404).json({
                    message: "Teacher profile not found."
                });
            }

            const { avatar_type, avatar_url } = result.rows[0];

            if (avatar_type === "illustrated") {
                return res.json({
                    avatarType: "illustrated",
                    avatarUrl: null,
                    avatarKey: avatar_url
                });
            }

            if (avatar_type !== "uploaded" || !avatar_url) {
                return res.json({
                    avatarType: "initial",
                    avatarUrl: null,
                    avatarKey: null
                });
            }

            if (!avatar_url.startsWith(`${req.user.id}/`)) {
                return res.status(403).json({
                    message: "Invalid avatar location."
                });
            }

            const { data, error } = await supabase.storage
                .from("madrasah-teacher-avatars")
                .createSignedUrl(avatar_url, 60 * 60);

            if (error) {
                console.error("Teacher avatar URL error:", error);

                return res.status(500).json({
                    message: "Could not load profile picture."
                });
            }

            return res.json({
                avatarType: "uploaded",
                avatarUrl: data.signedUrl
            });

        } catch (error) {
            console.error("Get teacher avatar error:", error);

            return res.status(500).json({
                message: "Could not load profile picture."
            });
        }
    }
);
// ========================================
// STUDENT: CHOOSE ILLUSTRATED AVATAR
// ========================================

app.patch(
    "/api/student/avatar/illustrated",
    authenticateToken,
    async (req, res) => {
        try {
            if (req.user.role !== "student") {
                return res.status(403).json({
                    message: "Only students can change their avatar."
                });
            }

            const { avatarId } = req.body;

            const allowedAvatars = Array.from(
    { length: 32 },
    (_, index) => `avatar-${String(index + 1).padStart(2, "0")}`
);

            if (!allowedAvatars.includes(avatarId)) {
                return res.status(400).json({
                    message: "Invalid avatar selection."
                });
            }

            const result = await pool.query(
                `UPDATE users
                 SET avatar_type = 'illustrated',
                     avatar_url = $1
                 WHERE id = $2
                   AND role = 'student'
                 RETURNING id, full_name, email, avatar_type, avatar_url`,
                [avatarId, req.user.id]
            );

            if (result.rows.length === 0) {
                return res.status(404).json({
                    message: "Student profile not found."
                });
            }

            return res.json({
                message: "Avatar updated successfully!",
                user: result.rows[0]
            });

        } catch (error) {
            console.error("Illustrated avatar error:", error);

            return res.status(500).json({
                message: "Could not update your avatar."
            });
        }
    }
);
// ========================================
// CHANGE TEACHER ILLUSTRATED AVATAR
// ========================================

app.patch(
    "/api/teacher/avatar/illustrated",
    authenticateToken,
    async (req, res) => {
        try {
            if (req.user.role !== "teacher") {
                return res.status(403).json({
                    message: "Only teachers can change their avatar."
                });
            }

            const { avatarId } = req.body;

            const allowedAvatars = Array.from(
                { length: 24 },
                (_, index) =>
                    `teacher-avatar-${String(index + 1).padStart(2, "0")}`
            );

            app.patch(
    "/api/student/avatar/illustrated",
    authenticateToken,
    async (req, res) => {
        try {
            if (req.user.role !== "student") {
                return res.status(403).json({
                    message: "Only students can change their avatar."
                });
            }

            const { avatarId } = req.body;

            const allowedAvatars = Array.from(
    { length: 32 },
    (_, index) => `avatar-${String(index + 1).padStart(2, "0")}`
);

            if (!allowedAvatars.includes(avatarId)) {
                return res.status(400).json({
                    message: "Invalid avatar selection."
                });
            }

            const result = await pool.query(
                `UPDATE users
                 SET avatar_type = 'illustrated',
                     avatar_url = $1
                 WHERE id = $2
                   AND role = 'student'
                 RETURNING id, full_name, email, avatar_type, avatar_url`,
                [avatarId, req.user.id]
            );

            if (result.rows.length === 0) {
                return res.status(404).json({
                    message: "Student profile not found."
                });
            }

            return res.json({
                message: "Avatar updated successfully!",
                user: result.rows[0]
            });

        } catch (error) {
            console.error("Illustrated avatar error:", error);

            return res.status(500).json({
                message: "Could not update your avatar."
            });
        }
    }
);if (!allowedAvatars.includes(avatarId)) {
                return res.status(400).json({
                    message: "Invalid teacher avatar selection."
                });
            }

            const result = await pool.query(
                `UPDATE users
                 SET avatar_type = 'illustrated',
                     avatar_url = $1
                 WHERE id = $2
                   AND role = 'teacher'
                 RETURNING id, full_name, email, avatar_type, avatar_url`,
                [avatarId, req.user.id]
            );

            if (result.rows.length === 0) {
                return res.status(404).json({
                    message: "Teacher profile not found."
                });
            }

            return res.json({
                message: "Avatar updated successfully!",
                user: result.rows[0]
            });

        } catch (error) {
            console.error("Teacher illustrated avatar error:", error);

            return res.status(500).json({
                message: "Could not update your avatar."
            });
        }
    }
);
// ========================================
// STUDENT: RESET PROFILE AVATAR
// ========================================

app.patch(
    "/api/student/avatar/reset",
    authenticateToken,
    async (req, res) => {
        try {
            if (req.user.role !== "student") {
                return res.status(403).json({
                    message: "Only students can reset their avatar."
                });
            }

            const result = await pool.query(
                `UPDATE users
                 SET avatar_type = 'initial',
                     avatar_url = NULL
                 WHERE id = $1
                   AND role = 'student'
                 RETURNING id, full_name, email, avatar_type, avatar_url`,
                [req.user.id]
            );

            if (result.rows.length === 0) {
                return res.status(404).json({
                    message: "Student profile not found."
                });
            }

            return res.json({
                message: "Profile avatar reset successfully!",
                user: result.rows[0]
            });

        } catch (error) {
            console.error("Avatar reset error:", error);

            return res.status(500).json({
                message: "Could not reset your avatar."
            });
        }
    }
);
// ========================================
// STUDENT: MY GRADE
// ========================================

app.get(
    "/api/my-grade",
    authenticateToken,
    async (req, res) => {
        try {
            if (req.user.role !== "student") {
                return res.status(403).json({
                    message: "Only students can access this information."
                });
            }

            const result = await pool.query(
                `SELECT
                    grades.id,
                    grades.grade_name
                 FROM student_enrollments
                 JOIN grades
                    ON student_enrollments.grade_id = grades.id
                 WHERE student_enrollments.student_id = $1`,
                [req.user.id]
            );

            if (result.rows.length === 0) {
                return res.json({
                    grade: null,
                    message: "No grade has been assigned yet."
                });
            }

            return res.json({
                grade: result.rows[0]
            });

        } catch (error) {
            console.error("My grade error:", error);

            return res.status(500).json({
                message: "Could not retrieve your grade."
            });
        }
    }
);

// ========================================
// STUDENT: MY COURSES
// ========================================

app.get(
    "/api/my-courses",
    authenticateToken,
    async (req, res) => {
        try {
            if (req.user.role !== "student") {
                return res.status(403).json({
                    message: "Only students can access their courses."
                });
            }

            const result = await pool.query(
                `SELECT
                    courses.id,
                    courses.course_name,
                    courses.description
                 FROM student_enrollments
                 JOIN grade_courses
                    ON student_enrollments.grade_id = grade_courses.grade_id
                 JOIN courses
                    ON grade_courses.course_id = courses.id
                 WHERE student_enrollments.student_id = $1
                 ORDER BY courses.course_name`,
                [req.user.id]
            );

            return res.json({
                courses: result.rows
            });

        } catch (error) {
            console.error("My courses error:", error);

            return res.status(500).json({
                message: "Could not retrieve your courses."
            });
        }
    }
);


// ========================================
// STUDENT: MY PUBLISHED ASSIGNMENTS
// ========================================

app.get(
    "/api/student/assignments",
    authenticateToken,
    async (req, res) => {
        try {
            if (req.user.role !== "student") {
                return res.status(403).json({
                    message: "Only students can access assignments."
                });
            }

            const assignmentResult = await pool.query(
                `SELECT
                    a.id,
                    a.title,
                    a.instructions,
                    a.due_date,
                    a.created_at,
                    a.available_from,
                    gc.id AS grade_course_id,
                    g.grade_name,
                    c.course_name
                 FROM assignments a
                 JOIN grade_courses gc
                    ON a.grade_course_id = gc.id
                 JOIN student_enrollments se
                    ON se.grade_id = gc.grade_id
                 JOIN grades g
                    ON gc.grade_id = g.id
                 JOIN courses c
                    ON gc.course_id = c.id
                 WHERE se.student_id = $1
                   AND a.is_published = TRUE
                   AND (
                       a.available_from IS NULL
                       OR a.available_from <= NOW()
                   )
                 ORDER BY a.created_at DESC`,
                [req.user.id]
            );

            const assignments = assignmentResult.rows;

            if (assignments.length === 0) {
                return res.json({
                    assignments: []
                });
            }

            const assignmentIds = assignments.map(
                assignment => assignment.id
            );

            const questionResult = await pool.query(
                `SELECT
                    id,
                    assignment_id,
                    question_text,
                    question_type,
                    marks,
                    question_order,
                    options
                 FROM assignment_questions
                 WHERE assignment_id = ANY($1::bigint[])
                 ORDER BY question_order ASC`,
                [assignmentIds]
            );

            const questionsByAssignment = {};

            for (const question of questionResult.rows) {
                if (!questionsByAssignment[question.assignment_id]) {
                    questionsByAssignment[question.assignment_id] = [];
                }

                questionsByAssignment[question.assignment_id].push(
                    question
                );
            }

            const assignmentsWithQuestions = assignments.map(
                assignment => ({
                    ...assignment,
                    questions:
                        questionsByAssignment[assignment.id] || []
                })
            );

            return res.json({
                assignments: assignmentsWithQuestions
            });

        } catch (error) {
            console.error("Student assignments error:", error);

            return res.status(500).json({
                message: "Could not retrieve your assignments."
            });
        }
    }
);
// ========================================
// STUDENT: SUBMIT ASSIGNMENT
// ========================================

app.post(
    "/api/student/assignments/:assignmentId/submit",
    authenticateToken,
    async (req, res) => {
        let connection;

        try {
            // Only students may submit assignments
            if (req.user.role !== "student") {
                return res.status(403).json({
                    message: "Only students can submit assignments."
                });
            }

            const assignmentId = Number(req.params.assignmentId);
            const answers = req.body.answers;

            if (
                !Number.isSafeInteger(assignmentId) ||
                assignmentId <= 0 ||
                !answers ||
                typeof answers !== "object" ||
                Array.isArray(answers)
            ) {
                return res.status(400).json({
                    message: "Invalid assignment or answers."
                });
            }

            connection = await pool.connect();

            await connection.query("BEGIN");

            // Confirm that this assignment is published
            // and belongs to the student's enrolled grade.
            const assignmentCheck = await connection.query(
                `SELECT a.id
                 FROM assignments a
                 JOIN grade_courses gc
                    ON a.grade_course_id = gc.id
                 JOIN student_enrollments se
                    ON se.grade_id = gc.grade_id
                 WHERE a.id = $1
                   AND se.student_id = $2
                   AND a.is_published = TRUE
                   AND (
                       a.available_from IS NULL
                       OR a.available_from <= NOW()
                   )`,
                [assignmentId, req.user.id]
            );

            if (assignmentCheck.rows.length === 0) {
                await connection.query("ROLLBACK");

                return res.status(404).json({
                    message: "Assignment not found or not available to you."
                });
            }

            // Retrieve the questions belonging to this assignment.
            // Correct answers are used only for validation, never returned.
            const questionResult = await connection.query(
                `SELECT
                    id,
                    question_type,
                    options
                 FROM assignment_questions
                 WHERE assignment_id = $1
                 ORDER BY question_order ASC`,
                [assignmentId]
            );

            const questions = questionResult.rows;

            if (questions.length === 0) {
                await connection.query("ROLLBACK");

                return res.status(400).json({
                    message: "This assignment has no questions."
                });
            }

            // Make sure the student answered every question.
            const questionIds = questions.map(
                question => String(question.id)
            );

            const submittedQuestionIds = Object.keys(answers);

            const hasUnknownQuestion = submittedQuestionIds.some(
                id => !questionIds.includes(id)
            );

            if (
                hasUnknownQuestion ||
                submittedQuestionIds.length !== questions.length
            ) {
                await connection.query("ROLLBACK");

                return res.status(400).json({
                    message: "Please answer every question before submitting."
                });
            }

            // Validate each answer.
            for (const question of questions) {
                const questionId = String(question.id);
                const answer = answers[questionId];

                if (typeof answer !== "string") {
                    await connection.query("ROLLBACK");

                    return res.status(400).json({
                        message: "One or more answers are invalid."
                    });
                }

                if (question.question_type === "multiple_choice") {
                    const options = Array.isArray(question.options)
                        ? question.options
                        : [];

                    if (!options.includes(answer)) {
                        await connection.query("ROLLBACK");

                        return res.status(400).json({
                            message: "One or more selected options are invalid."
                        });
                    }

                } else if (question.question_type === "long_answer") {
                    if (
                        !answer.trim() ||
                        answer.length > 10000
                    ) {
                        await connection.query("ROLLBACK");

                        return res.status(400).json({
                            message: "Please provide a valid written answer."
                        });
                    }

                } else {
                    await connection.query("ROLLBACK");

                    return res.status(400).json({
                        message: "This assignment contains an unsupported question type."
                    });
                }
            }

            // Create the submission.
            const submissionResult = await connection.query(
                `INSERT INTO student_submissions (
                    assignment_id,
                    student_id,
                    status
                 )
                 VALUES ($1, $2, 'submitted')
                 RETURNING id, submitted_at`,
                [assignmentId, req.user.id]
            );

            const submission = submissionResult.rows[0];

            // Save every answer.
            for (const question of questions) {
                await connection.query(
                    `INSERT INTO student_answers (
                        submission_id,
                        question_id,
                        answer_text
                     )
                     VALUES ($1, $2, $3)`,
                    [
                        submission.id,
                        question.id,
                        answers[String(question.id)]
                    ]
                );
            }

            // Save everything together.
            await connection.query("COMMIT");

            return res.status(201).json({
                message: "Assignment submitted successfully!",
                submissionId: submission.id,
                submittedAt: submission.submitted_at
            });

        } catch (error) {
            if (connection) {
                await connection.query("ROLLBACK").catch(
                    rollbackError => {
                        console.error(
                            "Submission rollback error:",
                            rollbackError
                        );
                    }
                );
            }

            // The database prevents a second attempt.
            if (error.code === "23505") {
                return res.status(409).json({
                    message: "You have already submitted this assignment."
                });
            }

            console.error("Submit assignment error:", error);

            return res.status(500).json({
                message: "Could not submit your assignment."
            });

        } finally {
            if (connection) {
                connection.release();
            }
        }
    }
);
// ========================================
// STUDENT: VIEW RELEASED RESULTS
// ========================================

app.get(
    "/api/student/results",
    authenticateToken,
    async (req, res) => {

        if (req.user.role !== "student") {
            return res.status(403).json({
                message: "Student access required."
            });
        }

        try {
            const result = await pool.query(
                `SELECT
                    ss.id AS submission_id,
                    a.title AS assignment_title,
                    ss.results_released_at,

                    aq.id AS question_id,
                    aq.question_text,
                    aq.marks AS maximum_marks,

                    sa.marks_awarded,
                    sa.teacher_feedback

                FROM student_submissions ss

                JOIN assignments a
                    ON ss.assignment_id = a.id

                JOIN assignment_questions aq
                    ON aq.assignment_id = a.id

                JOIN student_answers sa
                    ON sa.submission_id = ss.id
                    AND sa.question_id = aq.id

                WHERE ss.student_id = $1
                  AND ss.status = 'graded'
                  AND ss.results_released_at IS NOT NULL

                ORDER BY
                    ss.results_released_at DESC,
                    aq.question_order ASC`,
                [req.user.id]
            );

            const resultsMap = {};

            result.rows.forEach(row => {

                if (!resultsMap[row.submission_id]) {
                    resultsMap[row.submission_id] = {
                        submission_id: row.submission_id,
                        assignment_title: row.assignment_title,
                        results_released_at: row.results_released_at,
                        total_marks: 0,
                        maximum_marks: 0,
                        answers: []
                    };
                }

                const submission =
                    resultsMap[row.submission_id];

                submission.total_marks +=
                    Number(row.marks_awarded);

                submission.maximum_marks +=
                    Number(row.maximum_marks);

                submission.answers.push({
                    question_text: row.question_text,
                    marks_awarded: Number(row.marks_awarded),
                    maximum_marks: Number(row.maximum_marks),
                    teacher_feedback: row.teacher_feedback
                });

            });

            return res.json({
                results: Object.values(resultsMap)
            });

        } catch (error) {

            console.error("Student results error:", error);

            return res.status(500).json({
                message: "Could not load your results."
            });

        }
    }
);
// ========================================
// ADMIN: PENDING TEACHER APPLICATIONS
// ========================================

app.get(
    "/api/admin/teacher-applications",
    authenticateToken,
    requireAdmin,
    async (req, res) => {
        try {
            const result = await pool.query(
                `SELECT
                    id,
                    full_name,
                    email,
                    created_at
                 FROM users
                 WHERE role = 'teacher'
                 AND account_status = 'pending'
                 ORDER BY created_at ASC`
            );

            return res.json({
                applications: result.rows
            });

        } catch (error) {
            console.error("Teacher applications error:", error);

            return res.status(500).json({
                message: "Could not retrieve teacher applications."
            });
        }
    }
);

// ========================================
// ADMIN: APPROVE OR REJECT TEACHERS
// ========================================

app.patch(
    "/api/admin/teacher-applications/:id",
    authenticateToken,
    requireAdmin,
    async (req, res) => {
        try {
            const { id } = req.params;
            const { status } = req.body;

            if (!["approved", "rejected"].includes(status)) {
                return res.status(400).json({
                    message: "Invalid application status."
                });
            }

            const result = await pool.query(
                `UPDATE users
                 SET account_status = $1
                 WHERE id = $2
                 AND role = 'teacher'
                 AND account_status = 'pending'
                 RETURNING id, full_name, email, account_status`,
                [status, id]
            );

            if (result.rows.length === 0) {
                return res.status(404).json({
                    message: "Pending teacher application not found."
                });
            }

            return res.json({
                message: `Teacher application ${status} successfully!`,
                teacher: result.rows[0]
            });

        } catch (error) {
            console.error("Application update error:", error);

            return res.status(500).json({
                message: "Could not update teacher application."
            });
        }
    }
);

// ========================================
// ADMIN: TEACHER ASSIGNMENT OPTIONS
// ========================================

app.get(
    "/api/admin/assignment-options",
    authenticateToken,
    requireAdmin,
    async (req, res) => {
        try {
            const [teachers, gradeCourses] = await Promise.all([
                pool.query(
                    `SELECT id, full_name
                     FROM users
                     WHERE role = 'teacher'
                     AND account_status = 'approved'
                     ORDER BY full_name`
                ),

                pool.query(
                    `SELECT
                        gc.id,
                        g.grade_name,
                        c.course_name
                     FROM grade_courses gc
                     JOIN grades g
                        ON gc.grade_id = g.id
                     JOIN courses c
                        ON gc.course_id = c.id
                     ORDER BY g.id, c.course_name`
                )
            ]);

            return res.json({
                teachers: teachers.rows,
                gradeCourses: gradeCourses.rows
            });

        } catch (error) {
            console.error("Assignment options error:", error);

            return res.status(500).json({
                message: "Could not load assignment options."
            });
        }
    }
);

// ========================================
// ADMIN: ASSIGN TEACHER TO A CLASS
// ========================================

app.post(
   
    "/api/admin/class-assignments",
    authenticateToken,
    requireAdmin,
    async (req, res) => {
        try {
            const { teacherId, gradeCourseId } = req.body;

            if (
                !Number.isInteger(Number(teacherId)) ||
                !Number.isInteger(Number(gradeCourseId)) ||
                Number(teacherId) <= 0 ||
                Number(gradeCourseId) <= 0
            ) {
                return res.status(400).json({
                    message: "Please select a valid teacher and class."
                });
            }

            const validAssignment = await pool.query(
                `SELECT
                    u.id AS teacher_id,
                    gc.id AS grade_course_id
                 FROM users u
                 CROSS JOIN grade_courses gc
                 WHERE u.id = $1
                 AND gc.id = $2
                 AND u.role = 'teacher'
                 AND u.account_status = 'approved'`,
                [teacherId, gradeCourseId]
            );

            if (validAssignment.rows.length === 0) {
                return res.status(400).json({
                    message: "Invalid teacher or class."
                });
            }

            const result = await pool.query(
                `INSERT INTO teacher_class_assignments
                    (teacher_id, grade_course_id)
                 VALUES ($1, $2)
                 RETURNING id, teacher_id, grade_course_id, created_at`,
                [teacherId, gradeCourseId]
            );

            return res.status(201).json({
                message: "Teacher assigned to class successfully!",
                assignment: result.rows[0]
            });

        } catch (error) {
            if (error.code === "23505") {
                return res.status(409).json({
                    message: "This teacher is already assigned to that class."
                });
            }

            console.error("Class assignment error:", error);

            return res.status(500).json({
                message: "Could not assign teacher to class."
            });
        }
    }
);
// ========================================
// TEACHER: MY ASSIGNED CLASSES
// ========================================

app.get(
    "/api/teacher/my-classes",
    authenticateToken,
    async (req, res) => {
        try {
            // Only teachers can access this endpoint
            if (req.user.role !== "teacher") {
                return res.status(403).json({
                    message: "Teacher access required."
                });
            }

            const result = await pool.query(
                `SELECT
                    tca.id AS assignment_id,
                    gc.id AS grade_course_id,
                    g.grade_name,
                    c.course_name
                 FROM teacher_class_assignments tca
                 JOIN grade_courses gc
                    ON tca.grade_course_id = gc.id
                 JOIN grades g
                    ON gc.grade_id = g.id
                 JOIN courses c
                    ON gc.course_id = c.id
                 WHERE tca.teacher_id = $1
                 ORDER BY g.id, c.course_name`,
                [req.user.id]
            );

            return res.json({
                classes: result.rows
            });

        } catch (error) {
            console.error("Teacher classes error:", error);

            return res.status(500).json({
                message: "Could not load your assigned classes."
            });
        }
    }
);
// ========================================
// TEACHER: MY STUDENTS
// ========================================

app.get(
    "/api/teacher/my-students",
    authenticateToken,
    async (req, res) => {
        try {
            // Only teachers can access this endpoint
            if (req.user.role !== "teacher") {
                return res.status(403).json({
                    message: "Teacher access required."
                });
            }

            const result = await pool.query(
                `SELECT
                    tca.id AS assignment_id,
                    gc.id AS grade_course_id,
                    g.grade_name,
                    c.course_name,
                    u.id AS student_id,
                    u.full_name AS student_name,
                    se.enrolled_at
                 FROM teacher_class_assignments tca
                 JOIN grade_courses gc
                    ON tca.grade_course_id = gc.id
                 JOIN grades g
                    ON gc.grade_id = g.id
                 JOIN courses c
                    ON gc.course_id = c.id
                 JOIN student_enrollments se
                    ON se.grade_id = gc.grade_id
                 JOIN users u
                    ON u.id = se.student_id
                 WHERE tca.teacher_id = $1
                 AND u.role = 'student'
                 AND u.account_status = 'approved'
                 ORDER BY g.id, c.course_name, u.full_name`,
                [req.user.id]
            );

            return res.json({
                students: result.rows
            });

        } catch (error) {
            console.error("Teacher students error:", error);

            return res.status(500).json({
                message: "Could not load your students."
            });
        }
    }
);
// ========================================
// TEACHER: CREATE ASSIGNMENT
// ========================================

app.post(
    "/api/teacher/assignments",
    authenticateToken,
    async (req, res) => {
        if (req.user.role !== "teacher") {
            return res.status(403).json({
                message: "Teacher access required."
            });
        }

        const {
            gradeCourseId,
            title,
            instructions,
            dueDate,
            questions,
            isPublished
        } = req.body;

        // Validate basic assignment information
        if (
            !gradeCourseId ||
            !Number.isInteger(Number(gradeCourseId)) ||
            !title ||
            !title.trim() ||
            !Array.isArray(questions) ||
            questions.length === 0
        ) {
            return res.status(400).json({
                message: "Please provide a class, title and at least one question."
            });
        }

        if (
            isPublished !== undefined &&
            typeof isPublished !== "boolean"
        ) {
            return res.status(400).json({
                message: "Publication status must be true or false."
            });
        }

        // Validate due date
        if (
            dueDate &&
            Number.isNaN(Date.parse(dueDate))
        ) {
            return res.status(400).json({
                message: "Please provide a valid due date."
            });
        }

        const allowedTypes = [
            "multiple_choice",
            "short_answer",
            "long_answer"
        ];

        // Validate every question
        for (const question of questions) {
            if (
                !question.questionText ||
                !question.questionText.trim() ||
                !allowedTypes.includes(question.questionType) ||
                !Number.isInteger(Number(question.marks)) ||
                Number(question.marks) <= 0
            ) {
                return res.status(400).json({
                    message: "One or more questions contain invalid information."
                });
            }

            if (question.questionType === "multiple_choice") {
                if (
                    !Array.isArray(question.options) ||
                    question.options.length < 2 ||
                    question.options.some(
                        option =>
                            typeof option !== "string" ||
                            !option.trim()
                    ) ||
                    typeof question.correctAnswer !== "string" ||
                    !question.options.includes(question.correctAnswer)
                ) {
                    return res.status(400).json({
                        message: "Multiple-choice questions need at least two options and a valid correct answer."
                    });
                }
            }
        }

        let connection;

        try {
            connection = await pool.connect();

            await connection.query("BEGIN");

            // Make sure this teacher is assigned to the selected class
            const classCheck = await connection.query(
                `SELECT id
                 FROM teacher_class_assignments
                 WHERE teacher_id = $1
                 AND grade_course_id = $2`,
                [req.user.id, gradeCourseId]
            );

            if (classCheck.rows.length === 0) {
                await connection.query("ROLLBACK");

                return res.status(403).json({
                    message: "You are not assigned to this class."
                });
            }

            // Create the assignment
            const assignmentResult = await connection.query(
                `INSERT INTO assignments (
                    teacher_id,
                    grade_course_id,
                    title,
                    instructions,
                    due_date,
                    is_published
                )
                VALUES ($1, $2, $3, $4, $5, $6)
                RETURNING id`,
                [
                    req.user.id,
                    gradeCourseId,
                    title.trim(),
                    instructions || null,
                    dueDate || null,
                    isPublished === true
                ]
            );

            const assignmentId = assignmentResult.rows[0].id;

            // Create its questions
            for (let index = 0; index < questions.length; index++) {
                const question = questions[index];

                await connection.query(
                    `INSERT INTO assignment_questions (
                        assignment_id,
                        question_text,
                        question_type,
                        marks,
                        question_order,
                        options,
                        correct_answer
                    )
                    VALUES ($1, $2, $3, $4, $5, $6, $7)`,
                    [
                        assignmentId,
                        question.questionText.trim(),
                        question.questionType,
                        Number(question.marks),
                        index + 1,
                        question.questionType === "multiple_choice"
                            ? JSON.stringify(question.options)
                            : null,
                        question.correctAnswer || null
                    ]
                );
            }

            await connection.query("COMMIT");

            return res.status(201).json({
                message: isPublished === true
                    ? "Assignment published successfully!"
                    : "Assignment saved as a draft!",
                assignmentId
            });

        } catch (error) {
            if (connection) {
                await connection.query("ROLLBACK");
            }

            console.error("Create assignment error:", error);

            return res.status(500).json({
                message: "Could not create the assignment."
            });

        } finally {
            if (connection) {
                connection.release();
            }
        }
    }
);
// ========================================
// TEACHER: GET OWN ASSIGNMENTS
// ========================================

app.get(
    "/api/teacher/assignments",
    authenticateToken,
    async (req, res) => {
        if (req.user.role !== "teacher") {
            return res.status(403).json({
                message: "Teacher access required."
            });
        }

        try {
            // Get assignments created by this teacher
            const assignmentResult = await pool.query(
                `SELECT
                    a.id,
                    a.title,
                    a.instructions,
                    a.due_date,
                    a.created_at,
                    a.available_from,
                    a.is_published,
                    a.grade_course_id,
                    g.grade_name,
                    c.course_name
                 FROM assignments a
                 JOIN grade_courses gc
                    ON a.grade_course_id = gc.id
                 JOIN grades g
                    ON gc.grade_id = g.id
                 JOIN courses c
                    ON gc.course_id = c.id
                 WHERE a.teacher_id = $1
                 ORDER BY a.created_at DESC`,
                [req.user.id]
            );

            const assignments = assignmentResult.rows;

            // If the teacher has no assignments
            if (assignments.length === 0) {
                return res.status(200).json({
                    assignments: []
                });
            }

            // Get all questions belonging to these assignments
            const assignmentIds = assignments.map(
                assignment => assignment.id
            );

            const questionResult = await pool.query(
                `SELECT
                    id,
                    assignment_id,
                    question_text,
                    question_type,
                    marks,
                    question_order,
                    options,
                    correct_answer
                 FROM assignment_questions
                 WHERE assignment_id = ANY($1::bigint[])
                 ORDER BY question_order ASC`,
                [assignmentIds]
            );

            // Attach questions to their assignments
            const questionMap = new Map();

            for (const question of questionResult.rows) {
                const assignmentId = String(question.assignment_id);

                if (!questionMap.has(assignmentId)) {
                    questionMap.set(assignmentId, []);
                }

                questionMap.get(assignmentId).push(question);
            }

            const assignmentsWithQuestions = assignments.map(
                assignment => ({
                    ...assignment,
                    questions:
                        questionMap.get(String(assignment.id)) || []
                })
            );

            return res.status(200).json({
                assignments: assignmentsWithQuestions
            });

        } catch (error) {
            console.error(
                "Get teacher assignments error:",
                error
            );

            return res.status(500).json({
                message: "Could not retrieve assignments."
            });
        }
    }
);
// ========================================
// DELETE TEACHER ASSIGNMENT
// ========================================

app.delete(
    "/api/teacher/assignments/:id",
    authenticateToken,
    async (req, res) => {
        if (req.user.role !== "teacher") {
            return res.status(403).json({
                message: "Teacher access required."
            });
        }

        const assignmentId = req.params.id;

        if (!/^\d+$/.test(assignmentId)) {
            return res.status(400).json({
                message: "Invalid assignment ID."
            });
        }

        try {
            // Check that this assignment belongs to the teacher
            const assignmentResult = await pool.query(
                `SELECT id, title
                 FROM assignments
                 WHERE id = $1
                   AND teacher_id = $2`,
                [assignmentId, req.user.id]
            );

            if (assignmentResult.rows.length === 0) {
                return res.status(404).json({
                    message: "Assignment not found."
                });
            }

            // Protect assignments that have student submissions
            const submissionResult = await pool.query(
                `SELECT id
                 FROM student_submissions
                 WHERE assignment_id = $1
                 LIMIT 1`,
                [assignmentId]
            );

            if (submissionResult.rows.length > 0) {
                return res.status(409).json({
                    message:
                        "This assignment cannot be deleted because students have submitted work."
                });
            }

            // Delete the assignment.
            // Its questions are automatically deleted by CASCADE.
            await pool.query(
                `DELETE FROM assignments
                 WHERE id = $1
                   AND teacher_id = $2`,
                [assignmentId, req.user.id]
            );

            return res.status(200).json({
                message: "Assignment deleted successfully."
            });

        } catch (error) {
            console.error(
                "Delete teacher assignment error:",
                error
            );

            return res.status(500).json({
                message: "Could not delete assignment."
            });
        }
    }
);
// ========================================
// TEACHER: VIEW STUDENT SUBMISSIONS
// ========================================

app.get(
    "/api/teacher/submissions",
    authenticateToken,
    async (req, res) => {
        if (req.user.role !== "teacher") {
            return res.status(403).json({
                message: "Teacher access required."
            });
        }

        try {
            const result = await pool.query(
                `SELECT
                    ss.id AS submission_id,
                    ss.assignment_id,
                    ss.student_id,
                    ss.submitted_at,
                    ss.status,

                    a.title AS assignment_title,

                    u.full_name AS student_name,

                    g.grade_name,
                    c.course_name,

                    sa.id AS answer_id,
                    sa.question_id,
                    sa.answer_text,
                    sa.marks_awarded,
                    sa.teacher_feedback,
                    sa.graded_at,

                    aq.question_text,
                    aq.question_type,
                    aq.marks AS question_marks,
                    aq.question_order

                 FROM student_submissions ss

                 JOIN assignments a
                    ON ss.assignment_id = a.id

                 JOIN users u
                    ON ss.student_id = u.id

                 JOIN grade_courses gc
                    ON a.grade_course_id = gc.id

                 JOIN grades g
                    ON gc.grade_id = g.id

                 JOIN courses c
                    ON gc.course_id = c.id

                 LEFT JOIN student_answers sa
                    ON sa.submission_id = ss.id

                 LEFT JOIN assignment_questions aq
                    ON sa.question_id = aq.id

                 WHERE a.teacher_id = $1
                   AND ss.status IN ('submitted', 'graded')

                 ORDER BY
                    ss.submitted_at DESC NULLS LAST,
                    aq.question_order ASC`,
                [req.user.id]
            );

            // Group answers under their submissions.
            const submissionMap = new Map();

            for (const row of result.rows) {
                const submissionId = String(row.submission_id);

                if (!submissionMap.has(submissionId)) {
                    submissionMap.set(submissionId, {
                        id: row.submission_id,
                        assignment_id: row.assignment_id,
                        student_id: row.student_id,
                        student_name: row.student_name,
                        assignment_title: row.assignment_title,
                        grade_name: row.grade_name,
                        course_name: row.course_name,
                        submitted_at: row.submitted_at,
                        status: row.status,
                        answers: []
                    });
                }

                if (row.answer_id !== null) {
                    submissionMap.get(submissionId).answers.push({
                        answer_id: row.answer_id,
                        question_id: row.question_id,
                        question_text: row.question_text,
                        question_type: row.question_type,
                        question_marks: row.question_marks,
                        answer_text: row.answer_text,
                        marks_awarded: row.marks_awarded,
                        teacher_feedback: row.teacher_feedback,
                        graded_at: row.graded_at
                    });
                }
            }

            return res.json({
                submissions: Array.from(submissionMap.values())
            });

        } catch (error) {
            console.error("Teacher submissions error:", error);

            return res.status(500).json({
                message: "Could not retrieve student submissions."
            });
        }
    }
);
// ========================================
// SAVE MARKS AND TEACHER FEEDBACK
// ========================================

app.patch(
    "/api/teacher/submissions/:submissionId/answers/:answerId",
    authenticateToken,
    async (req, res) => {
        if (req.user.role !== "teacher") {
            return res.status(403).json({
                message: "Teacher access required."
            });
        }

        const { submissionId, answerId } = req.params;
        const { marksAwarded, teacherFeedback } = req.body;

        if (
            !/^\d+$/.test(submissionId) ||
            !/^\d+$/.test(answerId)
        ) {
            return res.status(400).json({
                message: "Invalid submission or answer ID."
            });
        }

        if (
            !Number.isInteger(marksAwarded) ||
            marksAwarded < 0
        ) {
            return res.status(400).json({
                message: "Please enter a valid mark."
            });
        }

        if (
            teacherFeedback !== undefined &&
            (
                typeof teacherFeedback !== "string" ||
                teacherFeedback.length > 5000
            )
        ) {
            return res.status(400).json({
                message: "Feedback must be text of 5000 characters or fewer."
            });
        }

        const client = await pool.connect();

        try {
            await client.query("BEGIN");

            // Confirm ownership and lock the submission and answer
            const checkResult = await client.query(
                `SELECT
                    ss.id,
                    ss.status,
                    ss.results_released_at,
                    aq.marks AS question_marks

                 FROM student_submissions ss

                 JOIN assignments a
                    ON ss.assignment_id = a.id

                 JOIN student_answers sa
                    ON sa.submission_id = ss.id

                 JOIN assignment_questions aq
                    ON aq.id = sa.question_id
                   AND aq.assignment_id = a.id

                 WHERE ss.id = $1
                   AND sa.id = $2
                   AND a.teacher_id = $3

                 FOR UPDATE OF ss, sa`,
                [submissionId, answerId, req.user.id]
            );

            if (checkResult.rows.length === 0) {
                await client.query("ROLLBACK");

                return res.status(404).json({
                    message: "Submission answer not found."
                });
            }

            const answer = checkResult.rows[0];

            if (
                answer.status !== "submitted" ||
                answer.results_released_at !== null
            ) {
                await client.query("ROLLBACK");

                return res.status(409).json({
                    message: "This submission cannot be marked."
                });
            }

            if (marksAwarded > answer.question_marks) {
                await client.query("ROLLBACK");

                return res.status(400).json({
                    message: `The maximum mark for this question is ${answer.question_marks}.`
                });
            }

            // Save the mark and feedback
            const updateResult = await client.query(
                `UPDATE student_answers
                 SET
                    marks_awarded = $1,
                    teacher_feedback = $2,
                    graded_at = NOW()
                 WHERE id = $3
                 RETURNING id, marks_awarded, teacher_feedback, graded_at`,
                [
                    marksAwarded,
                    teacherFeedback || "",
                    answerId
                ]
            );

            await client.query("COMMIT");

            return res.json({
                message: "Marks and feedback saved successfully.",
                answer: updateResult.rows[0]
            });

        } catch (error) {
            await client.query("ROLLBACK");

            console.error("Save marking error:", error);

            return res.status(500).json({
                message: "Could not save marks."
            });

        } finally {
            client.release();
        }
    }
);
// ========================================
// RELEASE STUDENT RESULTS
// ========================================

app.patch(
    "/api/teacher/submissions/:submissionId/release",
    authenticateToken,
    async (req, res) => {
        if (req.user.role !== "teacher") {
            return res.status(403).json({
                message: "Teacher access required."
            });
        }

        const { submissionId } = req.params;

        if (!/^\d+$/.test(submissionId)) {
            return res.status(400).json({
                message: "Invalid submission ID."
            });
        }

        const client = await pool.connect();

        try {
            await client.query("BEGIN");

            // Check ownership and lock the submission
            const submissionResult = await client.query(
                `SELECT
                    ss.id,
                    ss.status,
                    ss.results_released_at
                 FROM student_submissions ss
                 JOIN assignments a
                    ON ss.assignment_id = a.id
                 WHERE ss.id = $1
                   AND a.teacher_id = $2
                 FOR UPDATE OF ss`,
                [submissionId, req.user.id]
            );

            if (submissionResult.rows.length === 0) {
                await client.query("ROLLBACK");

                return res.status(404).json({
                    message: "Submission not found."
                });
            }

            const submission = submissionResult.rows[0];

            if (
                submission.status !== "submitted" ||
                submission.results_released_at !== null
            ) {
                await client.query("ROLLBACK");

                return res.status(409).json({
                    message: "This submission cannot be released."
                });
            }

            // Calculate marks and check that every question is marked
            const markingResult = await client.query(
                `SELECT
                    COUNT(aq.id)::integer AS total_questions,
                    COUNT(sa.id)::integer AS answered_questions,
                    COUNT(sa.marks_awarded)::integer AS marked_questions,
                    COALESCE(SUM(sa.marks_awarded), 0)::integer AS total_marks,
                    COALESCE(SUM(aq.marks), 0)::integer AS maximum_marks

                 FROM student_submissions ss

                 JOIN assignment_questions aq
                    ON aq.assignment_id = ss.assignment_id

                 LEFT JOIN student_answers sa
                    ON sa.submission_id = ss.id
                   AND sa.question_id = aq.id

                 WHERE ss.id = $1`,
                [submissionId]
            );

            const marking = markingResult.rows[0];

            if (
                marking.total_questions === 0 ||
                marking.answered_questions !== marking.total_questions ||
                marking.marked_questions !== marking.total_questions
            ) {
                await client.query("ROLLBACK");

                return res.status(400).json({
                    message: "Please mark every question before releasing results."
                });
            }

            // Release the results
            await client.query(
                `UPDATE student_submissions
                 SET
                    status = 'graded',
                    results_released_at = NOW()
                 WHERE id = $1`,
                [submissionId]
            );

            await client.query("COMMIT");

            return res.json({
                message: "Results released successfully.",
                total_marks: marking.total_marks,
                maximum_marks: marking.maximum_marks
            });

        } catch (error) {
            await client.query("ROLLBACK");

            console.error("Release results error:", error);

            return res.status(500).json({
                message: "Could not release results."
            });

        } finally {
            client.release();
        }
    }
);
// ========================================
// ADMIN: STUDENT ENROLMENT OPTIONS
// ========================================

app.get(
    "/api/admin/student-enrolment-options",
    authenticateToken,
    requireAdmin,
    async (req, res) => {
        try {
            const [studentsResult, gradesResult] = await Promise.all([
                pool.query(
                    `SELECT
                        u.id,
                        u.full_name,
                        u.email,
                        se.grade_id,
                        g.grade_name
                     FROM users u
                     LEFT JOIN student_enrollments se
                        ON se.student_id = u.id
                     LEFT JOIN grades g
                        ON se.grade_id = g.id
                     WHERE u.role = 'student'
                       AND u.account_status = 'approved'
                     ORDER BY u.full_name`
                ),

                pool.query(
                    `SELECT id, grade_name
                     FROM grades
                     ORDER BY id`
                )
            ]);

            return res.json({
                students: studentsResult.rows,
                grades: gradesResult.rows
            });

        } catch (error) {
            console.error("Student enrolment options error:", error);

            return res.status(500).json({
                message: "Could not load student enrolment options."
            });
        }
    }
);
// ========================================
// ADMIN: ENROL STUDENT IN A GRADE
// ========================================

app.post(
    "/api/admin/student-enrolments",
    authenticateToken,
    requireAdmin,
    async (req, res) => {
        try {
            const { studentId, gradeId } = req.body;

            if (!studentId || !gradeId) {
                return res.status(400).json({
                    message: "Please select a student and a grade."
                });
            }

            // Confirm the selected account is an approved student.
            const studentResult = await pool.query(
                `SELECT id
                 FROM users
                 WHERE id = $1
                   AND role = 'student'
                   AND account_status = 'approved'`,
                [studentId]
            );

            if (studentResult.rows.length === 0) {
                return res.status(404).json({
                    message: "Approved student not found."
                });
            }

            // Confirm the grade exists.
            const gradeResult = await pool.query(
                `SELECT id
                 FROM grades
                 WHERE id = $1`,
                [gradeId]
            );

            if (gradeResult.rows.length === 0) {
                return res.status(404).json({
                    message: "Grade not found."
                });
            }

            // Create or update the student's enrolment.
            const result = await pool.query(
                `INSERT INTO student_enrollments
                    (student_id, grade_id)
                 VALUES ($1, $2)
                 ON CONFLICT (student_id)
                 DO UPDATE SET grade_id = EXCLUDED.grade_id
                 RETURNING student_id, grade_id`,
                [studentId, gradeId]
            );

            return res.json({
                message: "Student enrolled successfully!",
                enrolment: result.rows[0]
            });

        } catch (error) {
            console.error("Student enrolment error:", error);

            return res.status(500).json({
                message: "Could not enrol student."
            });
        }
    }
);
// ========================================
// ADMIN: VIEW OFFICIAL LEARNING DOCUMENTS
// ========================================

app.get(
    "/api/admin/learning-documents",
    authenticateToken,
    requireAdmin,
    async (req, res) => {
        try {
            const result = await pool.query(
                `SELECT
                    ld.id,
                    ld.title,
                    ld.description,
                    ld.grade_course_id,
                    g.grade_name,
                    c.course_name,
                    ld.created_at
                 FROM learning_documents ld
                 JOIN grade_courses gc
                    ON ld.grade_course_id = gc.id
                 JOIN grades g
                    ON gc.grade_id = g.id
                 JOIN courses c
                    ON gc.course_id = c.id
                 ORDER BY ld.created_at DESC`
            );

            return res.json({
                documents: result.rows
            });

        } catch (error) {
            console.error("Admin learning documents error:", error);

            return res.status(500).json({
                message: "Could not load official learning documents."
            });
        }
    }
);
// ========================================
// ADMIN: DELETE OFFICIAL LEARNING DOCUMENT
// ========================================

app.delete(
    "/api/admin/learning-documents/:id",
    authenticateToken,
    requireAdmin,
    async (req, res) => {
        try {
            const documentId = Number(req.params.id);

            if (!Number.isSafeInteger(documentId) || documentId <= 0) {
                return res.status(400).json({
                    message: "Invalid document ID."
                });
            }

            // Find the document and its private storage path.
            const result = await pool.query(
                `SELECT id, document_url
                 FROM learning_documents
                 WHERE id = $1`,
                [documentId]
            );

            if (result.rows.length === 0) {
                return res.status(404).json({
                    message: "Document not found."
                });
            }

            const document = result.rows[0];

            // Delete the database record.
            await pool.query(
                `DELETE FROM learning_documents
                 WHERE id = $1`,
                [documentId]
            );

            // Remove the PDF from private Supabase storage.
            if (
                document.document_url &&
                document.document_url.startsWith("official/") &&
                document.document_url.endsWith(".pdf")
            ) {
                const { error: storageError } = await supabase
                    .storage
                    .from("official-learning-library")
                    .remove([document.document_url]);

                if (storageError) {
                    console.error(
                        "PDF storage cleanup failed:",
                        storageError
                    );

                    return res.json({
                        message: "Document record deleted, but its stored PDF could not be removed. Please notify the administrator."
                    });
                }
            }

            return res.json({
                message: "Official learning document deleted successfully!"
            });

        } catch (error) {
            console.error("Delete learning document error:", error);

            return res.status(500).json({
                message: "Could not delete the learning document."
            });
        }
    }
);// ADMIN: VIEW OFFICIAL LEARNING DOCUMENTS
// ========================================
// VIEW OFFICIAL LEARNING LIBRARY
// ========================================

app.get(
    "/api/learning-library",
    authenticateToken,
    async (req, res) => {
        try {
            let result;

            if (req.user.role === "admin") {

                result = await pool.query(`
                    SELECT
                        ld.id,
                        ld.title,
                        ld.description,
                        g.grade_name,
                        c.course_name,
                        ld.created_at
                    FROM learning_documents ld
                    JOIN grade_courses gc
                        ON ld.grade_course_id = gc.id
                    JOIN grades g
                        ON gc.grade_id = g.id
                    JOIN courses c
                        ON gc.course_id = c.id
                    ORDER BY g.id, c.course_name
                `);

            } else if (req.user.role === "student") {

                result = await pool.query(
                    `SELECT
                        ld.id,
                        ld.title,
                        ld.description,
                        g.grade_name,
                        c.course_name,
                        ld.created_at
                     FROM learning_documents ld
                     JOIN grade_courses gc
                        ON ld.grade_course_id = gc.id
                     JOIN grades g
                        ON gc.grade_id = g.id
                     JOIN courses c
                        ON gc.course_id = c.id
                     JOIN student_enrollments se
                        ON se.grade_id = gc.grade_id
                     WHERE se.student_id = $1
                     ORDER BY c.course_name`,
                    [req.user.id]
                );

            } else if (req.user.role === "teacher") {

                result = await pool.query(
                    `SELECT
                        ld.id,
                        ld.title,
                        ld.description,
                        g.grade_name,
                        c.course_name,
                        ld.created_at
                     FROM learning_documents ld
                     JOIN grade_courses gc
                        ON ld.grade_course_id = gc.id
                     JOIN grades g
                        ON gc.grade_id = g.id
                     JOIN courses c
                        ON gc.course_id = c.id
                     JOIN teacher_class_assignments tca
                        ON tca.grade_course_id = gc.id
                     WHERE tca.teacher_id = $1
                     ORDER BY g.id, c.course_name`,
                    [req.user.id]
                );

            } else {
                return res.status(403).json({
                    message: "You do not have permission to view the learning library."
                });
            }

            return res.json({
                documents: result.rows
            });

        } catch (error) {
            console.error("Learning library error:", error);

            return res.status(500).json({
                message: "Could not load the learning library."
            });
        }
    }
);
// ========================================
// VIEW AN OFFICIAL LEARNING DOCUMENT
// ========================================

app.get(
    "/api/learning-library/:id/access",
    authenticateToken,
    async (req, res) => {
        try {
            const documentId = Number(req.params.id);

            if (!Number.isSafeInteger(documentId) || documentId <= 0) {
                return res.status(400).json({
                    message: "Invalid document ID."
                });
            }

            // Find the document.
            const documentResult = await pool.query(
                `SELECT id, document_url, grade_course_id
                 FROM learning_documents
                 WHERE id = $1`,
                [documentId]
            );

            if (documentResult.rows.length === 0) {
                return res.status(404).json({
                    message: "Document not found."
                });
            }

            const document = documentResult.rows[0];

            // Check whether this user is allowed to access it.
            if (req.user.role === "student") {

                const accessCheck = await pool.query(
                    `SELECT 1
                     FROM student_enrollments se
                     JOIN grade_courses gc
                        ON gc.grade_id = se.grade_id
                     WHERE se.student_id = $1
                       AND gc.id = $2`,
                    [req.user.id, document.grade_course_id]
                );

                if (accessCheck.rows.length === 0) {
                    return res.status(403).json({
                        message: "You cannot access this document."
                    });
                }

            } else if (req.user.role === "teacher") {

                const accessCheck = await pool.query(
                    `SELECT 1
                     FROM teacher_class_assignments
                     WHERE teacher_id = $1
                       AND grade_course_id = $2`,
                    [req.user.id, document.grade_course_id]
                );

                if (accessCheck.rows.length === 0) {
                    return res.status(403).json({
                        message: "You cannot access this document."
                    });
                }

            } else if (req.user.role !== "admin") {

                return res.status(403).json({
                    message: "You do not have permission to access this document."
                });
            }

            // Check that the storage path belongs to our official library.
            if (
                !document.document_url ||
                !document.document_url.startsWith("official/") ||
                !document.document_url.endsWith(".pdf")
            ) {
                return res.status(500).json({
                    message: "Invalid document storage path."
                });
            }

            // Generate a temporary signed URL valid for 5 minutes.
            const { data, error } = await supabase
                .storage
                .from("official-learning-library")
                .createSignedUrl(document.document_url, 300);

            if (error) {
                throw error;
            }

            return res.json({
                signedUrl: data.signedUrl
            });

        } catch (error) {
            console.error("Learning document access error:", error);

            return res.status(500).json({
                message: "Could not open this learning document."
            });
        }
    }
);
// ========================================
// ADMIN: UPLOAD OFFICIAL LEARNING DOCUMENT
// ========================================


app.post(
    "/api/admin/learning-documents",
    authenticateToken,
    requireAdmin,
    handlePdfUpload,
    async (req, res) => {

        let uploadedPath = null;

        try {
            const { title, description, grade_course_id } = req.body;

            // Validate required information
            if (!title || !title.trim() || !grade_course_id) {
                return res.status(400).json({
                    message: "Title and class/course are required."
                });
            }

            if (!req.file) {
                return res.status(400).json({
                    message: "Please select a PDF document."
                });
            }

            const gradeCourseId = Number(grade_course_id);

            if (!Number.isSafeInteger(gradeCourseId) || gradeCourseId <= 0) {
                return res.status(400).json({
                    message: "Invalid class/course selection."
                });
            }

            // Verify the actual PDF file signature
            const pdfSignature = req.file.buffer
                .subarray(0, 5)
                .toString();

            if (pdfSignature !== "%PDF-") {
                return res.status(400).json({
                    message: "The selected file is not a valid PDF."
                });
            }

            // Confirm that the selected class/course exists
            const gradeCourse = await pool.query(
                `SELECT id
                 FROM grade_courses
                 WHERE id = $1`,
                [gradeCourseId]
            );

            if (gradeCourse.rows.length === 0) {
                return res.status(400).json({
                    message: "Selected class/course does not exist."
                });
            }

            // Generate a unique storage path
            uploadedPath = `official/${randomUUID()}.pdf`;

            // Upload PDF to private Supabase storage
            const { error: storageError } = await supabase
                .storage
                .from("official-learning-library")
                .upload(uploadedPath, req.file.buffer, {
                    contentType: "application/pdf",
                    upsert: false
                });

            if (storageError) {
                throw storageError;
            }

            // Save document information in Neon
            const result = await pool.query(
                `INSERT INTO learning_documents
                    (title, description, grade_course_id, document_url)
                 VALUES ($1, $2, $3, $4)
                 RETURNING id, title, description, grade_course_id, created_at`,
                [
                    title.trim(),
                    description?.trim() || null,
                    gradeCourseId,
                    uploadedPath
                ]
            );

            return res.status(201).json({
                message: "Official learning document uploaded successfully!",
                document: result.rows[0]
            });

        } catch (error) {
            console.error("Learning document upload error:", error);

            // Remove uploaded file if database saving failed
            if (uploadedPath) {
                const { error: cleanupError } = await supabase
                    .storage
                    .from("official-learning-library")
                    .remove([uploadedPath]);

                if (cleanupError) {
                    console.error("Storage cleanup failed:", cleanupError);
                }
            }

            return res.status(500).json({
                message: "Could not upload the learning document."
            });
        }
    }
);
// ========================================
// START SERVER
// ========================================

app.listen(PORT, () => {
    console.log(`Madrasah Learning server running on port ${PORT}`);
});
