import { useState, useEffect } from "react";
import "./App.css";
import avatar01 from "./avatars/avatar-01.png";
import avatar02 from "./avatars/avatar-02.png";
import avatar03 from "./avatars/avatar-03.png";
import avatar04 from "./avatars/avatar-04.png";
import avatar05 from "./avatars/avatar-05.png";
import avatar06 from "./avatars/avatar-06.png";
import avatar07 from "./avatars/avatar-07.png";
import avatar08 from "./avatars/avatar-08.png";
import avatar09 from "./avatars/avatar-09.png";
import avatar10 from "./avatars/avatar-10.png";
import avatar11 from "./avatars/avatar-11.png";
import avatar12 from "./avatars/avatar-12.png";
import avatar13 from "./avatars/avatar-13.png";
import avatar14 from "./avatars/avatar-14.png";
import avatar15 from "./avatars/avatar-15.png";
import avatar16 from "./avatars/avatar-16.png";
import avatar17 from "./avatars/avatar-17.png";
import avatar18 from "./avatars/avatar-18.png";
import avatar19 from "./avatars/avatar-19.png";
import avatar20 from "./avatars/avatar-20.png";
import avatar21 from "./avatars/avatar-21.png";
import avatar22 from "./avatars/avatar-22.png";
import avatar23 from "./avatars/avatar-23.png";
import avatar24 from "./avatars/avatar-24.png";
import avatar25 from "./avatars/avatar-25.png";
import avatar26 from "./avatars/avatar-26.png";
import avatar27 from "./avatars/avatar-27.png";
import avatar28 from "./avatars/avatar-28.png";
import avatar29 from "./avatars/avatar-29.png";
import avatar30 from "./avatars/avatar-30.png";
import avatar31 from "./avatars/avatar-31.png";
import avatar32 from "./avatars/avatar-32.png";
// TEACHER AVATAR IMPORTS
import teacherAvatar01 from "./teacher-avatars/teacher-avatar-01.png";
import teacherAvatar02 from "./teacher-avatars/teacher-avatar-02.png";
import teacherAvatar03 from "./teacher-avatars/teacher-avatar-03.png";
import teacherAvatar04 from "./teacher-avatars/teacher-avatar-04.png";
import teacherAvatar05 from "./teacher-avatars/teacher-avatar-05.png";
import teacherAvatar06 from "./teacher-avatars/teacher-avatar-06.png";
import teacherAvatar07 from "./teacher-avatars/teacher-avatar-07.png";
import teacherAvatar08 from "./teacher-avatars/teacher-avatar-08.png";
import teacherAvatar09 from "./teacher-avatars/teacher-avatar-09.png";
import teacherAvatar10 from "./teacher-avatars/teacher-avatar-10.png";
import teacherAvatar11 from "./teacher-avatars/teacher-avatar-11.png";
import teacherAvatar12 from "./teacher-avatars/teacher-avatar-12.png";
import teacherAvatar13 from "./teacher-avatars/teacher-avatar-13.png";
import teacherAvatar14 from "./teacher-avatars/teacher-avatar-14.png";
import teacherAvatar15 from "./teacher-avatars/teacher-avatar-15.png";
import teacherAvatar16 from "./teacher-avatars/teacher-avatar-16.png";
import teacherAvatar17 from "./teacher-avatars/teacher-avatar-17.png";
import teacherAvatar18 from "./teacher-avatars/teacher-avatar-18.png";
import teacherAvatar19 from "./teacher-avatars/teacher-avatar-19.png";
import teacherAvatar20 from "./teacher-avatars/teacher-avatar-20.png";
import teacherAvatar21 from "./teacher-avatars/teacher-avatar-21.png";
import teacherAvatar22 from "./teacher-avatars/teacher-avatar-22.png";
import teacherAvatar23 from "./teacher-avatars/teacher-avatar-23.png";
import teacherAvatar24 from "./teacher-avatars/teacher-avatar-24.png";

// ========================================
// ILLUSTRATED STUDENT AVATARS
// ========================================

const illustratedAvatars = [
    { id: "avatar-01", image: avatar01 },
    { id: "avatar-02", image: avatar02 },
    { id: "avatar-03", image: avatar03 },
    { id: "avatar-04", image: avatar04 },
    { id: "avatar-05", image: avatar05 },
    { id: "avatar-06", image: avatar06 },
    { id: "avatar-07", image: avatar07 },
    { id: "avatar-08", image: avatar08 },
    { id: "avatar-09", image: avatar09 },
    { id: "avatar-10", image: avatar10 },
    { id: "avatar-11", image: avatar11 },
    { id: "avatar-12", image: avatar12 },
    { id: "avatar-13", image: avatar13 },
    { id: "avatar-14", image: avatar14 },
    { id: "avatar-15", image: avatar15 },
    { id: "avatar-16", image: avatar16 },
    { id: "avatar-17", image: avatar17 },
    { id: "avatar-18", image: avatar18 },
    { id: "avatar-19", image: avatar19 },
    { id: "avatar-20", image: avatar20 },
    { id: "avatar-21", image: avatar21 },
    { id: "avatar-22", image: avatar22 },
    { id: "avatar-23", image: avatar23 },
    { id: "avatar-24", image: avatar24 },
    { id: "avatar-25", image: avatar25 },
    { id: "avatar-26", image: avatar26 },
    { id: "avatar-27", image: avatar27 },
    { id: "avatar-28", image: avatar28 },
    { id: "avatar-29", image: avatar29 },
    { id: "avatar-30", image: avatar30 },
    { id: "avatar-31", image: avatar31 },
    { id: "avatar-32", image: avatar32 }
];

    // ========================================
// ILLUSTRATED TEACHER AVATARS
// ========================================

const illustratedTeacherAvatars = [
    { id: "teacher-avatar-01", image: teacherAvatar01 },
    { id: "teacher-avatar-02", image: teacherAvatar02 },
    { id: "teacher-avatar-03", image: teacherAvatar03 },
    { id: "teacher-avatar-04", image: teacherAvatar04 },
    { id: "teacher-avatar-05", image: teacherAvatar05 },
    { id: "teacher-avatar-06", image: teacherAvatar06 },
    { id: "teacher-avatar-07", image: teacherAvatar07 },
    { id: "teacher-avatar-08", image: teacherAvatar08 },
    { id: "teacher-avatar-09", image: teacherAvatar09 },
    { id: "teacher-avatar-10", image: teacherAvatar10 },
    { id: "teacher-avatar-11", image: teacherAvatar11 },
    { id: "teacher-avatar-12", image: teacherAvatar12 },
    { id: "teacher-avatar-13", image: teacherAvatar13 },
    { id: "teacher-avatar-14", image: teacherAvatar14 },
    { id: "teacher-avatar-15", image: teacherAvatar15 },
    { id: "teacher-avatar-16", image: teacherAvatar16 },
    { id: "teacher-avatar-17", image: teacherAvatar17 },
    { id: "teacher-avatar-18", image: teacherAvatar18 },
    { id: "teacher-avatar-19", image: teacherAvatar19 },
    { id: "teacher-avatar-20", image: teacherAvatar20 },
    { id: "teacher-avatar-21", image: teacherAvatar21 },
    { id: "teacher-avatar-22", image: teacherAvatar22 },
    { id: "teacher-avatar-23", image: teacherAvatar23 },
    { id: "teacher-avatar-24", image: teacherAvatar24 }
];
    

function App() {
    const [mode, setMode] = useState("login");
    // ========================================
// LIGHT AND DARK THEME
// ========================================
const [documentUploadLoading, setDocumentUploadLoading] = useState(false);
const [documentUploadMessage, setDocumentUploadMessage] = useState("");
const [documentUploadError, setDocumentUploadError] = useState("");
const [learningDocuments, setLearningDocuments] = useState([]);
const [learningDocumentsLoading, setLearningDocumentsLoading] = useState(false);
const [learningDocumentsError, setLearningDocumentsError] = useState("");
const [selectedAvatarKey, setSelectedAvatarKey] = useState(null);
// TEACHER PROFILE STATE
const [teacherAvatarUrl, setTeacherAvatarUrl] = useState(null);
const [selectedTeacherAvatarKey, setSelectedTeacherAvatarKey] = useState(null);
const [showTeacherProfile, setShowTeacherProfile] = useState(false);
const [teacherProfileName, setTeacherProfileName] = useState("");
const [teacherAvatarFile, setTeacherAvatarFile] = useState(null);
// STUDENT PROFILE EDITING
const [showEditProfile, setShowEditProfile] = useState(false);
const [editProfileName, setEditProfileName] = useState("");
const [profileMessage, setProfileMessage] = useState("");
const [avatarUrl, setAvatarUrl] = useState(null);
const [avatarMessage, setAvatarMessage] = useState("");
const [showAvatarOptions, setShowAvatarOptions] = useState(false);

// STUDENT AND TEACHER LEARNING LIBRARY

const [libraryDocuments, setLibraryDocuments] = useState([]);
const [libraryLoading, setLibraryLoading] = useState(false);
const [libraryError, setLibraryError] = useState("");
const [openingDocumentId, setOpeningDocumentId] = useState(null);
const [theme, setTheme] = useState(() => {
    return localStorage.getItem("madrasah-theme") || "light";
});
// STUDENT RESULTS

const [studentResults, setStudentResults] = useState([]);

const [studentResultsLoading, setStudentResultsLoading] =
    useState(false);

const [studentResultsError, setStudentResultsError] =
    useState("");
useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("madrasah-theme", theme);
}, [theme]);

function toggleTheme() {
    setTheme(current =>
        current === "light" ? "dark" : "light"
    );
}
    const [selectedRole, setSelectedRole] = useState("student");

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
    });

    // ========================================
    // AUTHENTICATION
    // ========================================

    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const [token, setToken] = useState(() =>
        localStorage.getItem("token")
    );

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // ========================================
    // STUDENT INFORMATION
    // ========================================

    const [grade, setGrade] = useState(null);
    const [gradeLoading, setGradeLoading] = useState(true);

    const [courses, setCourses] = useState([]);
    const [coursesLoading, setCoursesLoading] = useState(true);
    // ========================================
// STUDENT ASSIGNMENTS
// ========================================

const [studentAssignments, setStudentAssignments] = useState([]);
const [studentAssignmentsLoading, setStudentAssignmentsLoading] = useState(false);
const [studentAssignmentsError, setStudentAssignmentsError] = useState("");

