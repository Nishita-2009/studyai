
// StudyAI - Day 2 Assignment
// Utility Functions

// Validate the tasks array
const validateTasks = (tasks) => {
    if (!Array.isArray(tasks)) {
        throw new TypeError("Tasks must be an array");
    }

    if (tasks.some(task => !task || typeof task !== "object")) {
        throw new TypeError("Invalid task object");
    }
};

// 1. Filter tasks using a higher-order function
const filterTasks = (tasks, criteria) => {
    validateTasks(tasks);

    if (typeof criteria !== "function") {
        throw new TypeError("Criteria must be a function");
    }

    return tasks.filter(criteria);
};

// 2. Sort tasks by a given key
const sortTasks = (tasks, key = "title", order = "asc") => {
    validateTasks(tasks);

    if (!["asc", "desc"].includes(order)) {
        throw new Error("Order must be asc or desc");
    }

    if (tasks.some(task => !(key in task))) {
        throw new Error("Invalid sorting key");
    }

    const priorityRank = {
        low: 1,
        medium: 2,
        high: 3
    };

    return [...tasks].sort((a, b) => {
        let comparison;

        if (key === "priority") {
            comparison =
                priorityRank[a.priority] -
                priorityRank[b.priority];
        } else if (
            typeof a[key] === "number" &&
            typeof b[key] === "number"
        ) {
            comparison = a[key] - b[key];
        } else {
            comparison = String(a[key])
                .localeCompare(String(b[key]));
        }

        return order === "asc"
            ? comparison
            : -comparison;
    });
};

// 3. Generate sequential task IDs using a closure
const createTaskIdGenerator = () => {
    let counter = 0;

    return () => {
        counter++;
        return `task-${String(counter).padStart(3, "0")}`;
    };
};

// 4. Calculate task statistics
const taskStats = (tasks) => {
    validateTasks(tasks);

    const byStatus = {};
    const byPriority = {};

    tasks.forEach(task => {
        byStatus[task.status] =
            (byStatus[task.status] || 0) + 1;

        byPriority[task.priority] =
            (byPriority[task.priority] || 0) + 1;
    });

    return { byStatus, byPriority };
};

// 5. Format a task for console display
const formatTaskForDisplay = (task) => {
    if (!task || typeof task !== "object") {
        throw new TypeError("Invalid task");
    }

    return `[${task.id}] ${task.title} | Subject: ${task.subject} | Status: ${task.status} | Priority: ${task.priority} | Due: ${task.dueDate}`;
};

// Bonus Challenge: Task logger using closures
const createTaskLogger = () => {
    const history = [];

    return {
        log: (operation, task) => {
            if (!["added", "deleted", "updated"].includes(operation)) {
                throw new Error("Invalid operation");
            }

            if (!task || typeof task !== "object") {
                throw new TypeError("Invalid task");
            }

            history.push({
                operation,
                task: { ...task },
                timestamp: new Date().toISOString()
            });
        },

        getHistory: () => history.map(entry => ({
            ...entry,
            task: { ...entry.task }
        }))
    };
};

// Export all utility functions
module.exports = {
    filterTasks,
    sortTasks,
    createTaskIdGenerator,
    taskStats,
    formatTaskForDisplay,
    createTaskLogger
};
