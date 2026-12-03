
// StudyAI - Day 2 Testing

const assert = require("node:assert/strict");

const {
    filterTasks,
    sortTasks,
    createTaskIdGenerator,
    taskStats,
    formatTaskForDisplay,
    createTaskLogger
} = require("./taskUtils");

// Sample tasks
const tasks = [
    {
        id: "task-001",
        title: "Learn JavaScript",
        subject: "JavaScript",
        status: "pending",
        priority: "high",
        dueDate: "2026-12-05"
    },
    {
        id: "task-002",
        title: "Practice React",
        subject: "React",
        status: "completed",
        priority: "medium",
        dueDate: "2026-12-07"
    },
    {
        id: "task-003",
        title: "Learn Node.js",
        subject: "Node.js",
        status: "pending",
        priority: "medium",
        dueDate: "2026-12-09"
    }
];

// Test 1: ID Generator
console.log("\n--- Task ID Generator ---");

const generateId = createTaskIdGenerator();

const id1 = generateId();
const id2 = generateId();

console.log(id1);
console.log(id2);

assert.equal(id1, "task-001");
assert.equal(id2, "task-002");

// Test 2: Filter Tasks
console.log("\n--- High Priority Tasks ---");

const filtered = filterTasks(
    tasks,
    task => task.priority === "high"
);

console.log(filtered);
assert.equal(filtered.length, 1);

// Test 3: Sort Tasks
console.log("\n--- Sorted Tasks ---");

const sorted = sortTasks(tasks, "priority", "desc");

console.log(sorted.map(task => task.title));
assert.equal(sorted[0].priority, "high");

// Test 4: Task Statistics
console.log("\n--- Task Statistics ---");

const stats = taskStats(tasks);

console.log(stats);

assert.deepEqual(stats, {
    byStatus: {
        pending: 2,
        completed: 1
    },
    byPriority: {
        high: 1,
        medium: 2
    }
});

// Test 5: Format Task
console.log("\n--- Formatted Task ---");

const formatted = formatTaskForDisplay(tasks[0]);

console.log(formatted);
assert.ok(formatted.includes("Learn JavaScript"));

// Test 6: Bonus Task Logger
console.log("\n--- Task Logger ---");

const logger = createTaskLogger();

logger.log("added", tasks[0]);
logger.log("updated", tasks[1]);
logger.log("deleted", tasks[2]);

console.log(logger.getHistory());
assert.equal(logger.getHistory().length, 3);

// Test 7: Error Handling
assert.throws(() => filterTasks(null, () => true));
assert.throws(() => filterTasks(tasks, "high"));
assert.throws(() => sortTasks(tasks, "title", "invalid"));
assert.throws(() => formatTaskForDisplay(null));

console.log("\nAll Day 2 tests passed successfully!");
