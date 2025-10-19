const task = document.getElementById("task");
const description = document.getElementById("description");
const addTask = document.getElementById("add-task");

document.getElementById("add-task").addEventListener("click", () => {
  const taskInput = task.value;
  const descriptionInput = description.value;

  task.value = "";
  description.value = "";
});
