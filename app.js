const getElements = (id) => {
  return document.getElementById(id);
};

const getCurrentTime = () => {
  const now = new Date();
  return now.toLocaleString();
};

const getFromLocalStorage = () => {
  const tasks = localStorage.getItem("tasks");
  //   if (tasks) {
  //     return JSON.parse(tasks);
  //   } else {
  //     [];
  //   }

  return tasks ? JSON.parse(tasks) : [];
};

const setToLocalStorage = (taskObj) => {
  const tasks = getFromLocalStorage();
  tasks.push(taskObj);
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

const addTaskBtn = getElements("add-task");

// const addTaskBtn = getElements("ad");

addTaskBtn.addEventListener("click", () => {
  const taskInput = getElements("task").value.trim();
  const description = getElements("description").value.trim();

  (!taskInput || !description) && alert("You have to input data");

  getElements("task").value = "";
  getElements("description").value = "";

  const taskObj = {
    task: taskInput,
    description: description,
    time: getCurrentTime(),
  };

  // console.log(taskObj);

  setToLocalStorage(taskObj);
  displayToUi(taskObj);

  // console.log(taskInput, description);
});

const displayToUi = (task, index) => {
  const sectionContainer = getElements("task-details");

  // console.log(task);

  const div = document.createElement("div");
  div.className = "card w-96 bg-base-400 card-lg shadow-sm";

  div.innerHTML = `
  <div class="card-body">
    <h2 class="card-title">${task.task}</h2>
    <p>${task.description}</p>
    <div class="justify-between card-actions">
      <button class="btn btn-primary btn-sm">${task.time}</button>
      <button class="btn btn-error" onClick = deleteTask(${index}) >delete</button>
    </div>
  </div>
`;
  sectionContainer.appendChild(div);
};

const renderUiFromLocalStorage = () => {
  getElements("task-details").innerHTML = "";
  const tasks = getFromLocalStorage();
  // console.log(tasks);

  tasks.forEach((task, index) => {
    displayToUi(task, index);
  });
};

function deleteTask(index) {
  const tasks = getFromLocalStorage();
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderUiFromLocalStorage();
}

const searchInput = getElements("search");

searchInput.addEventListener("keyup", () => {
  const searchValue = searchInput.value.toLowerCase();
  filterTask(searchValue);
});

const filterTask = (search) => {
  const tasks = getFromLocalStorage();

  if (!search) {
    renderUiFromLocalStorage();
    return;
  }

  const filtered = tasks.filter((taskObj) => {
    return taskObj.task.toLowerCase().includes(search);
  });
  // console.log(filtered);

  getElements("task-details").innerHTML = "";
  filtered.forEach((taskObj, index) => {
    displayToUi(taskObj, index);
  });
};

renderUiFromLocalStorage();
