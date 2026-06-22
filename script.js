window.onload = function () {
    loadTasks();
};

function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskValue = taskInput.value;

    if (taskValue === "") {
        alert("Please enter a task");
        return;
    }

    createTask(taskValue);
    saveTask(taskValue);

    taskInput.value = "";
}

function createTask(taskValue) {
    let li = document.createElement("li");
    let currentTime = new Date().toLocaleString();
    li.innerHTML = `
    <div>${taskValue}</div>
    <small>Added: ${currentTime}</small>
`;
    li.onclick = function () {
        li.style.textDecoration = "line-through";
    };

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.onclick = function () {
        li.remove();
        removeTask(taskValue);
    };

    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);
}

function saveTask(task) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(function(task) {
        createTask(task);
    });
}

function removeTask(taskToRemove) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks = tasks.filter(function(task) {
        return task !== taskToRemove;
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}