const [selectedStudentAssignment, setSelectedStudentAssignment] = useState(null);
const [studentAnswers, setStudentAnswers] = useState({});
const [submissionLoading, setSubmissionLoading] = useState(false);
const [submissionError, setSubmissionError] = useState("");
const [submissionSuccess, setSubmissionSuccess] = useState("");
    // ========================================
    // TEACHER INFORMATION
    // ========================================

    const [teacherClasses, setTeacherClasses] = useState([]);
    const [teacherClassesLoading, setTeacherClassesLoading] = useState(true);
    const [teacherClassesError, setTeacherClassesError] = useState("");

    const [teacherStudents, setTeacherStudents] = useState([]);
    const [teacherStudentsLoading, setTeacherStudentsLoading] = useState(true);
    const [teacherStudentsError, setTeacherStudentsError] = useState("");

    // ========================================
    // ADMIN INFORMATION
    // ========================================

    const [teacherApplications, setTeacherApplications] = useState([]);
    const [applicationsLoading, setApplicationsLoading] = useState(true);
    const [adminMessage, setAdminMessage] = useState("");

    const [assignmentOptions, setAssignmentOptions] = useState({
        teachers: [],
        students: [],
        gradeCourses: []
    });

    const [assignmentLoading, setAssignmentLoading] = useState(true);

    const [assignmentForm, setAssignmentForm] = useState({
        teacherId: "",
        gradeCourseId: ""
    });
    // ========================================
// ADMIN: STUDENT ENROLMENTS
// ========================================

const [studentEnrolmentOptions, setStudentEnrolmentOptions] = useState({
    students: [],
    grades: []
});

const [studentEnrolments, setStudentEnrolments] = useState([]);

const [studentEnrolmentLoading, setStudentEnrolmentLoading] = useState(false);

const [studentEnrolmentForm, setStudentEnrolmentForm] = useState({
    studentId: "",
    gradeId: ""
});

const [studentEnrolmentMessage, setStudentEnrolmentMessage] = useState("");
const [studentEnrolmentError, setStudentEnrolmentError] = useState("");

    // ========================================
    // TEACHER ASSIGNMENT CREATION
    // ========================================

    const [teacherAssignmentForm, setTeacherAssignmentForm] = useState({
        gradeCourseId: "",
        title: "",
        instructions: "",
        dueDate: "",
        questions: []
    });

    const [newQuestion, setNewQuestion] = useState({
        questionText: "",
        questionType: "multiple_choice",
        marks: 1,
        options: ["", ""],
        correctAnswer: ""
    });

    const [showAssignmentForm, setShowAssignmentForm] = useState(false);
    const [assignmentMessage, setAssignmentMessage] = useState("");
// ========================================
// TEACHER: SAVED ASSIGNMENTS
// ========================================

const [teacherAssignments, setTeacherAssignments] = useState([]);
const [teacherAssignmentsLoading, setTeacherAssignmentsLoading] = useState(false);
const [teacherAssignmentsError, setTeacherAssignmentsError] = useState("");
// Teacher submissions
const [teacherSubmissions, setTeacherSubmissions] = useState([]);
const [teacherSubmissionsLoading, setTeacherSubmissionsLoading] = useState(false);
const [teacherSubmissionsError, setTeacherSubmissionsError] = useState("");
const [markingInputs, setMarkingInputs] = useState({});
    // ========================================
    // TEACHER: ADD QUESTION
    // ========================================

    function addQuestion() {
        setAssignmentMessage("");

        if (!newQuestion.questionText.trim()) {
            setAssignmentMessage("Please enter a question.");
            return;
        }

        if (
            !Number.isInteger(Number(newQuestion.marks)) ||
            Number(newQuestion.marks) <= 0
        ) {
            setAssignmentMessage(
                "Marks must be a positive whole number."
            );
            return;
        }

        if (
            newQuestion.questionType === "multiple_choice" &&
            (
                newQuestion.options.filter(option => option.trim()).length < 2 ||
                !newQuestion.correctAnswer ||
                !newQuestion.options.includes(newQuestion.correctAnswer)
            )
        ) {
            setAssignmentMessage(
                "Add at least two options and select the correct answer."
            );
            return;
        }

        setTeacherAssignmentForm(previous => ({
            ...previous,
            questions: [
                ...previous.questions,
                {
                    ...newQuestion,
                    questionText: newQuestion.questionText.trim(),
                    options:
                        newQuestion.questionType === "multiple_choice"
                            ? newQuestion.options.filter(option => option.trim())
                            : [],
                    marks: Number(newQuestion.marks)
                }
            ]
        }));

        setNewQuestion({
            questionText: "",
            questionType: "multiple_choice",
            marks: 1,
            options: ["", ""],
            correctAnswer: ""
        });

        setAssignmentMessage("Question added successfully!");
    }

    // ========================================
    // TEACHER: REMOVE QUESTION
    // ========================================

    function removeQuestion(index) {
        setTeacherAssignmentForm(previous => ({
            ...previous,
            questions: previous.questions.filter(
                (_, questionIndex) => questionIndex !== index
            )
        }));
    }

    // ========================================
    // TEACHER: SAVE OR PUBLISH ASSIGNMENT
    // ========================================

    async function saveTeacherAssignment(publish) {
        setAssignmentMessage("");

        if (!teacherAssignmentForm.gradeCourseId) {
            setAssignmentMessage("Please select a class.");
            return;
        }

        if (!teacherAssignmentForm.title.trim()) {
            setAssignmentMessage("Please enter an assignment title.");
            return;
        }

        if (teacherAssignmentForm.questions.length === 0) {
            setAssignmentMessage("Please add at least one question.");
            return;
        }

        try {
            const response = await fetch(
                "http://localhost:3000/api/teacher/assignments",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        ...teacherAssignmentForm,
                        isPublished: publish
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Could not save assignment."
                );
            }

            setAssignmentMessage(data.message);
            await loadTeacherAssignments();

            setTeacherAssignmentForm({
                gradeCourseId: "",
                title: "",
                instructions: "",
                dueDate: "",
                questions: []
            });

            setNewQuestion({
                questionText: "",
                questionType: "multiple_choice",
                marks: 1,
                options: ["", ""],
                correctAnswer: ""
            });

        } catch (error) {
            setAssignmentMessage(error.message);
        }
    }
    // ========================================
// TEACHER: LOAD SAVED ASSIGNMENTS
// ========================================

async function loadTeacherAssignments() {
    setTeacherAssignmentsLoading(true);
    setTeacherAssignmentsError("");

    try {
        const response = await fetch(
            "http://localhost:3000/api/teacher/assignments",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Could not load assignments."
            );
        }

        setTeacherAssignments(data.assignments || []);

    } catch (error) {
        setTeacherAssignmentsError(error.message);
    } finally {
        setTeacherAssignmentsLoading(false);
    }
}
async function deleteTeacherAssignment(assignmentId, assignmentTitle) {
    const confirmed = window.confirm(
        `Are you sure you want to delete "${assignmentTitle}"?\n\nThis cannot be undone. Assignments with student submissions are protected.`
    );

    if (!confirmed) return;

    try {
        const response = await fetch(
            `http://localhost:3000/api/teacher/assignments/${assignmentId}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Could not delete assignment."
            );
        }

        alert(data.message);

        await loadTeacherAssignments();

    } catch (error) {
        alert(error.message);
    }
}
async function loadTeacherSubmissions() {
    setTeacherSubmissionsLoading(true);
    setTeacherSubmissionsError("");

    try {
        const response = await fetch(
            "http://localhost:3000/api/teacher/submissions",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Could not load submissions."
            );
        }

        setTeacherSubmissions(data.submissions || []);

    } catch (error) {
        setTeacherSubmissionsError(error.message);
    } finally {
        setTeacherSubmissionsLoading(false);
    }
}
    // ========================================
    // GENERAL FORM HANDLING
    // ========================================

    function handleChange(event) {
        setFormData(previous => ({
            ...previous,
            [event.target.name]: event.target.value
        }));
    }
async function saveStudentMark(submissionId, answerId) {
    const markData = markingInputs[answerId];

    if (!markData || markData.marksAwarded === "") {
        alert("Please enter a mark first.");
        return;
    }

    try {
        const response = await fetch(
            `http://localhost:3000/api/teacher/submissions/${submissionId}/answers/${answerId}`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    marksAwarded: Number(markData.marksAwarded),
                    teacherFeedback: markData.teacherFeedback || ""
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Could not save marks.");
        }

        alert(data.message);

        await loadTeacherSubmissions();

    } catch (error) {
        alert(error.message);
    }
}
async function releaseStudentResults(submissionId) {
    const confirmed = window.confirm(
        "Are you sure you want to release these results to the student?"
    );

    if (!confirmed) return;

    try {
        const response = await fetch(
            `http://localhost:3000/api/teacher/submissions/${submissionId}/release`,
            {
                method: "PATCH",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Could not release results."
            );
        }

        alert(
            `${data.message}\nTotal: ${data.total_marks} / ${data.maximum_marks}`
        );

        await loadTeacherSubmissions();

    } catch (error) {
        alert(error.message);
    }
}
// ========================================
// LOAD STUDENT ASSIGNMENTS
// ========================================

async function loadStudentAssignments() {
    setStudentAssignmentsLoading(true);
    setStudentAssignmentsError("");

    try {
        const response = await fetch(
            "http://localhost:3000/api/student/assignments",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Could not load assignments."
            );
        }

        setStudentAssignments(data.assignments || []);

    } catch (error) {
        console.error("Student assignments error:", error);
        setStudentAssignmentsError(error.message);

    } finally {
        setStudentAssignmentsLoading(false);
    }
}
// ========================================
// STUDENT: LOAD RELEASED RESULTS
// ========================================

async function loadStudentResults() {

    setStudentResultsLoading(true);
    setStudentResultsError("");

    try {

        const response = await fetch(
            "http://localhost:3000/api/student/results",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Could not load your results."
            );
        }

        setStudentResults(data.results || []);

    } catch (error) {

        console.error("Student results error:", error);

        setStudentResultsError(error.message);

    } finally {

        setStudentResultsLoading(false);

    }
}
// UPDATE STUDENT PROFILE
const updateStudentProfile = async () => {
    try {
        setProfileMessage("");

        const response = await fetch(
            "http://localhost:3000/api/student/profile",
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    fullName: editProfileName
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Could not update profile.");
        }

        const updatedUser = {
            ...user,
            ...data.user
        };

        setUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser));

        setProfileMessage("Profile updated successfully! ⭐");
        setShowEditProfile(false);

    } catch (error) {
        setProfileMessage(error.message);
    }
};
// ========================================
// UPDATE TEACHER PROFILE
// ========================================

const updateTeacherProfile = async () => {
    try {
        setProfileMessage("");

        const response = await fetch(
            "http://localhost:3000/api/teacher/profile",
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    fullName: teacherProfileName
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Could not update profile.");
        }

        const updatedUser = {
            ...user,
            ...data.user
        };

        setUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser));

        setProfileMessage("Profile updated successfully! ⭐");
        setShowTeacherProfile(false);

    } catch (error) {
        setProfileMessage(error.message);
    }
};
// ========================================
// SELECT TEACHER ILLUSTRATED AVATAR
// ========================================

const selectTeacherAvatar = async (avatarId) => {
    try {
        setProfileMessage("");

        const response = await fetch(
            "http://localhost:3000/api/teacher/avatar/illustrated",
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    avatarId
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Could not update avatar.");
        }

        setSelectedTeacherAvatarKey(avatarId);
        setTeacherAvatarUrl(null);

        setProfileMessage("Avatar updated successfully! ⭐");

    } catch (error) {
        setProfileMessage(error.message);
    }
};
// ========================================
// UPLOAD TEACHER PROFILE PICTURE
// ========================================

