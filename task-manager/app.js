const taskManager = require("./taskManager");
const fileHandler = require("./fileHandler");
const path = require("path");

const filePath = path.join(__dirname, "tasks.json");

let tasks = fileHandler.loadTasks(filePath);

taskManager.addTask(tasks, "Sixth task: Solve practice questions");
taskManager.addTask(
  tasks,
  "Seventh task: Write a short summary of what you learned"
);

taskManager.listTasks(tasks);

fileHandler.saveTasks(filePath, tasks);
