
// StudyAI - Day 5 Assignment
// DOM Manipulation, Events and ES6 Modules

import { getUsers, getUserPosts } from "./api.js";

// Select DOM elements
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const emptyMessage = document.querySelector("#empty-message");

const loadUsersButton = document.querySelector("#load-users");
const userSelect = document.querySelector("#user-select");
const apiStatus = document.querySelector("#api-status");
const postsList = document.querySelector("#posts-list");

// Load saved tasks from localStorage
let tasks = [];

try {
    const savedTasks = JSON.parse(
        localStorage.getItem("studyai-tasks") || "[]"
    );

    if (Array.isArray(savedTasks)) {
        tasks = savedTasks;
    }
} catch (error) {
    console.error("Unable to load saved tasks", error);
}

// Save tasks to localStorage
const saveTasks = () => {
    try {
        localStorage.setItem(
            "studyai-tasks",
            JSON.stringify(tasks)
        );
    } catch (error) {
        console.error("Unable to save tasks", error);
    }
};

// Update task statistics
const updateStats = () => {
    const completed = tasks.filter(
        task => task.completed
    ).length;

    document.querySelector("#total-tasks")
        .textContent = tasks.length;

    document.querySelector("#completed-tasks")
        .textContent = completed;

    document.querySelector("#pending-tasks")
        .textContent = tasks.length - completed;
};

// Render tasks dynamically
const renderTasks = () => {

    taskList.replaceChildren();

    tasks.forEach(task => {

        const li = document.createElement("li");
        li.className = "task-item";

        li.dataset.taskId = task.id;

        li.classList.toggle(
            "completed",
            task.completed
        );

        const title = document.createElement("span");
        title.className = "task-title";
        title.textContent = task.title;

        const completeButton =
            document.createElement("button");

        completeButton.className = "complete-btn";
        completeButton.textContent =
            task.completed ? "Undo" : "Complete";

        const deleteButton =
            document.createElement("button");

        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        li.append(
            title,
            completeButton,
            deleteButton
        );

        taskList.appendChild(li);
    });

    emptyMessage.hidden = tasks.length > 0;

    updateStats();
    saveTasks();
};

// Handle form submission
taskForm.addEventListener("submit", event => {

    event.preventDefault();

    const title = taskInput.value.trim();

    if (!title) {
        return;
    }

    const newTask = {
        id: crypto.randomUUID(),
        title,
        completed: false
    };

    tasks = [...tasks, newTask];

    taskInput.value = "";

    renderTasks();
    taskInput.focus();
});

// Event delegation
taskList.addEventListener("click", event => {

    const button = event.target.closest("button");

    if (!button) {
        return;
    }

    const taskItem = button.closest(".task-item");

    if (!taskItem) {
        return;
    }

    const taskId = taskItem.dataset.taskId;

    // Toggle completion
    if (button.classList.contains("complete-btn")) {

        tasks = tasks.map(task =>
            task.id === taskId
                ? {
                    ...task,
                    completed: !task.completed
                }
                : task
        );
    }

    // Delete task
    if (button.classList.contains("delete-btn")) {

        tasks = tasks.filter(
            task => task.id !== taskId
        );
    }

    renderTasks();
});

// Fetch users from API
loadUsersButton.addEventListener("click", async () => {

    apiStatus.textContent = "Loading users...";
    apiStatus.classList.remove("error");

    loadUsersButton.disabled = true;
    userSelect.disabled = true;
    postsList.replaceChildren();

    try {
        const users = await getUsers();

        userSelect.replaceChildren(
            new Option("Select a user", "")
        );

        if (users.length === 0) {
            apiStatus.textContent = "No users found.";
            return;
        }

        users.forEach(user => {

            const option = document.createElement("option");

            option.value = user.id;
            option.textContent = user.name;

            userSelect.appendChild(option);
        });

        userSelect.disabled = false;

        apiStatus.textContent =
            `Loaded ${users.length} users.`;

    } catch (error) {

        apiStatus.textContent = error.message;
        apiStatus.classList.add("error");

    } finally {
        loadUsersButton.disabled = false;
    }
});

// Fetch posts for selected user
userSelect.addEventListener("change", async event => {

    const userId = event.target.value;

    postsList.replaceChildren();

    if (!userId) {
        apiStatus.textContent = "Select a user.";
        return;
    }

    apiStatus.textContent = "Fetching posts...";
    apiStatus.classList.remove("error");

    userSelect.disabled = true;
    loadUsersButton.disabled = true;

    try {
        const posts = await getUserPosts(userId);

        if (posts.length === 0) {
            apiStatus.textContent = "No posts found.";
            return;
        }

        apiStatus.textContent =
            `Loaded ${posts.length} posts.`;

        posts.forEach(post => {

            const card = document.createElement("article");
            card.className = "post-card";

            const heading = document.createElement("h3");
            heading.textContent = post.title;

            const paragraph = document.createElement("p");
            paragraph.textContent = post.body;

            card.append(heading, paragraph);

            postsList.appendChild(card);
        });

    } catch (error) {

        apiStatus.textContent = error.message;
        apiStatus.classList.add("error");

    } finally {
        userSelect.disabled = false;
        loadUsersButton.disabled = false;
    }
});

// Display saved tasks when page loads
renderTasks();