const uploadTeacherAvatar = async () => {
    if (!teacherAvatarFile) {
        setProfileMessage("Please select a picture first.");
        return;
    }

    try {
        setProfileMessage("");

        const formData = new FormData();
        formData.append("avatar", teacherAvatarFile);

        const response = await fetch(
            "http://localhost:3000/api/teacher/avatar",
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`
                },
                body: formData
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Could not upload picture.");
        }

        setSelectedTeacherAvatarKey(null);
        setTeacherAvatarFile(null);

        // Reload the signed image URL.
        const avatarResponse = await fetch(
            "http://localhost:3000/api/teacher/avatar",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const avatarData = await avatarResponse.json();

        if (!avatarResponse.ok) {
            throw new Error(avatarData.message || "Could not load picture.");
        }

        setTeacherAvatarUrl(avatarData.avatarUrl || null);

        setProfileMessage("Profile picture uploaded successfully! ⭐");

    } catch (error) {
        setProfileMessage(error.message);
    }
};
// ========================================
// STUDENT: UPLOAD PROFILE AVATAR
// ========================================

const uploadStudentAvatar = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    try {
        setAvatarMessage("Uploading picture...");

        const formData = new FormData();
        formData.append("avatar", file);

        const response = await fetch(
            "http://localhost:3000/api/student/avatar",
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`
                },
                body: formData
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Upload failed.");
        }

        const updatedUser = {
            ...user,
            ...data.user
        };

        setUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser));

        const avatarResponse = await fetch(
            "http://localhost:3000/api/student/avatar",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const avatarData = await avatarResponse.json();

        if (!avatarResponse.ok) {
            throw new Error(avatarData.message || "Could not load picture.");
        }

        setAvatarUrl(avatarData.avatarUrl);
        setAvatarMessage("Profile picture updated successfully! ⭐");

    } catch (error) {
        setAvatarMessage(error.message);
    }

    event.target.value = "";
};
// ========================================
// STUDENT: SELECT ILLUSTRATED AVATAR
// ========================================

const chooseIllustratedAvatar = async (avatarId) => {
    try {
        setAvatarMessage("Saving your avatar...");

        const response = await fetch(
            "http://localhost:3000/api/student/avatar/illustrated",
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    avatarId
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Could not save avatar.");
        }

        const updatedUser = {
            ...user,
            ...data.user
        };

        setUser(updatedUser);

        localStorage.setItem(
            "user",
            JSON.stringify(updatedUser)
        );

        setSelectedAvatarKey(avatarId);
        setAvatarUrl(null);
        setAvatarMessage("Avatar updated successfully! ⭐");

    } catch (error) {
        setAvatarMessage(error.message);
    }
};
// ========================================
// STUDENT: SUBMIT ASSIGNMENT
// ========================================

async function submitStudentAssignment() {
    if (!selectedStudentAssignment || submissionLoading) {
        return;
    }

    setSubmissionLoading(true);
    setSubmissionError("");
    setSubmissionSuccess("");

    try {
        const response = await fetch(
            `http://localhost:3000/api/student/assignments/${selectedStudentAssignment.id}/submit`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    answers: studentAnswers
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Could not submit your assignment."
            );
        }

        setSubmissionSuccess(data.message);
        setStudentAnswers({});

    } catch (error) {
        console.error("Submit assignment error:", error);
        setSubmissionError(error.message);

    } finally {
        setSubmissionLoading(false);
    }
}
// ========================================
// ADMIN: LOAD STUDENT ENROLMENTS
// ========================================

async function loadStudentEnrolmentOptions() {
    setStudentEnrolmentLoading(true);
    setStudentEnrolmentError("");

    try {
        const response = await fetch(
            "http://localhost:3000/api/admin/student-enrolment-options",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Could not load student enrolments."
            );
        }

        setStudentEnrolmentOptions({
            students: data.students || [],
            grades: data.grades || []
        });
console.log("Students received from backend:", data.students);
        setStudentEnrolments(data.students || []);

    } catch (error) {
        console.error("Student enrolment loading error:", error);
        setStudentEnrolmentError(error.message);

    } finally {
        setStudentEnrolmentLoading(false);
    }
}
// ========================================
// STUDENT: RESET PROFILE AVATAR
// ========================================

const resetStudentAvatar = async () => {
    try {
        setAvatarMessage("Resetting avatar...");

        const response = await fetch(
            "http://localhost:3000/api/student/avatar/reset",
            {
                method: "PATCH",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        const updatedUser = {
            ...user,
            ...data.user
        };

        setUser(updatedUser);

        localStorage.setItem(
            "user",
            JSON.stringify(updatedUser)
        );

        setAvatarUrl(null);
        setSelectedAvatarKey(null);
        setAvatarMessage("Your default avatar has been restored! ⭐");

    } catch (error) {
        setAvatarMessage(error.message);
    }
};
// ========================================
// ADMIN: ASSIGN STUDENT GRADE
// ========================================
async function handleDocumentUpload(event) {
event.preventDefault();

const form = event.currentTarget;

setDocumentUploadLoading(true);
    setDocumentUploadMessage("");
    setDocumentUploadError("");

    try {
        const formData = new FormData(event.currentTarget);

        const response = await fetch(
            "http://localhost:3000/api/admin/learning-documents",
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`
                },
                body: formData
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Document upload failed.");
        }

        setDocumentUploadMessage(data.message);
form.reset();

await loadAdminLearningDocuments();
    } catch (error) {
        setDocumentUploadError(error.message);

    } finally {
        setDocumentUploadLoading(false);
    }
}
// ========================================
// DELETE OFFICIAL LEARNING DOCUMENT
// ========================================

async function deleteLearningDocument(documentId, documentTitle) {

    const confirmed = window.confirm(
        `Are you sure you want to delete "${documentTitle}"? This will permanently delete the PDF.`
    );

    if (!confirmed) {
        return;
    }

    setLearningDocumentsError("");

    try {
        const response = await fetch(
            `http://localhost:3000/api/admin/learning-documents/${documentId}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Could not delete document.");
        }

        await loadAdminLearningDocuments();

        setDocumentUploadMessage(data.message);

    } catch (error) {
        setLearningDocumentsError(error.message);
    }
}
// ========================================
// LOAD STUDENT AND TEACHER LIBRARY
// ========================================

async function loadLearningLibrary() {
    setLibraryLoading(true);
    setLibraryError("");

    try {
        const response = await fetch(
            "http://localhost:3000/api/learning-library",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Could not load the learning library."
            );
        }

        setLibraryDocuments(data.documents || []);

    } catch (error) {
        setLibraryError(error.message);

    } finally {
        setLibraryLoading(false);
    }
}
// ========================================
// OPEN OFFICIAL LEARNING DOCUMENT
// ========================================

async function openLearningDocument(documentId) {
    const pdfWindow = window.open("about:blank", "_blank");

    if (!pdfWindow) {
        setLibraryError("Please allow pop-ups to open PDF documents.");
        return;
    }

    pdfWindow.opener = null;
    setOpeningDocumentId(documentId);
    setLibraryError("");

    try {
        const response = await fetch(
            `http://localhost:3000/api/learning-library/${documentId}/access`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Could not open this document.");
        }

        if (!data.signedUrl) {
            throw new Error("The server did not provide a PDF link.");
        }

        pdfWindow.location.href = data.signedUrl;

    } catch (error) {
        pdfWindow.close();
        setLibraryError(error.message);

    } finally {
        setOpeningDocumentId(null);
    }
}
// ========================================
// LOAD ADMIN OFFICIAL LEARNING DOCUMENTS
// ========================================

async function loadAdminLearningDocuments() {
    setLearningDocumentsLoading(true);
    setLearningDocumentsError("");

    try {
        const response = await fetch(
            "http://localhost:3000/api/admin/learning-documents",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Could not load learning documents."
            );
        }

        setLearningDocuments(data.documents || []);

    } catch (error) {
        setLearningDocumentsError(error.message);

    } finally {
        setLearningDocumentsLoading(false);
    }
}
useEffect(() => {
    if (token && user?.role === "admin") {
        loadAdminLearningDocuments();
    }
}, [token, user]);
// LOAD LIBRARY FOR STUDENTS AND TEACHERS

useEffect(() => {
    if (
        token &&
        (user?.role === "student" || user?.role === "teacher")
    ) {
        loadLearningLibrary();
    }
}, [token, user]);
async function handleStudentEnrolment(event) {
    event.preventDefault();

    setStudentEnrolmentMessage("");
    setStudentEnrolmentError("");

    if (
        !studentEnrolmentForm.studentId ||
        !studentEnrolmentForm.gradeId
    ) {
        setStudentEnrolmentError(
            "Please select a student and a grade."
        );
        return;
    }

    try {
        const response = await fetch(
            "http://localhost:3000/api/admin/student-enrolments",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(studentEnrolmentForm)
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Could not assign student grade."
            );
        }

        setStudentEnrolmentMessage(data.message);

        setStudentEnrolmentForm({
            studentId: "",
            gradeId: ""
        });

        await loadStudentEnrolmentOptions();

    } catch (error) {
        console.error("Student enrolment error:", error);
        setStudentEnrolmentError(error.message);
    }
}

    async function handleSubmit(event) {
        event.preventDefault();

        setMessage("");
        setLoading(true);

        try {
            const endpoint =
                mode === "login"
                    ? "/api/login"
                    : "/api/register";

            const response = await fetch(
                `http://localhost:3000${endpoint}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        ...formData,
                        role: selectedRole
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Something went wrong."
                );
            }

            if (mode === "login") {
                setUser(data.user);
                setToken(data.token);

                localStorage.setItem(
                    "user",
                    JSON.stringify(data.user)
                );

                localStorage.setItem("token", data.token);

                setMessage("");
            } else {
                setMessage(
                    selectedRole === "teacher"
                        ? "Teacher application submitted! Your account is awaiting administrator approval."
                        : "Student account created successfully! You can now log in."
                );

                setMode("login");

                setFormData({
                    fullName: "",
                    email: "",
                    password: ""
                });
            }

        } catch (error) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    }

    // ========================================
    // LOG OUT
    // ========================================

    function logout() {
        setUser(null);
        setToken(null);
        setMessage("");
        setAdminMessage("");

        localStorage.removeItem("user");
        localStorage.removeItem("token");

        setFormData({
            fullName: "",
            email: "",
            password: ""
        });

        setMode("login");
        setSelectedRole("student");
    }

    // ========================================
    // ADMIN: APPROVE OR REJECT TEACHERS
    // ========================================

    async function updateTeacherApplication(id, status) {
        try {
            setAdminMessage("");

            const response = await fetch(
                `http://localhost:3000/api/admin/teacher-applications/${id}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({ status })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Could not update application."
                );
            }

            setTeacherApplications(previous =>
                previous.filter(application => application.id !== id)
            );

            setAdminMessage(data.message);

            if (status === "approved") {
                const optionsResponse = await fetch(
                    "http://localhost:3000/api/admin/assignment-options",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const optionsData = await optionsResponse.json();

                if (!optionsResponse.ok) {
                    throw new Error(
                        optionsData.message ||
                        "Could not refresh teacher list."
                    );
                }

                setAssignmentOptions(optionsData);
            }

        } catch (error) {
            setAdminMessage(error.message);
        }
    }

    // ========================================
    // ADMIN: ASSIGN TEACHER TO CLASS
    // ========================================

    async function handleClassAssignment(event) {
        event.preventDefault();
        setAdminMessage("");

        try {
            const response = await fetch(
                "http://localhost:3000/api/admin/class-assignments",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify(assignmentForm)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Could not assign teacher."
                );
            }

            setAdminMessage(data.message);

            setAssignmentForm({
                teacherId: "",
                gradeCourseId: ""
            });

        } catch (error) {
            setAdminMessage(error.message);
        }
    }

    // ========================================
    // LOAD STUDENT GRADE
    // ========================================

    useEffect(() => {
        async function fetchGrade() {
            if (!token || user?.role !== "student") {
                setGradeLoading(false);
                return;
            }

            setGradeLoading(true);

            try {
                const response = await fetch(
                    "http://localhost:3000/api/my-grade",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message);
                }

                setGrade(data.grade);

            } catch (error) {
                console.error("Grade loading error:", error.message);
            } finally {
                setGradeLoading(false);
            }
        }

        fetchGrade();
    }, [token, user]);
    // ========================================
