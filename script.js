let tasks = [];
let currentFilter = "all";

function addTask() {
  const input = document.getElementById("taskInput");
  if (input.value.trim() === "") return;

  tasks.push({
    text: input.value,
    status: "pending"
  });

  input.value = "";
  renderTasks();
}

function updateStatus(index, status) {
  tasks[index].status = status;
  renderTasks();
}

function setFilter(filter, element) {
  currentFilter = filter;

  document.querySelectorAll(".nav-links li")
    .forEach(li => li.classList.remove("active"));
  element.classList.add("active");

  renderTasks();
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  let filteredTasks =
    currentFilter === "all"
      ? tasks
      : tasks.filter(task => task.status === currentFilter);

  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = `task ${task.status}`;

    li.innerHTML = `
      <span>${task.text} (${task.status})</span>

      <div class="checks">
        <label>
          <input type="checkbox"
            ${task.status === "completed" ? "checked" : ""}
            onclick="updateStatus(${index}, 'completed')">
          ✔ completed
        </label>

        <label>
          <input type="checkbox"
            ${task.status === "incomplete" ? "checked" : ""}
            onclick="updateStatus(${index}, 'incomplete')">
          ✖ incomplete
        </label>
      </div>
    `;

    list.appendChild(li);
  });
}
