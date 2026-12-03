// Load tasks from LocalStorage
function load() {

    try {

        let savedTasks = localStorage.getItem("tasks");

        if (savedTasks === null) {
            return [];
        }

        return JSON.parse(savedTasks);

    } catch (error) {

        return [];

    }

}
// Save tasks in LocalStorage
function save() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}
// Store all tasks in an array
let tasks = load();

let form = document.getElementById("form");
let input = document.getElementById("text");
let list = document.getElementById("list");
let count = document.getElementById("count");
let allBtn = document.getElementById("allBtn");
let activeBtn = document.getElementById("activeBtn");
let doneBtn = document.getElementById("doneBtn");
let clearBtn = document.getElementById("clearBtn");

// Store the selected filter
let currentFilter = "all";



// Function to display tasks
function render() {

    // Clear previous list
    list.innerHTML = "";

    // Go through all tasks
    tasks.forEach(function(task) {

        // Check selected filter
        if (currentFilter === "active" && task.done === true) {
            return;
        }

        if (currentFilter === "done" && task.done === false) {
            return;
        }

        // Create list item
        let li = document.createElement("li");

        li.dataset.id = task.id;

        if (task.done) {
            li.className = "done";
        }

        // Create task text
        let span = document.createElement("span");
        span.textContent = task.text;

        // Create Done button
        let doneButton = document.createElement("button");

        if (task.done) {
            doneButton.textContent = "Undo";
        } else {
            doneButton.textContent = "Done";
        }

        doneButton.dataset.action = "toggle";

        // Create Delete button
        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.dataset.action = "delete";

        // Add elements to list item
        li.append(span);
        li.append(doneButton);
        li.append(deleteButton);

        // Add task to page
        list.append(li);

    });

    // Count remaining tasks
    let remainingTasks = tasks.filter(function(task) {
        return task.done === false;
    });

    count.textContent = remainingTasks.length + " left";

}



// Add new task
form.addEventListener("submit", function(event) {

    event.preventDefault();

    let taskText = input.value.trim();

    // Do not add empty tasks
    if (taskText === "") {
        return;
    }

    // Create new task
    let newTask = {
        id: Date.now(),
        text: taskText,
        done: false
    };

// Add task to array
    tasks.push(newTask);

// Save tasks
    save();

// Clear input field
    input.value = "";

// Update task list
    render();

});


// Complete or delete task
list.addEventListener("click", function(event) {

    let action = event.target.dataset.action;

    if (!action) {
        return;
    }

    let id = Number(event.target.closest("li").dataset.id);

    // Delete task
    if (action === "delete") {

        tasks = tasks.filter(function(task) {
            return task.id !== id;
        });

    }

    // Mark task as completed or undo
    if (action === "toggle") {

        tasks.forEach(function(task) {

            if (task.id === id) {
                task.done = !task.done;
            }

        });

    }

    // Save updated tasks
    save();

// Update page
    render();

});


// Display tasks when page loads
render();


// Show all tasks
allBtn.addEventListener("click", function() {

    currentFilter = "all";
    render();

});


// Show active tasks
activeBtn.addEventListener("click", function() {

    currentFilter = "active";
    render();

});


// Show completed tasks
doneBtn.addEventListener("click", function() {

    currentFilter = "done";
    render();

});


// Clear all completed tasks
clearBtn.addEventListener("click", function() {

    tasks = tasks.filter(function(task) {
        return task.done === false;
    });

    save();
    render();

});