// LOAD STUDENT AVATAR
// ========================================

useEffect(() => {
    async function fetchAvatar() {
        if (!token || user?.role !== "student") {
            setAvatarUrl(null);
            return;
        }

        try {
            const response = await fetch(
                "http://localhost:3000/api/student/avatar",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            setAvatarUrl(data.avatarUrl || null);
setSelectedAvatarKey(data.avatarKey || null);

        } catch (error) {
            console.error("Avatar loading error:", error.message);
        }
    }

    fetchAvatar();
}, [token, user?.id]);
// ========================================
// LOAD TEACHER AVATAR
// ========================================

useEffect(() => {
    async function fetchTeacherAvatar() {
        if (!token || user?.role !== "teacher") {
            setTeacherAvatarUrl(null);
            setSelectedTeacherAvatarKey(null);
            return;
        }

        try {
            const response = await fetch(
                "http://localhost:3000/api/teacher/avatar",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            setTeacherAvatarUrl(data.avatarUrl || null);
            setSelectedTeacherAvatarKey(data.avatarKey || null);

        } catch (error) {
            console.error(
                "Teacher avatar loading error:",
                error.message
            );
        }
    }

    fetchTeacherAvatar();
}, [token, user?.id]);

    // ========================================
    // LOAD STUDENT COURSES
    // ========================================

    useEffect(() => {
        async function fetchCourses() {
            if (!token || user?.role !== "student") {
                setCoursesLoading(false);
                return;
            }

            setCoursesLoading(true);

            try {
                const response = await fetch(
                    "http://localhost:3000/api/my-courses",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message);
                }

                setCourses(data.courses || []);

            } catch (error) {
                console.error("Courses loading error:", error.message);
            } finally {
                setCoursesLoading(false);
            }
        }

        fetchCourses();
    }, [token, user]);

    // ========================================
    // ADMIN: LOAD TEACHER APPLICATIONS
    // ========================================

    useEffect(() => {
        async function fetchTeacherApplications() {
            if (!token || !user || user.role !== "admin") {
                setApplicationsLoading(false);
                return;
            }

            setApplicationsLoading(true);

            try {
                const response = await fetch(
                    "http://localhost:3000/api/admin/teacher-applications",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Could not load applications."
                    );
                }

                setTeacherApplications(data.applications || []);

            } catch (error) {
                setAdminMessage(error.message);
            } finally {
                setApplicationsLoading(false);
            }
        }

        fetchTeacherApplications();
    }, [token, user]);

    // ========================================
    // ADMIN: LOAD ASSIGNMENT OPTIONS
    // ========================================

    useEffect(() => {
        async function fetchAssignmentOptions() {
            if (!token || !user || user.role !== "admin") {
                setAssignmentLoading(false);
                return;
            }

            setAssignmentLoading(true);

            try {
                const response = await fetch(
                    "http://localhost:3000/api/admin/assignment-options",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Could not load assignment options."
                    );
                }

                setAssignmentOptions(data);

            } catch (error) {
                setAdminMessage(error.message);
            } finally {
                setAssignmentLoading(false);
            }
        }

        fetchAssignmentOptions();
    }, [token, user]);

    // ========================================
    // TEACHER: LOAD ASSIGNED CLASSES
    // ========================================

    useEffect(() => {
        async function fetchTeacherClasses() {
            if (!token || !user || user.role !== "teacher") {
                setTeacherClassesLoading(false);
                return;
            }

            setTeacherClassesLoading(true);
            setTeacherClassesError("");

            try {
                const response = await fetch(
                    "http://localhost:3000/api/teacher/my-classes",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Could not load your classes."
                    );
                }

                setTeacherClasses(data.classes || []);

            } catch (error) {
                setTeacherClassesError(error.message);
            } finally {
                setTeacherClassesLoading(false);
            }
        }

        fetchTeacherClasses();
    }, [token, user]);

    // ========================================
    // TEACHER: LOAD STUDENTS
    // ========================================

    useEffect(() => {
        async function fetchTeacherStudents() {
            if (!token || !user || user.role !== "teacher") {
                setTeacherStudentsLoading(false);
                return;
            }

            setTeacherStudentsLoading(true);
            setTeacherStudentsError("");

            try {
                const response = await fetch(
                    "http://localhost:3000/api/teacher/my-students",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Could not load your students."
                    );
                }

                setTeacherStudents(data.students || []);

            } catch (error) {
                setTeacherStudentsError(error.message);
            } finally {
                setTeacherStudentsLoading(false);
            }
        }

        fetchTeacherStudents();
    }, [token, user]);
    // ========================================
// LOAD ASSIGNMENTS FOR STUDENTS
// ========================================

useEffect(() => {
    if (!token || !user || user.role !== "student") {
        setStudentAssignmentsLoading(false);
        return;
    }

    loadStudentAssignments();
}, [token, user]);
// ========================================
// TEACHER: LOAD ASSIGNMENTS
// ========================================

useEffect(() => {
    if (!token || !user || user.role !== "teacher") {
        setTeacherAssignmentsLoading(false);
        return;
    }

    loadTeacherAssignments();
}, [token, user]);
// ========================================
// ADMIN: LOAD STUDENT ENROLMENTS
// ========================================

useEffect(() => {
    if (!token || !user || user.role !== "admin") {
        setStudentEnrolmentLoading(false);
        return;
    }

    loadStudentEnrolmentOptions();
}, [token, user]);
// ========================================
// LOAD STUDENT RESULTS
// ========================================

