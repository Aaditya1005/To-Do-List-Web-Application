
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const prioritySelect = document.getElementById("priority");
const toggleMode = document.getElementById("toggleMode");


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark");
    toggleMode.textContent = "☀️ Light Mode";
}


function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = `task-item ${task.priority} ${task.completed ? "completed" : ""}`;
        li.innerHTML = `
            <input type="checkbox" ${task.completed ? "checked" : ""} 
                onchange="toggleComplete(${index})">
            <span>${task.text}</span>
            <small>${task.priority}</small>
            <button onclick="deleteTask(${index})">❌</button>
        `;
        taskList.appendChild(li);
    });
}


function addTask() {
    const text = taskInput.value.trim();
    if (text === "") return alert("Please enter a task!");

    tasks.push({
        text: text,
        priority: prioritySelect.value,
        completed: false
    });

    taskInput.value = "";
    saveTasks();
    renderTasks();
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}


function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}


toggleMode.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    toggleMode.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
    localStorage.setItem("darkMode", isDark);
});

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask();
});

renderTasks();