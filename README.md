## Day 4 – Add Async Data Operations to StudyAI

### Objective

Implement asynchronous data operations to prepare StudyAI for real API calls and database queries.

### Implemented Features

- Asynchronous database operations
- Simulated network delays of 200–500ms
- Retrieve tasks by ID
- Create tasks with input validation
- Parallel dashboard data retrieval using Promise.all()
- Error handling using try/catch
- Descriptive error messages
- Timeout utility using Promise.race() (Bonus Challenge)
- Automated testing

### Concepts Used

Promises, async/await, Promise.all(), Promise.race(), setTimeout(), input validation and asynchronous error handling.

### Run Day 4 Tests

`node server/services/taskService.test.js`