import { useState, useEffect } from "react";
import "./App.css";

function App() {
    const [mode, setMode] = useState("login");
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
    // GENERAL FORM HANDLING
    // ========================================

    function handleChange(event) {
        setFormData(previous => ({
            ...previous,
            [event.target.name]: event.target.value
        }));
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
    // ADMINISTRATOR DASHBOARD
    // ========================================

    if (user && token && user.role === "admin") {
        return (
            <div className="dashboard">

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
                </header>

                <main className="dashboard-content">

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

                <section className="assignment-management">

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
                    <button onClick={logout}>Log Out</button>
                </header>

                <section className="dashboard-welcome">
                    <h2>
                        Welcome, {user.full_name || user.fullName}!
                    </h2>

                    <p>Welcome to your Teacher Dashboard.</p>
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

                    {/* SUBMISSIONS */}

                    <div className="dashboard-card">
                        <h3>📥 Submissions</h3>
                        <p>Review students' submitted work.</p>
                    </div>

                    {/* MARKING */}

                    <div className="dashboard-card">
                        <h3>📊 Marking & Results</h3>
                        <p>Grade work and provide feedback.</p>
                    </div>

                    {/* LEARNING LIBRARY */}

                    <div className="dashboard-card">
                        <h3>📖 Learning Library</h3>
                        <p>Access teaching and learning documents.</p>
                    </div>

                    {/* CREATE ASSIGNMENT FORM */}

                    {(
    <section
        className="dashboard-card"
        style={{
            border: "5px solid red",
            padding: "30px",
            margin: "30px",
            background: "yellow"
        }}
    >
        <h2>TEST: CAN YOU SEE THIS BOX?</h2>
    </section>
)}                                           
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
    // STUDENT DASHBOARD
    // ========================================

    if (user && token && user.role === "student") {
        return (
            <main className="dashboard">

                <header className="dashboard-header">
                    <h1>🌙⭐ Madrasah Learning</h1>
                    <button onClick={logout}>Log Out</button>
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

                    <div className="dashboard-card">
                        <h3>📄 Learning Documents</h3>
                        <p>Read your study materials.</p>
                    </div>

                    <div className="dashboard-card">
                        <h3>📝 Assignments</h3>
                        <p>View and complete your assignments.</p>
                    </div>

                    <div className="dashboard-card">
                        <h3>🏆 My Results</h3>
                        <p>View your released marks and feedback.</p>
                    </div>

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