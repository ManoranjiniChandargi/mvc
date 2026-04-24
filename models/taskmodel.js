let tasks = [
  { id: 1, title: "Study Node.js", completed: false },
  { id: 2, title: "Build API", completed: true }
];

const getAllTasks = () => tasks;

const getTaskById = (id) => tasks.find(t => t.id == id);

const createTask = (task) => {
  tasks.push(task);
  return task;
};

const updateTask = (id, data) => {
  const task = tasks.find(t => t.id == id);
  if (!task) return null;

  task.title = data.title || task.title;
  task.completed = data.completed ?? task.completed;

  return task;
};

const deleteTask = (id) => {
  const index = tasks.findIndex(t => t.id == id);
  if (index === -1) return false;

  tasks.splice(index, 1);
  return true;
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};