const fs = require("fs");

function saveTasks(filePath, tasks) {
  fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2)); //Writes the tasks to a file in JSON format
  console.log("Tasks saved successfully!");
}

//Reads and parses the tasks from the file.
//If the file doesn’t exist, return an empty array.
function loadTasks(filePath) {
  let tasks;

  if (fs.existsSync(filePath)) {
    const data = fs.readFileSync(filePath, "utf-8");
    tasks = JSON.parse(data); // convert JSON → array
  } else {
    console.log("No tasks.json file found — starting with an empty list.");
    tasks = [];
  }

  return tasks;
}

// Export the functions
module.exports = { saveTasks, loadTasks };
