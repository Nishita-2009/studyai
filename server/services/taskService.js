
// StudyAI - Day 4 Assignment
// Asynchronous Data Operations

const { createDatabase } = require("../data/database");

// Initial sample data
const sampleData = {
    students: [
        {
            id: "student-001",
            name: "Alice",
            email: "alice@example.com",
            enrolledSubjects: ["JavaScript", "React"]
        }
    ],

    subjects: ["JavaScript", "React"],

    tasks: [
        {
            id: "task-001",
            title: "Study JS",
            subject: "JavaScript",
            status: "pending",
            priority: "high",
            dueDate: "2026-12-10"
        },
        {
            id: "task-002",
            title: "Practice React",
            subject: "React",
            status: "completed",
            priority: "medium",
            dueDate: "2026-12-12"
        }
    ]
};

// Initialize the Day 3 database
const db = createDatabase(sampleData);

// Simulate a network delay of 200-500ms
const delay = async () => {
    const ms = Math.floor(Math.random() * 301) + 200;

    await new Promise(resolve => {
        setTimeout(resolve, ms);
    });
};

// Wrap database operations in a Promise
const asyncOperation = async (operation) => {
    await delay();
    return operation();
};

// Validate an ID
const validateId = (id) => {
    if (typeof id !== "string" || !id.trim()) {
        throw new Error("A valid ID is required");
    }
};

// 1. Retrieve a task by ID
const getTaskById = async (id) => {
    try {
        validateId(id);

        const task = await asyncOperation(
            () => db.getTask(id)
        );

        if (!task) {
            throw new Error("Task not found");
        }

        return task;

    } catch (error) {
        throw new Error(error.message);
    }
};

// 2. Validate and create a new task
const createTask = async (taskData) => {
    try {
        if (!taskData || typeof taskData !== "object") {
            throw new Error("Task data is required");
        }

        const {
            title,
            subject,
            priority = "medium",
            status = "pending",
            dueDate = null
        } = taskData;

        if (typeof title !== "string" || !title.trim()) {
            throw new Error("Task title is required");
        }

        if (typeof subject !== "string" || !subject.trim()) {
            throw new Error("Task subject is required");
        }

        if (!["high", "medium", "low"].includes(priority)) {
            throw new Error("Invalid task priority");
        }

        if (!["pending", "completed", "in-progress"]
            .includes(status)) {
            throw new Error("Invalid task status");
        }

        return await asyncOperation(() =>
            db.addTask({
                title,
                subject,
                priority,
                status,
                dueDate
            })
        );

    } catch (error) {
        throw new Error(error.message);
    }
};

// 3. Retrieve student information
const getStudentById = async (studentId) => {
    validateId(studentId);

    const student = await asyncOperation(() =>
        db.getStudents().find(
            student => student.id === studentId
        )
    );

    if (!student) {
        throw new Error("Student not found");
    }

    return student;
};

// 4. Retrieve all tasks asynchronously
const getAllTasks = async (filters = {}) => {
    return await asyncOperation(
        () => db.getAllTasks(filters)
    );
};

// 5. Retrieve task statistics
const getTaskStats = async () => {
    return await asyncOperation(
        () => db.getStats()
    );
};

// 6. Fetch dashboard data in parallel
const getDashboardData = async (studentId) => {
    try {
        validateId(studentId);

        const [student, tasks, stats] = await Promise.all([
            getStudentById(studentId),
            getAllTasks(),
            getTaskStats()
        ]);

        return {
            student,
            tasks,
            stats
        };

    } catch (error) {
        throw new Error(
            `Dashboard error: ${error.message}`
        );
    }
};

// Bonus Challenge: Fetch with timeout
const fetchWithTimeout = async (promise, ms = 1000) => {
    if (!Number.isFinite(ms) || ms <= 0) {
        throw new Error("Invalid timeout duration");
    }

    let timer;

    const timeout = new Promise((_, reject) => {
        timer = setTimeout(() => {
            reject(new Error("Operation timed out"));
        }, ms);
    });

    try {
        return await Promise.race([
            promise,
            timeout
        ]);
    } finally {
        clearTimeout(timer);
    }
};

// Export service functions
module.exports = {
    getTaskById,
    createTask,
    getStudentById,
    getAllTasks,
    getTaskStats,
    getDashboardData,
    fetchWithTimeout
};
