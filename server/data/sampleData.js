
 // StudyAI - Day 1 Assignment
 // Student and Task Data Model

// Define the student object
const student = {
    id: 1,
    name: "Alice",
    email: "alice@example.com",
    enrolledSubjects: ["JavaScript", "React", "Node.js"],
    createdAt: new Date()
};

// Define the tasks array
const tasks = [
    {
        id: 1,
        title: "Learn JavaScript",
        subject: "JavaScript",
        status: "completed",
        priority: "high",
        dueDate: "2026-12-01"
    },
    {
        id: 2,
        title: "Practice React",
        subject: "React",
        status: "pending",
        priority: "medium",
        dueDate: "2026-12-05"
    },
    {
        id: 3,
        title: "Learn Node.js",
        subject: "Node.js",
        status: "in-progress",
        priority: "high",
        dueDate: "2026-12-06"
    },
    {
        id: 4,
        title: "Study JavaScript Objects",
        subject: "JavaScript",
        status: "completed",
        priority: "low",
        dueDate: "2026-12-02"
    },
    {
        id: 5,
        title: "Build React Components",
        subject: "React",
        status: "pending",
        priority: "medium",
        dueDate: "2026-12-08"
    }
];

// Filter tasks based on their status
function getTasksByStatus(tasks, status) {
    return tasks.filter(task => task.status === status);
}

// Generate a formatted student summary
function getStudentSummary(student, tasks) {
    let pending = 0;
    let completed = 0;
    let inProgress = 0;

    for (const task of tasks) {
        if (task.status === "pending") {
            pending++;
        } else if (task.status === "completed") {
            completed++;
        } else if (task.status === "in-progress") {
            inProgress++;
        }
    }

    return `Student: ${student.name} (${student.email})
Enrolled in: ${student.enrolledSubjects.join(", ")}
Total Tasks: ${tasks.length} | Pending: ${pending} | Completed: ${completed} | In-Progress: ${inProgress}`;
}

// Bonus Challenge: Find tasks due before today
function getOverdueTasks(tasks) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return tasks.filter(task => {
        const dueDate = new Date(task.dueDate + "T00:00:00");
        return dueDate < today;
    });
}

// Test the student summary
console.log(getStudentSummary(student, tasks));

// Test filtering by status
console.log("\nPending Tasks:");
console.log(getTasksByStatus(tasks, "pending"));

// Test the bonus function
console.log("\nOverdue Tasks:");
console.log(getOverdueTasks(tasks));
