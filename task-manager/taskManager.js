function addTask(tasks, task) {
  tasks.push(task);
  //return tasks;
}
function listTasks(tasks) {
  console.log(tasks);
  //return tasks;
}
// Export the functions
module.exports = { addTask, listTasks };
