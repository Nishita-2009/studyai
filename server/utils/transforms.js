
// StudyAI - Day 3
// Data transformation utilities

// Transform a single task
const transformTask = ({
    id,
    title,
    subject,
    status,
    priority,
    dueDate,
    createdAt
} = {}) => ({
    id,
    title,
    subject,
    status,
    priority,
    dueDate: dueDate || null,
    createdAt: createdAt || null,
    isCompleted: status === "completed"
});

// Transform multiple tasks
const transformTasks = (tasks = []) => {
    return tasks
        .filter(task => task?.id != null)
        .map(task => transformTask(task));
};

// Transform student information
const transformStudent = ({
    id,
    name,
    email,
    enrolledSubjects = []
} = {}) => ({
    id,
    name,
    email,
    enrolledSubjects: [...enrolledSubjects],
    totalSubjects: enrolledSubjects.length
});

// Create a standard API response
const createApiResponse = ({
    success = true,
    message = "Success",
    data = null
} = {}) => ({
    success,
    message,
    data,
    timestamp: new Date().toISOString()
});

// Export transformation functions
module.exports = {
    transformTask,
    transformTasks,
    transformStudent,
    createApiResponse
};
