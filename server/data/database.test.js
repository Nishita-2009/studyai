
// StudyAI - Day 3 Testing

const assert = require("node:assert/strict");

const { createDatabase } = require("./database");

const {
    transformTask,
    transformTasks,
    transformStudent,
    createApiResponse
} = require("../utils/transforms");

// Initial sample data
const sampleData = {
    students: [
        {
            id: 1,
            name: "Alice",
            email: "alice@example.com",
            enrolledSubjects: ["JavaScript", "React"]
        }
    ],
    subjects: ["JavaScript", "React"],
    tasks: []
};

// Initialize database
const db = createDatabase(sampleData);

// Test 1: Add tasks
console.log("\n--- ADD TASKS ---");

const task1 = db.addTask({
    title: "Learn Arrays",
    subject: "JavaScript",
    priority: "high"
});

const task2 = db.addTask({
    title: "Learn Objects",
    subject: "JavaScript",
    priority: "medium"
});

const task3 = db.addTask({
    title: "Build Components",
    subject: "React",
    priority: "low"
});

console.log(db.getAllTasks());

assert.equal(task1.id, "task-001");
assert.equal(db.getAllTasks().length, 3);

// Test 2: Retrieve task
console.log("\n--- GET TASK ---");

console.log(db.getTask("task-001"));

assert.equal(
    db.getTask("task-001").title,
    "Learn Arrays"
);

// Test 3: Update task
console.log("\n--- UPDATE TASK ---");

const updated = db.updateTask("task-001", {
    status: "completed"
});

console.log(updated);

assert.equal(updated.status, "completed");

// Verify original data was not mutated
assert.equal(task1.status, "pending");
assert.equal(sampleData.tasks.length, 0);

// Test 4: Filter and sort
console.log("\n--- FILTER AND SORT ---");

const filtered = db.getAllTasks({
    status: "pending",
    sortBy: "priority",
    order: "desc"
});

console.log(filtered);

assert.equal(filtered.length, 2);
assert.equal(filtered[0].priority, "medium");

// Test 5: Limit results
console.log("\n--- LIMIT TASKS ---");

const limited = db.getAllTasks({ limit: 1 });

console.log(limited);
assert.equal(limited.length, 1);

// Test 6: Transform task
console.log("\n--- TRANSFORM TASK ---");

const transformed = transformTask(updated);

console.log(transformed);
assert.equal(transformed.isCompleted, true);

// Test 7: API response
console.log("\n--- API RESPONSE ---");

const response = createApiResponse({
    message: "Tasks retrieved successfully",
    data: transformTasks(db.getAllTasks())
});

console.log(response);

assert.equal(response.success, true);
assert.equal(response.data.length, 3);

// Test 8: Student and subject data
console.log("\n--- STUDENTS AND SUBJECTS ---");

console.log(transformStudent(db.getStudents()[0]));
console.log(db.getSubjects());

assert.equal(db.getStudents().length, 1);
assert.equal(db.getSubjects().length, 2);

// Test 9: Delete task
console.log("\n--- DELETE TASK ---");

assert.equal(db.deleteTask(task3.id), true);
assert.equal(db.getTask(task3.id), null);

console.log("Task deleted successfully");

// Test 10: Bonus statistics
console.log("\n--- DATABASE STATISTICS ---");

const stats = db.getStats();

console.log(stats);

assert.equal(stats.totalTasks, 2);
assert.equal(stats.averageCompletionRate, 50);
assert.equal(stats.mostActiveSubject, "JavaScript");

// Test invalid inputs
assert.throws(() => db.addTask({}));
assert.throws(() => db.getAllTasks({ limit: -1 }));

console.log("\nAll Day 3 tests passed successfully!");
