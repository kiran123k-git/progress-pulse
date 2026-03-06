# Smart Task Manager

## Overview
Smart Task Manager is a React-based frontend application that allows users to manage their daily tasks efficiently. Users can add tasks, edit them, mark them as completed, delete tasks, and filter tasks based on their completion status.

The application also stores tasks using **browser localStorage**, ensuring that tasks remain available even after refreshing the page.

---

## Features
- Add new tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as completed using a checkbox
- Filter tasks (All / Completed / Pending)
- Task statistics (Total, Completed, Pending)
- Persistent storage using localStorage
- Clean and modern UI design

---

## Technologies Used
- React
- JavaScript (ES6)
- HTML
- CSS
- React Hooks (`useState`, `useEffect`)
- Browser localStorage

---

## React Concepts Used

### Functional Components
All UI elements such as `App`, `TaskForm`, and `TaskList` are implemented as functional components.

### useState
Used to store and update the list of tasks dynamically.

### useEffect
Used to save tasks to localStorage whenever the task list changes.

### Conditional Rendering
Used to apply strike-through styling for completed tasks.

### List Rendering
Tasks are rendered dynamically using the `map()` function.

### Forms
The task input form allows users to add new tasks.

---

## Project Structure

```
task-manager
│
├── public
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
│
├── src
│   ├── components
│   │   ├── TaskForm.js
│   │   └── TaskList.js
│   │
│   ├── App.js
│   ├── index.js
│   ├── index.css
│   └── style.css
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

---

## How the Application Works

1. The user enters a task in the input field.
2. The task is added to the application state using `useState`.
3. Tasks are displayed dynamically using the `map()` function.
4. Users can mark tasks as completed using a checkbox.
5. Tasks can be edited or deleted using buttons.
6. Tasks are stored in **localStorage** using `useEffect`.
7. Tasks remain saved even after refreshing the page.

---

## Installation and Setup

1. Clone the repository

```
git clone https://github.com/your-username/task-manager.git
```

2. Navigate into the project folder

```
cd task-manager
```

3. Install dependencies

```
npm install
```

4. Start the development server

```
npm start
```

5. Open the application in your browser

```
http://localhost:3000
```

---

## Conclusion
This project demonstrates how React components, hooks, and browser storage can be used to build a simple and interactive task management application. It showcases state management, component-based architecture, and persistent data storage using localStorage.