useEffect(() => {

    if (user && token && user.role === "student") {
        loadStudentResults();
    }

}, [user, token]);
    // ========================================
    // ADMINISTRATOR DASHBOARD
    // ========================================

    if (user && token && user.role === "admin") {
    
        return (
            <div className="dashboard admin-dashboard">

    <aside className="dashboard-sidebar">

        <div className="sidebar-brand">
            <h2>🌙 Madrasah Learning</h2>
            <p>Administrator Portal</p>
        </div>

        <nav className="sidebar-navigation">

            <a href="#admin-dashboard" className="active">
                🏠 Dashboard
            </a>

            <a href="#teacher-applications">
                👩‍🏫 Teacher Applications
            </a>

            <a href="#teacher-assignments">
                📋 Teacher Assignments
            </a>

            <a href="#student-enrolments">
                🎓 Student Enrolments
            </a>

            <a href="#learning-library">
                📚 Learning Library
            </a>

        </nav>

    </aside>

    <div className="dashboard-main" id="admin-dashboard">

        <header className="dashboard-header">
                    <h1>🔐 Administrator Dashboard</h1>

                    <p>
                        Welcome, {
                            user.full_name ||
                            user.fullName ||
                            "Administrator"
                        }!
                    </p>

                    <button onClick={logout}>
                        Log Out
                    </button>
                    <button
    type="button"
    className="theme-toggle"
    onClick={toggleTheme}
>
    {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
</button>
                </header>

                <main className="dashboard-content" id="teacher-applications">
                    <h2>Teacher Applications</h2>

                    <p>
                        Review applications from teachers
                        requesting access to the platform.
                    </p>

                    {adminMessage && (
                        <p role="status" aria-live="polite">
                            {adminMessage}
                        </p>
                    )}

                    {applicationsLoading ? (
                        <p>Loading applications...</p>
                    ) : teacherApplications.length === 0 ? (
                        <p>No pending teacher applications.</p>
                    ) : (
                        teacherApplications.map(application => (
                            <div
                                className="dashboard-card"
                                key={application.id}
                            >
                                <h3>{application.full_name}</h3>
                                <p>{application.email}</p>

                                <p>
                                    Application ID: {application.id}
                                </p>

                                <p>
                                    Applied: {
                                        new Date(
                                            application.created_at
                                        ).toLocaleDateString()
                                    }
                                </p>

                                <div className="application-actions">

                                    <button
                                        type="button"
                                        onClick={() =>
                                            updateTeacherApplication(
                                                application.id,
                                                "approved"
                                            )
                                        }
                                    >
                                        ✅ Approve
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (
                                                window.confirm(
                                                    "Are you sure you want to reject this application?"
                                                )
                                            ) {
                                                updateTeacherApplication(
                                                    application.id,
                                                    "rejected"
                                                );
                                            }
                                        }}
                                    >
                                        ❌ Reject
                                    </button>

                                </div>
                            </div>
                        ))
                    )}

                </main>

                {/* ADMIN CLASS ASSIGNMENT MANAGEMENT */}

                <section
    className="assignment-management"
    id="teacher-assignments"
>

                    <h2>👩‍🏫 Teacher Assignments</h2>

                    <p>
                        Assign teachers to classes.
                        Each class consists of a grade and a course.
                    </p>

                    {assignmentLoading ? (
                        <p>Loading teachers and classes...</p>
                    ) : (
                        <form onSubmit={handleClassAssignment}>

                            <label>Select Teacher</label>

                            <select
                                value={assignmentForm.teacherId}
                                onChange={event =>
                                    setAssignmentForm(previous => ({
                                        ...previous,
                                        teacherId: event.target.value
                                    }))
                                }
                                required
                            >
                                <option value="">Choose a teacher</option>

                                {assignmentOptions.teachers.map(teacher => (
                                    <option
                                        key={teacher.id}
                                        value={teacher.id}
                                    >
                                        {teacher.full_name}
                                    </option>
                                ))}

                            </select>

                            <label>Select Class</label>

                            <select
                                value={assignmentForm.gradeCourseId}
                                onChange={event =>
                                    setAssignmentForm(previous => ({
                                        ...previous,
                                        gradeCourseId: event.target.value
                                    }))
                                }
                                required
                            >
                                <option value="">Choose a class</option>

                                {assignmentOptions.gradeCourses.map(course => (
                                    <option
                                        key={course.id}
                                        value={course.id}
                                    >
                                        {course.grade_name} - {course.course_name}
                                    </option>
                                ))}

                            </select>

                            <button
                                type="submit"
                                disabled={
                                    !assignmentForm.teacherId ||
                                    !assignmentForm.gradeCourseId
                                }
                            >
                                Assign Teacher
                            </button>

                        </form>
                    )}

                </section>
{/* ADMIN: STUDENT ENROLMENTS */}

<section
    className="assignment-management"
    id="student-enrolments"
>

    <h2>🎓 Manage Student Enrolments</h2>

    <p>
        Assign students to grades or change their existing grade.
        Their courses will update automatically.
    </p>

    {studentEnrolmentMessage && (
        <p role="status">
            ✅ {studentEnrolmentMessage}
        </p>
    )}

    {studentEnrolmentError && (
        <p role="alert">
            ❌ {studentEnrolmentError}
        </p>
    )}

    {studentEnrolmentLoading ? (
        <p>Loading students and grades...</p>
    ) : (
        <>
            <form onSubmit={handleStudentEnrolment}>

                <label>Select Student</label>

                <select
                    value={studentEnrolmentForm.studentId}
                    onChange={event =>
                        setStudentEnrolmentForm(previous => ({
                            ...previous,
                            studentId: event.target.value
                        }))
                    }
                    required
                >
                    <option value="">Choose a student</option>

                    {studentEnrolmentOptions.students.map(student => (
                        <option key={student.id} value={student.id}>
                            {student.full_name}
                        </option>
                    ))}
                </select>

                <label>Select Grade</label>

                <select
                    value={studentEnrolmentForm.gradeId}
                    onChange={event =>
                        setStudentEnrolmentForm(previous => ({
                            ...previous,
                            gradeId: event.target.value
                        }))
                    }
                    required
                >
                    <option value="">Choose a grade</option>

                    {studentEnrolmentOptions.grades.map(grade => (
                        <option key={grade.id} value={grade.id}>
                            {grade.grade_name}
                        </option>
                    ))}
                </select>

                <button
                    type="submit"
                    disabled={
                        !studentEnrolmentForm.studentId ||
                        !studentEnrolmentForm.gradeId
                    }
                >
                    🎓 Assign Grade
                </button>

            </form>

            <hr />

            <h3>Current Student Enrolments</h3>

            {studentEnrolments.length === 0 ? (
                <p>No approved students found.</p>
            ) : (
                studentEnrolments.map(student => (
                    <div
                        className="dashboard-card"
                        key={student.id}
                    >
                        <h4>{student.full_name}</h4>

                        <p>{student.email}</p>

                        <p>
                            <strong>Current Grade:</strong>{" "}
                            {student.grade_name || "Not enrolled"}
                        </p>
                    </div>
                ))
            )}
        </>
    )}

</section>
{/* ADMIN: OFFICIAL LEARNING LIBRARY */}

<section
    className="assignment-management"
    id="learning-library"
>

    <h2>📚 Official Learning Library</h2>

    <p>
        Upload official Madrasah Teacher books and
        learning documents for students and teachers.
    </p>

    {documentUploadMessage && (
        <p role="status">
            ✅ {documentUploadMessage}
        </p>
    )}

    {documentUploadError && (
        <p role="alert">
            ❌ {documentUploadError}
        </p>
    )}

    <form
        onSubmit={handleDocumentUpload}
        encType="multipart/form-data"
    >

        <label>Document Title</label>

        <input
            type="text"
            name="title"
            placeholder="e.g. Grade 6 Aqaaid Book"
            maxLength="200"
            required
        />

        <label>Description</label>

        <textarea
            name="description"
            placeholder="Describe this learning document..."
            rows="4"
        />

        <label>Select Class / Course</label>

        <select
            name="grade_course_id"
            required
            defaultValue=""
        >
            <option value="" disabled>
                Choose a class
            </option>

            {assignmentOptions.gradeCourses.map(course => (
                <option key={course.id} value={course.id}>
                    {course.grade_name} - {course.course_name}
                </option>
            ))}
        </select>

        <label>Select PDF Document</label>

        <input
            type="file"
            name="document"
            accept=".pdf,application/pdf"
            required
        />

        <p>PDF files only. Maximum file size: 25 MB.</p>

        <button
            type="submit"
            disabled={documentUploadLoading}
        >
            {documentUploadLoading
                ? "Uploading..."
                : "📤 Upload Official Document"}
        </button>

    </form>
{/* UPLOADED OFFICIAL DOCUMENTS */}

<div className="uploaded-documents">

    <h3>📚 Uploaded Learning Documents</h3>

    {learningDocumentsLoading && (
        <p>Loading documents...</p>
    )}

    {learningDocumentsError && (
        <p className="error-message">
            {learningDocumentsError}
        </p>
    )}

    {!learningDocumentsLoading &&
        !learningDocumentsError &&
        learningDocuments.length === 0 && (
            <p>No official documents uploaded yet.</p>
        )}

    {learningDocuments.map(document => (
        <div className="dashboard-card" key={document.id}>

            <h4>📄 {document.title}</h4>

            <p>
                {document.description || "No description provided."}
            </p>

            <p>
                <strong>Class:</strong> {document.grade_name}
            </p>

            <p>
                <strong>Course:</strong> {document.course_name}
            </p>

            <p>
                <strong>Uploaded:</strong>{" "}
                {new Date(document.created_at).toLocaleDateString()}
            </p>
<button
    type="button"
    className="delete-button"
    onClick={() =>
        deleteLearningDocument(document.id, document.title)
    }
>
    🗑️ Delete Document
</button>
        </div>
    ))}

</div>
</section>

        </div>
        </div>
        );
    }

    // ========================================
    // TEACHER DASHBOARD
    // ========================================

    if (user && token && user.role === "teacher") {
        return (
            <main className="dashboard">
<header className="dashboard-header">
    <h1>🌙⭐ Madrasah Learning</h1>

    <div className="header-actions">
        <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
        >
            {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>

        <button onClick={logout}>Log Out</button>
    </div>
</header>

                <section className="dashboard-welcome">
                    <h2>
                        Welcome, {user.full_name || user.fullName}!
                    </h2>

                    <p>Welcome to your Teacher Dashboard.</p>
                </section>
                {/* ========================================
    TEACHER PROFILE
======================================== */}

<section className="teacher-profile-section">

    <div className="teacher-profile-card">

        <div className="profile-avatar">

            {teacherAvatarUrl ? (
                <img
                    src={teacherAvatarUrl}
                    alt="Teacher profile"
                />
            ) : selectedTeacherAvatarKey ? (
                <img
                    src={
                        illustratedTeacherAvatars.find(
                            avatar => avatar.id === selectedTeacherAvatarKey
                        )?.image
                    }
                    alt="Teacher avatar"
                />
            ) : (
                <span>
                    {(user.full_name || user.fullName || "T")
                        .charAt(0)
                        .toUpperCase()}
                </span>
            )}

        </div>

        <div className="profile-information">

            <span className="profile-label">
                TEACHER PROFILE
            </span>

            <h2>
                {user.full_name || user.fullName}
            </h2>

            <p>{user.email}</p>

        </div>

        <button
            type="button"
            className="edit-profile-button"
            onClick={() => {
                setTeacherProfileName(
                    user.full_name || user.fullName || ""
                );
                setShowTeacherProfile(!showTeacherProfile);
            }}
        >
            ✏️ Edit Profile
        </button>

    </div>

    {showTeacherProfile && (
        <div className="profile-edit-form">

            <h3>Edit Teacher Profile</h3>

            <label>Display Name</label>

            <input
                type="text"
                value={teacherProfileName}
                onChange={(e) =>
                    setTeacherProfileName(e.target.value)
                }
                maxLength={100}
            />

            <button
                type="button"
                onClick={updateTeacherProfile}
            >
                Save Name
            </button>

            <hr />

            <h3>Profile Picture</h3>

            <label className="avatar-upload-button">
                📷 Choose Picture

                <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) =>
                        setTeacherAvatarFile(e.target.files[0] || null)
                    }
                    hidden
                />
            </label>

            {teacherAvatarFile && (
                <p>{teacherAvatarFile.name}</p>
            )}

            <button
                type="button"
                onClick={uploadTeacherAvatar}
                disabled={!teacherAvatarFile}
            >
                Upload Picture
            </button>

            <hr />

            <h3>Choose an Illustrated Avatar</h3>

            <div className="avatar-gallery">

                {illustratedTeacherAvatars.map((avatar) => (
                    <button
                        type="button"
                        key={avatar.id}
                        className={
                            selectedTeacherAvatarKey === avatar.id
                                ? "avatar-option selected"
                                : "avatar-option"
                        }
                        onClick={() => selectTeacherAvatar(avatar.id)}
                    >
                        <img
                            src={avatar.image}
                            alt={avatar.id}
                        />
                    </button>
                ))}

            </div>

            <button
                type="button"
                className="secondary-button"
                onClick={() => setShowTeacherProfile(false)}
            >
                Close
            </button>

        </div>
    )}

    {profileMessage && (
        <p className="notice">{profileMessage}</p>
    )}

</section>

                <section className="dashboard-grid">

                    {/* ASSIGNED CLASSES */}

                    <div className="dashboard-card">
                        <h3>🏫 My Assigned Classes</h3>

                        {teacherClassesLoading ? (
                            <p>Loading your classes...</p>
                        ) : teacherClassesError ? (
                            <p role="alert">{teacherClassesError}</p>
                        ) : teacherClasses.length > 0 ? (
                            <ul>
                                {teacherClasses.map(classItem => (
                                    <li key={classItem.assignment_id}>
                                        <strong>{classItem.grade_name}</strong>
                                        <p>{classItem.course_name}</p>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p>
                                You have not been assigned any classes yet.
                            </p>
                        )}
                    </div>

                    {/* MY STUDENTS */}

                    <div className="dashboard-card">
                        <h3>👩‍🎓 My Students</h3>

                        {teacherStudentsLoading ? (
                            <p>Loading your students...</p>
                        ) : teacherStudentsError ? (
                            <p role="alert">{teacherStudentsError}</p>
                        ) : teacherStudents.length > 0 ? (

                            Object.values(
                                teacherStudents.reduce((groups, student) => {
                                    const key = student.grade_course_id;

                                    if (!groups[key]) {
                                        groups[key] = {
                                            grade_name: student.grade_name,
                                            course_name: student.course_name,
                                            students: []
                                        };
                                    }

                                    groups[key].students.push(student);
                                    return groups;
                                }, {})
                            ).map(classGroup => (
                                <div
                                    key={`${classGroup.grade_name}-${classGroup.course_name}`}
                                >
                                    <h4>
                                        {classGroup.grade_name} | {
                                            classGroup.course_name
                                        }
                                    </h4>

                                    <ul>
                                        {classGroup.students.map(student => (
                                            <li key={student.student_id}>
                                                {student.student_name}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))

                        ) : (
                            <p>
                                No students are enrolled in your assigned classes yet.
                            </p>
                        )}
                    </div>
{/* OFFICIAL LEARNING LIBRARY */}

<section className="dashboard-card">

    <h2>📚 Official Learning Library</h2>

    <p>
        Access official Madrasah Teacher books and learning documents
        for your assigned classes.
    </p>

    {libraryLoading && (
        <p>Loading learning library...</p>
    )}

    {libraryError && (
        <p className="error-message">{libraryError}</p>
    )}

    {!libraryLoading &&
        !libraryError &&
        libraryDocuments.length === 0 && (
            <p>No learning documents are available for your assigned classes yet.</p>
        )}

    <div className="library-grid">

        {libraryDocuments.map(document => (

            <div className="dashboard-card" key={document.id}>

                <h3>📖 {document.title}</h3>

                <p>
                    {document.description || "No description provided."}
                </p>

                <p>
                    <strong>Grade:</strong> {document.grade_name}
                </p>

                <p>
                    <strong>Course:</strong> {document.course_name}
                </p>

                <button
                    type="button"
                    onClick={() => openLearningDocument(document.id)}
                    disabled={openingDocumentId === document.id}
                >
                    {openingDocumentId === document.id
                        ? "Opening..."
                        : "📖 Read Document"}
                </button>

            </div>

        ))}

    </div>


</section>
                    {/* ASSIGNMENTS */}

                    <div className="dashboard-card">
                        <h3>📝 Assignments</h3>

                        <p>Create and manage assignments.</p>

                       <button
    type="button"
    onClick={() => {
        setShowAssignmentForm(previous => !previous);
        setAssignmentMessage("");
    }}
>
    {showAssignmentForm
        ? "Close Assignment Form"
        : "➕ Create Assignment"}
</button>
                    </div>

                                        {/* SAVED ASSIGNMENTS */}

                    <div className="dashboard-card">
                        <h3>📚 My Saved Assignments</h3>

                        <button
                            type="button"
                            onClick={loadTeacherAssignments}
                        >
                            🔄 Refresh Assignments
                        </button>

                        {teacherAssignmentsLoading ? (
                            <p>Loading assignments...</p>
                        ) : teacherAssignmentsError ? (
                            <p role="alert">{teacherAssignmentsError}</p>
                        ) : teacherAssignments.length > 0 ? (

                            teacherAssignments.map(assignment => (
                                <div key={assignment.id}>
                                    <hr />

                                    <h4>{assignment.title}</h4>

                                    <p>
                                        <strong>Class:</strong>{" "}
                                        {assignment.grade_name}
                                    </p>

                                    <p>
                                        <strong>Course:</strong>{" "}
                                        {assignment.course_name}
                                    </p>

                                    <p>
                                        <strong>Due date:</strong>{" "}
                                        {assignment.due_date
                                            ? new Date(
                                                assignment.due_date
                                            ).toLocaleString()
                                            : "No due date"}
                                    </p>

                                    <p>
                                        <strong>Status:</strong>{" "}
                                        {assignment.is_published
                                            ? "🟢 Published"
                                            : "📝 Draft"}
                                    </p>

                                    <p>
                                        <strong>Questions:</strong>{" "}
                                        {assignment.questions?.length || 0}
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            deleteTeacherAssignment(
                                                assignment.id,
                                                assignment.title
                                            )
                                        }
                                        className="delete-assignment-button"
                                    >
                                        🗑️ Delete Assignment
                                    </button>
                                </div>
                            ))

                        ) : (
                            <p>
                                You haven't created any assignments yet.
                            </p>
                        )}
                    </div>


                

               {/* STUDENT SUBMISSIONS */}
{/* ========================================
    STUDENT SUBMISSIONS
======================================== */}

<div className="dashboard-card">

    <h3>📥 Student Submissions</h3>

    <p>Review assignments submitted by your students.</p>

    <button
        type="button"
        onClick={loadTeacherSubmissions}
        disabled={teacherSubmissionsLoading}
    >
        🔄 Refresh Submissions
    </button>

    {teacherSubmissionsLoading ? (
        <p>Loading student submissions...</p>
    ) : teacherSubmissionsError ? (
        <p>{teacherSubmissionsError}</p>
    ) : teacherSubmissions.length === 0 ? (
        <p>No student submissions yet.</p>
    ) : (
        <p>
            You have {teacherSubmissions.length} submission(s)
            awaiting review or already graded.
        </p>
    )}

</div>


{/* ========================================
    MARKING & RESULTS
======================================== */}

<div className="dashboard-card">

    <h3>📊 Marking & Results</h3>

    <p>
        Grade student work, provide feedback and release results.
    </p>

    {teacherSubmissionsLoading ? (
        <p>Loading submissions...</p>
    ) : teacherSubmissionsError ? (
        <p>{teacherSubmissionsError}</p>
    ) : teacherSubmissions.length === 0 ? (
        <p>No submissions available for marking yet.</p>
    ) : (

        teacherSubmissions.map(submission => (

            <div
                className="dashboard-card"
                key={submission.id}
            >

                <h4>{submission.assignment_title}</h4>

                <p>
                    <strong>Student:</strong>{" "}
                    {submission.student_name}
                </p>

                <p>
                    <strong>Class:</strong>{" "}
                    {submission.grade_name}
                </p>

                <p>
                    <strong>Course:</strong>{" "}
                    {submission.course_name}
                </p>

                <p>
                    <strong>Submitted:</strong>{" "}
                    {submission.submitted_at
                        ? new Date(
                            submission.submitted_at
                        ).toLocaleString()
                        : "Date unavailable"}
                </p>

                <p>
                    <strong>Status:</strong>{" "}
                    {submission.status === "graded"
                        ? "✅ Graded"
                        : "📝 Awaiting marking"}
                </p>

                <hr />

                <h4>📝 Student Answers</h4>

                {submission.answers.map(answer => (

                    <div key={answer.answer_id}>

                        <p>
                            <strong>
                                {answer.question_text}
                            </strong>
                        </p>

                        <p>
                            {answer.answer_text ||
                                "No answer provided."}
                        </p>

                        <p>
                            <strong>Marks available:</strong>{" "}
                            {answer.question_marks}
                        </p>

                        <div className="marking-fields">

                            <label>
                                <strong>Marks awarded</strong>
                            </label>

                            <input
                                type="number"
                                min="0"
                                max={answer.question_marks}
                                step="1"
                                value={
                                    markingInputs[answer.answer_id]?.marksAwarded
                                    ?? answer.marks_awarded
                                    ?? ""
                                }
                                disabled={
                                    submission.status === "graded"
                                }
                                onChange={event =>
                                    setMarkingInputs(previous => ({
                                        ...previous,
                                        [answer.answer_id]: {
                                            ...previous[answer.answer_id],
                                            marksAwarded: event.target.value
                                        }
                                    }))
                                }
                                placeholder={`Out of ${answer.question_marks}`}
                            />

                            <label>
                                <strong>Teacher feedback</strong>
                            </label>

                            <textarea
                                value={
                                    markingInputs[answer.answer_id]?.teacherFeedback
                                    ?? answer.teacher_feedback
                                    ?? ""
                                }
                                disabled={
                                    submission.status === "graded"
                                }
                                onChange={event =>
                                    setMarkingInputs(previous => ({
                                        ...previous,
                                        [answer.answer_id]: {
                                            ...previous[answer.answer_id],
                                            teacherFeedback: event.target.value
                                        }
                                    }))
                                }
                                placeholder="Write feedback for the student..."
                            />

                            {submission.status !== "graded" && (

                                <button
                                    type="button"
                                    onClick={() =>
                                        saveStudentMark(
                                            submission.id,
                                            answer.answer_id
                                        )
                                    }
                                >
                                    💾 Save Mark
                                </button>

                            )}

                            {answer.teacher_feedback && (
                                <p>
                                    <strong>Saved feedback:</strong>{" "}
                                    {answer.teacher_feedback}
                                </p>
                            )}

                        </div>

                        <hr />

                    </div>

                ))}

                <h4>📊 Submission Results</h4>

                <p>
                    <strong>Total marks:</strong>{" "}
                    {submission.answers.reduce(
                        (total, answer) =>
                            total +
                            (Number(answer.marks_awarded) || 0),
                        0
                    )}
                    {" / "}
                    {submission.answers.reduce(
                        (total, answer) =>
                            total +
                            Number(answer.question_marks || 0),
                        0
                    )}
                </p>

                {submission.status === "submitted" && (

                    <button
                        type="button"
                        onClick={() =>
                            releaseStudentResults(submission.id)
                        }
                    >
                        📢 Release Results
                    </button>

                )}

                {submission.status === "graded" && (
                    <p>✅ Results released to student.</p>
                )}

            </div>

        ))

    )}

</div>

                    {/* LEARNING LIBRARY */}

                    <div className="dashboard-card">
                        <h3>📖 Learning Library</h3>
                        <p>Access teaching and learning documents.</p>
                    </div>

                    {/* CREATE ASSIGNMENT FORM */}

                    {showAssignmentForm && (
                        <section className="dashboard-card">

                            <h2>📝 Create Assignment</h2>

                            <label>Select Class</label>

                            <select
                                value={teacherAssignmentForm.gradeCourseId}
                                onChange={event =>
                                    setTeacherAssignmentForm(previous => ({
                                        ...previous,
                                        gradeCourseId: event.target.value
                                    }))
                                }
                                required
                            >
                                <option value="">Choose a class</option>

                                {teacherClasses.map(classItem => (
                                    <option
                                        key={classItem.grade_course_id}
                                        value={classItem.grade_course_id}
                                    >
                                        {classItem.grade_name} | {
                                            classItem.course_name
                                        }
                                    </option>
                                ))}

                            </select>

                            <label>Assignment Title</label>

                            <input
                                type="text"
                                value={teacherAssignmentForm.title}
                                onChange={event =>
                                    setTeacherAssignmentForm(previous => ({
                                        ...previous,
                                        title: event.target.value
                                    }))
                                }
                                placeholder="Enter assignment title"
                            />

                            <label>Instructions</label>

                            <textarea
                                value={teacherAssignmentForm.instructions}
                                onChange={event =>
                                    setTeacherAssignmentForm(previous => ({
                                        ...previous,
                                        instructions: event.target.value
                                    }))
                                }
                                placeholder="Explain what students need to do"
                            />

                            <label>Due Date</label>

                            <input
                                type="datetime-local"
                                value={teacherAssignmentForm.dueDate}
                                onChange={event =>
                                    setTeacherAssignmentForm(previous => ({
                                        ...previous,
                                        dueDate: event.target.value
                                    }))
                                }
                            />

                            <hr />

                            <h3>❓ Assignment Questions</h3>

                            <label>Question</label>

                            <textarea
                                value={newQuestion.questionText}
                                onChange={event =>
                                    setNewQuestion(previous => ({
                                        ...previous,
                                        questionText: event.target.value
                                    }))
                                }
                                placeholder="Write your question here"
                            />

                            <label>Question Type</label>

                            <select
                                value={newQuestion.questionType}
                                onChange={event =>
                                    setNewQuestion(previous => ({
                                        ...previous,
                                        questionType: event.target.value,
                                        options: ["", ""],
                                        correctAnswer: ""
                                    }))
                                }
                            >
                                <option value="multiple_choice">
                                    Multiple Choice
                                </option>

                                <option value="short_answer">
                                    Short Answer
                                </option>

                                <option value="long_answer">
                                    Long Answer
                                </option>
                            </select>

                            <label>Marks</label>

                            <input
                                type="number"
                                min="1"
                                step="1"
                                value={newQuestion.marks}
                                onChange={event =>
                                    setNewQuestion(previous => ({
                                        ...previous,
                                        marks: event.target.value
                                    }))
                                }
                            />

                            {/* MULTIPLE CHOICE OPTIONS */}

                            {newQuestion.questionType === "multiple_choice" && (
                                <div>
                                    <h4>Answer Options</h4>

                                    {newQuestion.options.map((option, index) => (
                                        <div key={index}>

                                            <input
                                                type="text"
                                                value={option}
                                                placeholder={`Option ${index + 1}`}
                                                onChange={event => {
                                                    const updatedOptions = [
                                                        ...newQuestion.options
                                                    ];

                                                    updatedOptions[index] =
                                                        event.target.value;

                                                    setNewQuestion(previous => ({
                                                        ...previous,
                                                        options: updatedOptions,
                                                        correctAnswer:
                                                            previous.correctAnswer === option
                                                                ? ""
                                                                : previous.correctAnswer
                                                    }));
                                                }}
                                            />

                                            <label>
                                                <input
                                                    type="radio"
                                                    name="correctAnswer"
                                                    value={option}
                                                    checked={
                                                        option !== "" &&
                                                        newQuestion.correctAnswer === option
                                                    }
                                                    onChange={() =>
                                                        setNewQuestion(previous => ({
                                                            ...previous,
                                                            correctAnswer: option
                                                        }))
                                                    }
                                                />

                                                Correct answer
                                            </label>

                                        </div>
                                    ))}

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setNewQuestion(previous => ({
                                                ...previous,
                                                options: [
                                                    ...previous.options,
                                                    ""
                                                ]
                                            }))
                                        }
                                    >
                                        ➕ Add Option
                                    </button>

                                </div>
                            )}

                            {/* ADD QUESTION */}

                            <button
                                type="button"
                                onClick={addQuestion}
                            >
                                ➕ Add Question
                            </button>

                            {assignmentMessage && (
                                <p role="status" aria-live="polite">
                                    {assignmentMessage}
                                </p>
                            )}

                            {/* QUESTIONS ADDED */}

                            <h4>
                                Questions Added: {
                                    teacherAssignmentForm.questions.length
                                }
                            </h4>

                            {teacherAssignmentForm.questions.map(
                                (question, index) => (
                                    <div key={index}>

                                        <strong>
                                            {index + 1}. {question.questionText}
                                        </strong>

                                        <p>
                                            {question.questionType.replace("_", " ")}
                                            {" | "}
                                            {question.marks} marks
                                        </p>

                                        <button
                                            type="button"
                                            onClick={() => removeQuestion(index)}
                                        >
                                            Remove Question
                                        </button>

                                    </div>
                                )
                            )}

                            <hr />

                            {/* SAVE AND PUBLISH */}

                            <button
                                type="button"
                                onClick={() => saveTeacherAssignment(false)}
                            >
                                💾 Save Draft
                            </button>

                            <button
                                type="button"
                                onClick={() => saveTeacherAssignment(true)}
                            >
                                🚀 Publish Assignment
                            </button>

                        </section>
                    )}

                </section>

            </main>
        );
    }
// ========================================
// STUDENT: VIEW ASSIGNMENT
// ========================================

if (user && user.role === "student" && selectedStudentAssignment) {
    const assignment = selectedStudentAssignment;

    return (
        <main className="dashboard-container">
            <header className="dashboard-header">
                <div>
                    <h1>📖 {assignment.title}</h1>
                    <p>{assignment.course_name} | {assignment.grade_name}</p>
                </div>

                <button
                    type="button"
                    onClick={() => setSelectedStudentAssignment(null)}
                >
                    ← Back to Dashboard
                </button>
            </header>

            <section className="dashboard-card">
                <h2>Assignment Instructions</h2>
                <p>{assignment.instructions || "No additional instructions."}</p>

                <p>
                    <strong>Due date:</strong>{" "}
                    {assignment.due_date
                        ? new Date(assignment.due_date).toLocaleDateString()
                        : "No due date"}
                </p>
            </section>
<section className="dashboard-card">
    <h2>Questions</h2>

    {assignment.questions.map((question, index) => (
        <div className="dashboard-card" key={question.id}>

            <h3>Question {index + 1}</h3>

            <p>{question.question_text}</p>

            <p>
                <strong>Marks:</strong> {question.marks}
            </p>

            {question.question_type === "multiple_choice" && (
                <div className="answer-options">

                    {Array.isArray(question.options) &&
                        question.options.map((option, optionIndex) => (
                            <label
                                key={optionIndex}
                                className="answer-option"
                            >
                                <input
                                    type="radio"
                                    name={`question-${question.id}`}
                                    value={option}
                                    checked={
                                        studentAnswers[question.id] === option
                                    }
                                    onChange={() => {
                                        setStudentAnswers(previous => ({
                                            ...previous,
                                            [question.id]: option
                                        }));
                                    }}
                                />

                                {option}
                            </label>
                        ))}

                </div>
            )}

            {question.question_type === "long_answer" && (
                <textarea
                    rows="7"
                    placeholder="Write your answer here..."
                    value={studentAnswers[question.id] || ""}
                    onChange={(event) => {
                        setStudentAnswers(previous => ({
                            ...previous,
                            [question.id]: event.target.value
                        }));
                    }}
                />
            )}

        </div>
    ))}

    {submissionError && (
        <p className="error-message">
            {submissionError}
        </p>
    )}

    {submissionSuccess ? (
        <div className="success-message">
            <h3>✅ Assignment Submitted!</h3>
            <p>{submissionSuccess}</p>
            <p>Your answers have been saved successfully.</p>
        </div>
    ) : (
        <button
            type="button"
            onClick={submitStudentAssignment}
            disabled={submissionLoading}
        >
            {submissionLoading
                ? "Submitting..."
                : "📤 Submit Assignment"}
        </button>
    )}
</section>
        </main>
    );
}
    // ========================================
    // STUDENT DASHBOARD
    // ========================================

    if (user && token && user.role === "student") {
        return (
            <main className="dashboard">
<header className="dashboard-header">
    <h1>🌙⭐ Madrasah Learning</h1>

    <div className="header-actions">
        <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
        >
            {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>

        <button onClick={logout}>Log Out</button>
    </div>
</header>

                <section className="dashboard-welcome">

                    <h2>
                        Welcome, {user.full_name || user.fullName}!
                    </h2>

                    <p>Your learning journey starts here.</p>

                </section>

                <section className="dashboard-grid">

                    <div className="dashboard-card">
                        <h3>🎓 My Grade</h3>

                        {gradeLoading ? (
                            <p>Loading your grade...</p>
                        ) : grade ? (
                            <p>{grade.grade_name}</p>
                        ) : (
                            <p>No grade assigned yet.</p>
                        )}
                    </div>

                    <div className="dashboard-card">
                        <h3>📚 My Courses</h3>

                        {coursesLoading ? (
                            <p>Loading your courses...</p>
                        ) : courses.length > 0 ? (
                            <ul>
                                {courses.map(course => (
                                    <li key={course.id}>
                                        <strong>{course.course_name}</strong>

                                        {course.description && (
                                            <p>{course.description}</p>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p>No courses found for your grade.</p>
                        )}
                    </div>
{/* ========================================
    STUDENT PROFILE
======================================== */}

<div className="student-profile-section">

    <button
    type="button"
    className="edit-profile-button"
    onClick={() => {
        setShowAvatarOptions(!showAvatarOptions);
        setAvatarMessage("");
    }}
>
    🎨 Change Avatar
</button>
    <section className="student-profile-card">
<div className="avatar-controls">

    <label className="avatar-upload-button">
        📷 Upload Picture

        <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={uploadStudentAvatar}
            hidden
        />
    </label>

    <button
        type="button"
        className="avatar-choose-button"
        onClick={() => setShowAvatarOptions(!showAvatarOptions)}
    >
        🎨 Choose Avatar
    </button>

</div>

{showAvatarOptions && (
    <div className="avatar-gallery">

        <h3>Choose Your Avatar ⭐</h3>
        <button
    type="button"
    className="avatar-reset-button"
    onClick={resetStudentAvatar}
>
    🔤 Use Default Initial
</button>

        <div className="avatar-gallery-grid">

            {illustratedAvatars.map((avatar) => (
                <button
                    type="button"
                    key={avatar.id}
                    className={
                        selectedAvatarKey === avatar.id
                            ? "avatar-option selected"
                            : "avatar-option"
                    }
                    onClick={() => chooseIllustratedAvatar(avatar.id)}
                >
                    <img
                        src={avatar.image}
                        alt={avatar.id}
                    />
                </button>
            ))}

        </div>
    </div>
)}

{avatarMessage && (
    <p className="avatar-message">{avatarMessage}</p>
)}
       <div className="profile-avatar">

    {avatarUrl ? (
        <img
            src={avatarUrl}
            alt="Student profile"
        />
    ) : selectedAvatarKey ? (
        <img
            src={
                illustratedAvatars.find(
                    avatar => avatar.id === selectedAvatarKey
                )?.image
            }
            alt="Selected illustrated avatar"
        />
    ) : (
        user.full_name?.charAt(0).toUpperCase() ||
        user.fullName?.charAt(0).toUpperCase() ||
        "S"
    )}

</div>

        <div className="profile-information">

            <span className="profile-label">MY PROFILE</span>

            <h2>
                {user.full_name || user.fullName}
            </h2>

            <p>🆔 Student ID: {user.id}</p>

            <p>
                🎓 {grade?.grade_name || "Grade not assigned"}
            </p>

            <p>
                📚 {courses.length} enrolled course(s)
            </p>

            <p>✉️ {user.email}</p>

        </div>

        <button
            type="button"
            className="edit-profile-button"
            onClick={() => {
                setEditProfileName(user.full_name || user.fullName || "");
                setProfileMessage("");
                setShowEditProfile(true);
            }}
        >
            ✏️ Edit Profile
        </button>

    </section>

    {showEditProfile && (
        <section className="dashboard-card profile-edit-form">

            <h2>Edit Your Profile</h2>

            <label htmlFor="profile-full-name">Full name</label>

            <input
                id="profile-full-name"
                type="text"
                value={editProfileName}
                onChange={(event) => setEditProfileName(event.target.value)}
                maxLength={100}
            />

            <div className="profile-edit-actions">

                <button
                    type="button"
                    onClick={updateStudentProfile}
                    disabled={!editProfileName.trim()}
                >
                    Save Changes
                </button>

                <button
                    type="button"
                    className="secondary-button"
                    onClick={() => setShowEditProfile(false)}
                >
                    Cancel
                </button>

            </div>

        </section>
    )}

    {profileMessage && (
        <p role="status" className="notice">
            {profileMessage}
        </p>
    )}

</div>

                    {/* OFFICIAL LEARNING LIBRARY */}


<section className="dashboard-card">

    <h2>📚 Official Learning Library</h2>

    <p>
        Browse your official Madrasah Teacher books and learning documents.
    </p>

    {libraryLoading && (
        <p>Loading your learning library...</p>
    )}

    {libraryError && (
        <p className="error-message">{libraryError}</p>
    )}

    {!libraryLoading &&
        !libraryError &&
        libraryDocuments.length === 0 && (
            <p>No learning documents are available for your grade yet.</p>
        )}

    <div className="library-grid">

        {libraryDocuments.map(document => (

            <div className="dashboard-card" key={document.id}>

                <h3>📖 {document.title}</h3>

                <p>
                    {document.description || "No description provided."}
                </p>

                <p>
                    <strong>Grade:</strong> {document.grade_name}
                </p>

                <p>
                    <strong>Course:</strong> {document.course_name}
                </p>

                <button
                    type="button"
                    onClick={() => openLearningDocument(document.id)}
                    disabled={openingDocumentId === document.id}
                >
                    {openingDocumentId === document.id
                        ? "Opening..."
                        : "📖 Read Document"}
                </button>

            </div>

        ))}

    </div>

</section>
                    <div className="dashboard-card">
    <h3>📝 My Assignments</h3>

    {studentAssignmentsLoading ? (
        <p>Loading your assignments...</p>
    ) : studentAssignmentsError ? (
        <p role="alert">
            ❌ {studentAssignmentsError}
        </p>
    ) : studentAssignments.length === 0 ? (
        <p>
            🎉 You don't have any published assignments yet.
        </p>
    ) : (
        <div className="assignment-list">

            {studentAssignments.map(assignment => (
                <div
                    className="dashboard-card"
                    key={assignment.id}
                >
                    <h4>{assignment.title}</h4>

                    <p>
                        <strong>Course:</strong>{" "}
                        {assignment.course_name}
                    </p>

                    <p>
                        <strong>Class:</strong>{" "}
                        {assignment.grade_name}
                    </p>

                    <p>
                        <strong>Due date:</strong>{" "}
                        {assignment.due_date
                            ? new Date(
                                assignment.due_date
                            ).toLocaleDateString()
                            : "No due date"}
                    </p>

                    <p>
                        <strong>Questions:</strong>{" "}
                        {assignment.questions.length}
                    </p>

                    <button
    type="button"
onClick={() => {
    setStudentAnswers({});
    setSelectedStudentAssignment(assignment);
}}
>
    📖 Open Assignment
</button>
                </div>
            ))}

        </div>
    )}
</div>

                   {/* ========================================
    STUDENT: MY RESULTS
======================================== */}

<div className="dashboard-card student-results-section">

    <div className="results-heading">
        <h3>🏆 My Results</h3>
        <p>View your released marks and teacher feedback.</p>
    </div>

    <button
        type="button"
        className="refresh-results-button"
        onClick={loadStudentResults}
        disabled={studentResultsLoading}
    >
        {studentResultsLoading
            ? "Refreshing..."
            : "🔄 Refresh Results"}
    </button>

    {studentResultsLoading && (
        <p>Loading your results...</p>
    )}

    {studentResultsError && (
        <p role="alert" className="error-message">
            ❌ {studentResultsError}
        </p>
    )}

    {!studentResultsLoading &&
        !studentResultsError &&
        studentResults.length === 0 && (
            <p>
                📖 No results have been released yet.
                Check back later!
            </p>
        )}

    {!studentResultsLoading &&
        studentResults.map(result => {

            const percentage = result.maximum_marks > 0
                ? Math.round(
                    (Number(result.total_marks) /
                    Number(result.maximum_marks)) * 100
                  )
                : 0;

            return (
                <div
                    className="student-result-card"
                    key={result.submission_id}
                >

                    <div className="result-card-header">

                        <div>
                            <span className="result-label">
                                RELEASED RESULT
                            </span>

                            <h3>📋 {result.assignment_title}</h3>
                        </div>

                        <div className="result-score-badge">
                            <strong>
                                {result.total_marks} / {result.maximum_marks}
                            </strong>

                            <span>{percentage}%</span>
                        </div>

                    </div>

                    <p className="result-release-date">
                        📅 <strong>Released:</strong>{" "}
                        {new Date(
                            result.results_released_at
                        ).toLocaleDateString()}
                    </p>

                    <div className="result-progress-track">
                        <div
                            className="result-progress-fill"
                            style={{
                                width: `${percentage}%`
                            }}
                        />
                    </div>

                    <h4 className="question-results-heading">
                        📝 Question Results
                    </h4>

                    {result.answers.map((answer, index) => (

                        <div
                            className="result-question-card"
                            key={index}
                        >

                            <h4>Question {index + 1}</h4>

                            <p className="result-question-text">
                                {answer.question_text}
                            </p>

                            <div className="result-marks">
                                ⭐ Marks: {answer.marks_awarded} / {answer.maximum_marks}
                            </div>

                            <div className="teacher-feedback-box">

                                <strong>👩‍🏫 Teacher Feedback</strong>

                                <p>
                                    {answer.teacher_feedback ||
                                        "No feedback provided."}
                                </p>

                            </div>

                        </div>

                    ))}

                </div>
            );
        })}

</div>

                </section>

            </main>
        );
    }

        // ========================================
    // STUDENT: VIEW ASSIGNMENT
    // ========================================
console.log("VIEWER CHECK:", {
    userRole: user?.role,
    selectedTitle: selectedStudentAssignment?.title,
    hasSelection: Boolean(selectedStudentAssignment)
});
    if (user && user.role === "student" && selectedStudentAssignment) {
        console.log("VIEWER CONDITION:", {
    role: user?.role,
    selected: selectedStudentAssignment?.title
});
        console.log("Selected assignment:", selectedStudentAssignment);
        const assignment = selectedStudentAssignment;

        return (
            <main className="dashboard-container">

                <header className="dashboard-header">
                    <div>
                        <h1>📖 {assignment.title}</h1>
                        <p>{assignment.course_name} | {assignment.grade_name}</p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setSelectedStudentAssignment(null)}
                    >
                        ← Back to Dashboard
                    </button>
                </header>

                <section className="dashboard-card">

                    <h2>Assignment Instructions</h2>

                    <p>
                        {assignment.instructions || "No additional instructions."}
                    </p>

                    <p>
                        <strong>Due date:</strong>{" "}
                        {assignment.due_date
                            ? new Date(assignment.due_date).toLocaleDateString()
                            : "No due date"}
                    </p>

                    <p>
                        <strong>Total questions:</strong>{" "}
                        {assignment.questions.length}
                    </p>

                </section>

                <section className="dashboard-grid">

    {assignment.questions.map((question, index) => (

        <div
            className="dashboard-card"
            key={question.id}
        >

            <h3>Question {index + 1}</h3>

            <p>{question.question_text}</p>

            <p>
                <strong>Marks:</strong> {question.marks}
            </p>

            {/* MULTIPLE CHOICE */}

            {question.question_type === "multiple_choice" && (
                <div className="answer-options">

                    {Array.isArray(question.options) &&
                        question.options.map((option, optionIndex) => (

                            <label
                                key={optionIndex}
                                className="answer-option"
                            >
<span>RADIO TEST</span>

                                <input
                                    type="radio"
                                    name={`question-${question.id}`}
                                    value={option}
                                    checked={
                                        studentAnswers[question.id] === option
                                    }
                                    onChange={() => {
                                        setStudentAnswers(previous => ({
                                            ...previous,
                                            [question.id]: option
                                        }));
                                    }}
                                />

                                {option}

                            </label>

                        ))}

                </div>
            )}

            {/* LONG ANSWER */}

            {question.question_type === "long_answer" && (

                <textarea
                    rows="7"
                    placeholder="Write your answer here..."
                    value={studentAnswers[question.id] || ""}
                    onChange={(event) => {
                        setStudentAnswers(previous => ({
                            ...previous,
                            [question.id]: event.target.value
                        }));
                    }}
                />

            )}

        </div>

    ))}

</section>

            </main>
        );
    }
    // ========================================
    // LOGIN AND REGISTRATION
    // ========================================


    return (
        <main className="register-container">

            <section className="register-card">

                <h1>🌙⭐ Madrasah</h1>

                <div className="role-selection">

                    <button
                        type="button"
                        className={
                            selectedRole === "student" ? "active-role" : ""
                        }
                        onClick={() => setSelectedRole("student")}
                    >
                        🎓 Student
                    </button>

                    <button
                        type="button"
                        className={
                            selectedRole === "teacher" ? "active-role" : ""
                        }
                        onClick={() => setSelectedRole("teacher")}
                    >
                        👩‍🏫 Teacher
                    </button>

                    {mode === "login" && (
                        <button
                            type="button"
                            className={
                                selectedRole === "admin" ? "active-role" : ""
                            }
                            onClick={() => setSelectedRole("admin")}
                        >
                            🔐 Admin
                        </button>
                    )}

                </div>

                <p>
                    {mode === "login"
                        ? selectedRole === "admin"
                            ? "Administrator sign in."
                            : "Welcome back! Sign in to continue."
                        : selectedRole === "teacher"
                            ? "Apply for a teacher account."
                            : "Create your student account."
                    }
                </p>

                <form onSubmit={handleSubmit}>

                    {mode === "register" && (
                        <>
                            <label>Full Name</label>

                            <input
                                type="text"
                                name="fullName"
                                placeholder="Enter your full name"
                                value={formData.fullName}
                                onChange={handleChange}
                                required
                            />
                        </>
                    )}

                    <label>Email Address</label>

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleChange}
                        minLength={8}
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading
                            ? "Please wait..."
                            : mode === "login"
                                ? "Log In"
                                : "Create Account"
                        }
                    </button>

                </form>

                {message && (
                    <p role="status" aria-live="polite">
                        {message}
                    </p>
                )}

                <p>
                    {mode === "login"
                        ? "Don't have an account?"
                        : "Already have an account?"
                    }

                    {" "}

                    <button
                        type="button"
                        onClick={() => {
                            setMode(
                                mode === "login" ? "register" : "login"
                            );

                            setMessage("");

                            setSelectedRole(
                                selectedRole === "admin"
                                    ? "student"
                                    : selectedRole
                            );

                            setFormData({
                                fullName: "",
                                email: "",
                                password: ""
                            });
                        }}
                    >
                        {mode === "login" ? "Register" : "Log In"}
                    </button>

                </p>

            </section>

        </main>
    );
}

export default App;