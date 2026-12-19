
# ReactFlow - React Hooks & Routing

A React application demonstrating React Hooks and client-side routing.

## Features

### 1. Home Page
- Interactive counter.
- Demonstrates useState.
- Increase, decrease and reset functionality.

### 2. About Page
- Explains React Hooks.
- Introduces React Router.
- Displays project information.

### 3. Users Page
- Fetches users from JSONPlaceholder API.
- Demonstrates useEffect and useState.
- Loading and error states.
- Displays user information dynamically.

## Technologies Used

- React.js
- JavaScript
- React Router DOM
- CSS3
- Vite
- JSONPlaceholder API

## React Hooks Used

### useState
Used to manage counter values, fetched users and loading/error states.

### useEffect
Used to fetch user information when the Users page loads.
Includes cleanup using AbortController.

## Routing

| Route | Page |
|---|---|
| / | Home |
| /about | About |
| /users | Users |

React Router DOM is used for navigation without full-page reloads.

## Installation

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd react-hooks-routing
npm install
npm run dev
```

## API

https://jsonplaceholder.typicode.com/users

## Project Structure

```text
src/
├── components/
│   ├── Navbar.jsx
│   └── Navbar.css
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   └── Users.jsx
├── App.jsx
├── App.css
└── main.jsx
```

## Assignment

Week 3: React Hooks & Routing

Built with React and React Router DOM.
