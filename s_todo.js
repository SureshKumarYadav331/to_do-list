let tasks = [];

function addTask() {
    const input = document.getElementById("taskInput");
    if (input.value.trim() === "") return;

    tasks.push({
        text: input.value,
        completed: false
    });

    input.value = "";
    renderTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

function editTask(index) {
    const newText = prompt("Edit task:", tasks[index].text);
    if (newText !== null) {
        tasks[index].text = newText;
        renderTasks();
    }
}

function filterTasks() {
    renderTasks();
}

function renderTasks() {
    const list = document.getElementById("taskList");
    const filter = document.getElementById("filter").value;

    list.innerHTML = "";

    tasks.forEach((task, index) => {
        if (
            (filter === "completed" && !task.completed) ||
            (filter === "pending" && task.completed)
        ) return;

        const div = document.createElement("div");
        div.className = "task";

        div.innerHTML = `
        <div class="left">
          <input type="checkbox" ${task.completed ? "checked" : ""} onclick="toggleTask(${index})">
          <span class="${task.completed ? "completed" : ""}">
            ${task.text}
          </span>
        </div>
        <div class="actions">
          <span onclick="editTask(${index})">✏️</span>
          <span onclick="deleteTask(${index})">🗑️</span>
        </div>
      `;

        list.appendChild(div);
    });
}

