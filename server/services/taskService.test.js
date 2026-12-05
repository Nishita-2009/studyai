
// StudyAI - Day 4 Testing

const assert = require("node:assert/strict");
const service = require("./taskService");

const runTests = async () => {
    try {

        // Test 1: Retrieve an existing task
        console.log("\n--- GET TASK BY ID ---");

        const task = await service.getTaskById(
            "task-001"
        );

        console.log(task);

        assert.equal(task.title, "Study JS");


        // Test 2: Create a new task
        console.log("\n--- CREATE TASK ---");

        const newTask = await service.createTask({
            title: "Learn Async JavaScript",
            subject: "JavaScript",
            priority: "high"
        });

        console.log(newTask);

        assert.equal(newTask.id, "task-003");
        assert.equal(newTask.status, "pending");


        // Test 3: Retrieve dashboard data in parallel
        console.log("\n--- DASHBOARD DATA ---");

        console.time("Dashboard loading time");

        const dashboard = await service.getDashboardData(
            "student-001"
        );

        console.timeEnd("Dashboard loading time");

        console.log(dashboard);

        assert.equal(dashboard.student.name, "Alice");
        assert.equal(dashboard.tasks.length, 3);
        assert.equal(dashboard.stats.totalTasks, 3);


        // Test 4: Task not found
        console.log("\n--- ERROR HANDLING ---");

        await assert.rejects(
            () => service.getTaskById("task-999"),
            /Task not found/
        );

        console.log("Task not found error handled");


        // Test 5: Input validation
        await assert.rejects(
            () => service.createTask({
                subject: "JavaScript"
            }),
            /Task title is required/
        );

        await assert.rejects(
            () => service.createTask({
                title: "Test Task",
                subject: "JavaScript",
                priority: "invalid"
            }),
            /Invalid task priority/
        );

        console.log("Input validation passed");


        // Test 6: Invalid student
        await assert.rejects(
            () => service.getDashboardData("student-999"),
            /Student not found/
        );

        console.log("Student error handled");


        // Test 7: Successful timeout operation
        console.log("\n--- BONUS: TIMEOUT TEST ---");

        const result = await service.fetchWithTimeout(
            service.getTaskById("task-001"),
            1000
        );

        console.log("Operation completed:", result.title);


        // Test 8: Timeout rejection
        await assert.rejects(
            () => service.fetchWithTimeout(
                service.getTaskById("task-001"),
                100
            ),
            /Operation timed out/
        );

        console.log("Timeout error handled successfully");


        console.log(
            "\nAll Day 4 tests passed successfully!"
        );

    } catch (error) {
        console.error("Test failed:", error.message);
        process.exitCode = 1;
    }
};

runTests();
