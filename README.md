## Day 5 – DOM Manipulation, Events, Modules and Fetch API

### Objective

Build an interactive frontend for StudyAI using vanilla JavaScript, HTML, CSS and ES6 modules.

### Implemented Features

- Interactive student productivity dashboard
- Dynamic task creation and deletion
- Task completion and undo functionality
- Real-time task statistics
- DOM manipulation using createElement and appendChild
- Event delegation
- ES6 module imports and exports
- Reusable Fetch API client
- Fetch users and posts from JSONPlaceholder
- Loading, empty and error states
- Persistent task storage using localStorage
- Responsive CSS design

### Technologies Used

HTML5, CSS3, JavaScript ES6+, Fetch API and localStorage.

### How to Run

1. Open the StudyAI project in VS Code.
2. Install the Live Server extension.
3. Open client/legacy-day5/index.html using Live Server.
4. Test task management and API fetching in the browser.

### External API

https://jsonplaceholder.typicode.com

## Day 6 – React core components
Vite React frontend with Header, TaskCard, TaskList and AddTaskForm. Tasks are managed with useState and passed through props. Priority badges are color coded. Folder structure includes components, pages, services, context and hooks.

Run `cd client`, `npm install`, then `npm run dev`. Add 3–5 tasks and verify the form resets.

## Day 7 – Forms and task management
Inline validation, editing, localStorage load/save effects, 300ms debounced search and status filters. Title limit: 100 characters. Test invalid forms, editing, filtering and refresh persistence.

## Day 8 — Routing and Context
Run `cd client`, `npm install`, `npm run dev`. Home, Login, Register, Dashboard and TaskDetail use React Router. Dashboard and task details require a local demo profile. AuthContext provides login/logout; TaskContext provides CRUD, filters and search. The useLocalStorage hook preserves Day 7 tasks. Login and registration are frontend demonstrations only: no password verification, backend authentication or per-user data isolation. Use sample credentials only. Test navigation, protected redirects, login/logout, task CRUD, details, search, filters and refresh persistence.

## Day 9 — Mock API and polish
TaskContext loads tasks using useFetch and the asynchronous localStorage mock service. Existing saved tasks are retained; two sample tasks appear only when storage is absent. Authentication remains demo-only. Dashboard shows loading, error, empty and statistics states. TaskCard uses React.memo and a separate stable actions context. Test failure by opening `/dashboard?mockError=1` and remove the query parameter to recover. Delete all tasks to test empty state. Task details use `/tasks/:id`.

## Day 10 — Express backend

From the project root, run `cd server`, `npm install`, then `npm run dev`.
Open http://localhost:5000/api/health for the JSON health response.
The local `.env` contains placeholder settings only; if missing, copy `.env.example` to `.env` (PowerShell: `Copy-Item .env.example .env`). Never commit real secrets. MongoDB is not connected yet. The React client continues to use the Day 9 mock service. Run it in a separate terminal with `cd client`, `npm install`, and `npm run dev`.
