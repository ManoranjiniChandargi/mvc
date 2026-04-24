const taskModel = require("./models/taskModel");

exports.getTasks = (req, res) => {
  res.json(taskModel.getAllTasks());
};

exports.getTask = (req, res) => {
  const task = taskModel.getTaskById(req.params.id);
  res.json(task || { message: "Task not found" });
};

exports.createTask = (req, res) => {
  const { title, completed } = req.body;

  if (!title) {
    return res.json({ message: "Title is required" });
  }

  const newTask = {
    id: Date.now(),
    title,
    completed: completed || false
  };

  res.json(taskModel.createTask(newTask));
};

exports.updateTask = (req, res) => {
  const updated = taskModel.updateTask(req.params.id, req.body);

  res.json(updated || { message: "Task not found" });
};

exports.deleteTask = (req, res) => {
  const deleted = taskModel.deleteTask(req.params.id);

  res.json(
    deleted
      ? { message: "Task deleted" }
      : { message: "Task not found" }
  );
};