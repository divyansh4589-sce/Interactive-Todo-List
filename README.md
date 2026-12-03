# Interactive To-Do List

A simple and interactive To-Do List application built using HTML, CSS and JavaScript. This project helps users manage their daily tasks easily.

## Features

- Add new tasks
- Mark tasks as completed
- Undo completed tasks
- Delete individual tasks
- Filter tasks by All, Active and Done
- Clear all completed tasks
- Display remaining task count
- Save tasks using LocalStorage
- Tasks remain saved after refreshing the page
- Responsive design

## Technologies Used

- HTML5 – Structure of the application
- CSS3 – Styling and responsive design
- JavaScript – Application functionality
- LocalStorage – Saving task data in the browser

## Project Structure

```text
Interactive-Todo-List/
│
├── index.html
├── style.css
├── app.js
└── README.md
```

## How to Run the Project

1. Download or clone this repository.
2. Open the project folder in VS Code.
3. Open `index.html` using Live Server.
4. Start adding and managing your tasks.

## How LocalStorage Works

The application uses browser LocalStorage to save tasks.

- `JSON.stringify()` converts the tasks array into a string.
- `localStorage.setItem()` stores the data.
- `localStorage.getItem()` retrieves saved data.
- `JSON.parse()` converts the stored string back into an array.
- `try...catch` handles invalid stored data.

This allows tasks to remain available even after refreshing the browser.

## Learning Outcomes

Through this project, I learned:

- DOM manipulation
- JavaScript event listeners
- Arrays and objects
- Functions and loops
- Event delegation
- JSON handling
- Browser LocalStorage
- Basic responsive web design

## Author

**Divyansh Singh**

GitHub: https://github.com/divyansh4589-sce

---

This project was created as part of the InternCircle Full Stack Web Development internship – Project 02.
