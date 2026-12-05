
// StudyAI - Day 3 Assignment
// In-memory database

const { sortTasks } = require("../utils/taskUtils");

const createDatabase = ({
    students = [],
    tasks = [],
    subjects = []
} = {}) => {

    // Freeze the initial sample data
    const initialData = Object.freeze({
        students: Object.freeze(
            students.map(student => Object.freeze({
                ...student,
                enrolledSubjects: Object.freeze([
                    ...(student.enrolledSubjects || [])
                ])
            }))
        ),
        tasks: Object.freeze(
            tasks.map(task => Object.freeze({ ...task }))
        ),
        subjects: Object.freeze(
            subjects.map(subject =>
                typeof subject === "object"
                    ? Object.freeze({ ...subject })
                    : subject
            )
        )
    });

    // Private database state
    let taskList = [...initialData.tasks];
    let counter = 0;

    // Generate a unique task ID
    const generateId = () => {
        let id;

        do {
            counter++;
            id = `task-${String(counter).padStart(3, "0")}`;
        } while (taskList.some(task => task.id === id));

        return id;
    };

    // CREATE: Add a new task
    const addTask = ({
        title,
        subject,
        priority = "medium",
        status = "pending",
        dueDate = null
    } = {}) => {

        if (!title || !subject) {
            throw new Error("Title and subject are required");
        }

        const newTask = Object.freeze({
            id: generateId(),
            title,
            subject,
            priority,
            status,
            dueDate,
            createdAt: new Date().toISOString()
        });

        taskList = [...taskList, newTask];

        return newTask;
    };

    // READ: Find a task by ID
    const getTask = (id) => {
        return taskList.find(task => task.id === id) || null;
    };

    // UPDATE: Update without mutating original data
    const updateTask = (id, { id: ignoredId, ...updates } = {}) => {
        const existingTask = getTask(id);

        if (!existingTask) {
            return null;
        }

        const updatedTask = Object.freeze({
            ...existingTask,
            ...updates
        });

        taskList = taskList.map(task =>
            task.id === id ? updatedTask : task
        );

        return updatedTask;
    };

    // DELETE: Remove a task
    const deleteTask = (id) => {
        const existingTask = getTask(id);

        if (!existingTask) {
            return false;
        }

        taskList = taskList.filter(task => task.id !== id);

        return true;
    };

    // READ: Filter, sort and limit tasks
    const getAllTasks = ({
        status,
        priority,
        subject,
        sortBy,
        order = "asc",
        limit
    } = {}) => {

        let result = taskList
            .filter(task => !status || task.status === status)
            .filter(task => !priority || task.priority === priority)
            .filter(task => !subject || task.subject === subject);

        if (sortBy) {
            result = sortTasks(result, sortBy, order);
        }

        if (limit !== undefined) {
            if (!Number.isInteger(limit) || limit < 0) {
                throw new Error("Limit must be a positive integer or zero");
            }

            result = result.slice(0, limit);
        }

        return result;
    };

    // Retrieve students and subjects
    const getStudents = () => [...initialData.students];

    const getSubjects = () => [...initialData.subjects];

    // Bonus Challenge: Database statistics
    const getStats = () => {

        const stats = taskList.reduce((acc, task) => {

            acc.totalTasks++;

            acc.byStatus[task.status] =
                (acc.byStatus[task.status] || 0) + 1;

            acc.byPriority[task.priority] =
                (acc.byPriority[task.priority] || 0) + 1;

            acc.bySubject[task.subject] =
                (acc.bySubject[task.subject] || 0) + 1;

            return acc;

        }, {
            totalTasks: 0,
            byStatus: {},
            byPriority: {},
            bySubject: {}
        });

        const completed = stats.byStatus.completed || 0;

        const averageCompletionRate = stats.totalTasks
            ? (completed / stats.totalTasks) * 100
            : 0;

        const mostActiveSubject = Object.entries(stats.bySubject)
            .sort((a, b) => b[1] - a[1])[0]?.[0] || null;

        return {
            totalTasks: stats.totalTasks,
            byStatus: stats.byStatus,
            byPriority: stats.byPriority,
            averageCompletionRate:
                Number(averageCompletionRate.toFixed(2)),
            mostActiveSubject
        };
    };

    // Expose database functions
    return {
        addTask,
        getTask,
        updateTask,
        deleteTask,
        getAllTasks,
        getStudents,
        getSubjects,
        getStats
    };
};

module.exports = { createDatabase };
