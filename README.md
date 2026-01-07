# Smart Status Dashboard (React)

## 📌 Overview

- This project is a practice-focused React application built to understand dynamic and conditional styling driven by application state.
- Instead of hardcoding CSS classes, the UI appearance changes based on a centralized configuration and the current status.

- The goal of this project is not design, but clean UI logic and scalable styling patterns.

  ![screenshot](./public/screenshot.png)

## 🎯 What This Project Focuses On

- State-driven UI updates
- Conditional and dynamic inline styling
- Centralized style configuration using objects
- Reusable and predictable React components
- Clean separation of logic, data, and UI

## 🧠 Key Learning Outcomes

- How to map application state to UI styles
- Avoiding hardcoded CSS values inside components
- Writing scalable UI logic using configuration objects
- Building reusable components that respond to state changes
- Understanding real-world conditional rendering patterns

🧩 Project Structure
src/
├─ components/
│ ├─ StatusCard.jsx
│ └─ StatusButton.jsx
├─ config/
│ └─ statusConfig.js
├─ App.jsx
└─ index.css

## 🎨 How Styling Works

- All status-related styles are defined in a single configuration object.
- Components read styles dynamically based on the current status.
- Changing the status updates background color, text color, border, and UI feedback instantly.
- No status-specific styles are hardcoded inside components.

## ⚙️ Technologies Used

- React (Functional Components)
- React Hooks (useState)
- JavaScript (ES6+)
- Inline conditional styling (no CSS libraries)
