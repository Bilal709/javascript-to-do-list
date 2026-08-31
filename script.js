/* =========================
   DOM Elements
========================= */

const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");
const taskCounter = document.querySelector("#taskCounter");
const emptyState = document.querySelector("#emptyState");
const filterButtons = document.querySelectorAll(".filter-btn");


/* =========================
   Application Data
========================= */

let tasks = [];

let currentFilter = "all";


/* =========================
   Add Task
========================= */

taskForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        taskInput.focus();
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    taskInput.value = "";

    taskInput.focus();

    renderTasks();
});


/* =========================
   Filter Buttons
========================= */

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        renderTasks();
    });
});


/* =========================
   Render Tasks
========================= */

function renderTasks() {

    // Remove existing task elements
    taskList.replaceChildren();

    let filteredTasks = tasks;

    if (currentFilter === "active") {

        filteredTasks = tasks.filter(function (task) {
            return !task.completed;
        });

    } else if (currentFilter === "completed") {

        filteredTasks = tasks.filter(function (task) {
            return task.completed;
        });
    }


    /* =========================
       Create Task Elements
    ========================= */

    filteredTasks.forEach(function (task) {

        const listItem = document.createElement("li");

        listItem.classList.add("task-item");

        if (task.completed) {
            listItem.classList.add("completed");
        }


        // Checkbox
        const checkbox = document.createElement("button");

        checkbox.classList.add("task-checkbox");

        checkbox.type = "button";

        checkbox.setAttribute(
            "aria-label",
            task.completed
                ? "Mark task as active"
                : "Mark task as completed"
        );


        // Task text
        const taskText = document.createElement("span");

        taskText.classList.add("task-text");

        taskText.textContent = task.text;


        // Delete button
        const deleteButton = document.createElement("button");

        deleteButton.classList.add("delete-btn");

        deleteButton.type = "button";

        deleteButton.textContent = "×";

        deleteButton.setAttribute(
            "aria-label",
            "Delete task"
        );


        /* =========================
           Complete Task
        ========================= */

        checkbox.addEventListener("click", function () {

            task.completed = !task.completed;

            renderTasks();
        });


        /* =========================
           Delete Task
        ========================= */

        deleteButton.addEventListener("click", function () {

            tasks = tasks.filter(function (item) {
                return item.id !== task.id;
            });

            renderTasks();
        });


        /* =========================
           Build DOM Tree
        ========================= */

        listItem.appendChild(checkbox);

        listItem.appendChild(taskText);

        listItem.appendChild(deleteButton);

        taskList.appendChild(listItem);
    });


    updateCounter();

    updateEmptyState(filteredTasks);
}


/* =========================
   Update Counter
========================= */

function updateCounter() {

    const remainingTasks = tasks.filter(function (task) {
        return !task.completed;
    }).length;


    if (remainingTasks === 1) {

        taskCounter.textContent = "1 task remaining";

    } else {

        taskCounter.textContent =
            `${remainingTasks} tasks remaining`;
    }
}


/* =========================
   Empty State
========================= */

function updateEmptyState(filteredTasks) {

    if (filteredTasks.length === 0) {

        emptyState.style.display = "block";

        if (tasks.length === 0) {

            emptyState.querySelector("h2").textContent =
                "No tasks yet";

            emptyState.querySelector("p").textContent =
                "Add your first task and start getting things done.";

        } else if (currentFilter === "active") {

            emptyState.querySelector("h2").textContent =
                "No active tasks";

            emptyState.querySelector("p").textContent =
                "All your tasks have been completed.";

        } else if (currentFilter === "completed") {

            emptyState.querySelector("h2").textContent =
                "No completed tasks";

            emptyState.querySelector("p").textContent =
                "Complete a task and it will appear here.";
        }

    } else {

        emptyState.style.display = "none";
    }
}


/* =========================
   Initial Render
========================= */

renderTasks();