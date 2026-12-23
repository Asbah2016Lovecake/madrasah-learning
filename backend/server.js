
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const pool = require("./db");

const app = express();
const PORT = 3000;

// ========================================
// MIDDLEWARE
// ========================================

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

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
// START SERVER
// ========================================

app.listen(PORT, () => {
    console.log(`Madrasah Learning server running on port ${PORT}`);
});
