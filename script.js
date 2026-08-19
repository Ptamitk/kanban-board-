let tasksData = {};

const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");

const toggleModalButton = document.querySelector("#toggle-modal");
const modal = document.querySelector(".modal");
const modalbg = document.querySelector(".bg");

const addTaskbutton = document.querySelector("#add-new-task");
const tasktitle = document.querySelector("#task-title-input");
const taskdesc = document.querySelector("#task-desc-input");

const columns = [todo, progress, done];

let dragElement = null;


// ====================
// Task Create
// ====================
function createTask(title, desc) {
    const div = document.createElement("div");

    div.classList.add("task");
    div.setAttribute("draggable", "true");

    div.innerHTML = `
        <h1>${title}</h1>
        <p>${desc}</p>
        <button>Delete</button>
    `;

    div.addEventListener("drag", () => {
        dragElement = div;
    });

    div.querySelector("button").addEventListener("click", () => {
        div.remove();

        updateTaskCount();
        saveTasks();
    });

    return div;
}


// ====================
// Update Task Count
// ====================

function updateTaskCount() {
    columns.forEach(column => {
        const tasks = column.querySelectorAll(".task");
        const count = column.querySelector(".right");

        count.innerText = tasks.length;
    });
}


// ====================
// Save Tasks
// ====================

function saveTasks() {
    tasksData = {};

    columns.forEach(column => {
        const tasks = column.querySelectorAll(".task");

        tasksData[column.id] = Array.from(tasks).map(task => ({
            title: task.querySelector("h1").innerText,
            desc: task.querySelector("p").innerText
        }));
    });

    localStorage.setItem("tasks", JSON.stringify(tasksData));
}


// ====================
// Load Tasks
// ====================

function loadTasks() {
    const savedTasks = localStorage.getItem("tasks");

    if (!savedTasks) return;

    const data = JSON.parse(savedTasks);

    for (const col in data) {
        const column = document.querySelector(`#${col}`);

        if (!column) continue;

        data[col].forEach(task => {
            const div = createTask(task.title, task.desc);
            column.appendChild(div);
        });
    }

    updateTaskCount();
}


// ====================
// Drag & Drop
// ====================

function addDragEventsOnColumn(column) {

    column.addEventListener("dragenter", e => {
        e.preventDefault();
        column.classList.add("hover-over");
    });

    column.addEventListener("dragleave", e => {
        e.preventDefault();
        column.classList.remove("hover-over");
    });

    column.addEventListener("dragover", e => {
        e.preventDefault();
    });

    column.addEventListener("drop", e => {
        e.preventDefault();

        if (!dragElement) return;

        column.appendChild(dragElement);

        column.classList.remove("hover-over");

        updateTaskCount();
        saveTasks();
    });
}


// ====================
// Add Drag Events
// ====================

columns.forEach(column => {
    addDragEventsOnColumn(column);
});


// ====================
// Modal
// ====================

toggleModalButton.addEventListener("click", () => {
    modal.classList.toggle("active");
});

modalbg.addEventListener("click", () => {
    modal.classList.remove("active");
});


// ====================
// Add New Task
// ====================

addTaskbutton.addEventListener("click", () => {

    const div = createTask(
        tasktitle.value,
        taskdesc.value
    );

    todo.appendChild(div);

    updateTaskCount();
    saveTasks();

    tasktitle.value = "";
    taskdesc.value = "";

    modal.classList.remove("active");
});


// ====================
// Load Saved Tasks
// ====================

loadTasks();