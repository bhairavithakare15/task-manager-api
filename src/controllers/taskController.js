const { Task, User } = require('../models');

exports.createTask = async (req, res, next) => {
  try {
    const { title, description, status, deadline, userId } = req.body;
    if (!title) return res.status(400).json({ message: 'title is required' });
    if (userId) {
      const user = await User.findByPk(userId);
      if (!user) return res.status(400).json({ message: 'assigned user not found' });
    }
    const task = await Task.create({ title, description, status, deadline, userId });
    res.status(201).json(task);
  } catch (err) { next(err); }
};

exports.getTasks = async (req, res, next) => {
  try {
    let { status, deadline, page = 1, limit = 10 } = req.query;
    const where = {};
    if (status) where.status = status;
    if (deadline) where.deadline = deadline; // could parse date for more flexible filtering
    const offset = (page - 1) * limit;

    const result = await Task.findAndCountAll({
      where,
      include: [{ model: User, attributes: ['id','name','email'] }],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt','DESC']]
    });
    res.json({ total: result.count, tasks: result.rows });
  } catch (err) { next(err); }
};

exports.updateTask = async (req, res, next) => {
  try {
    const id = req.params.id;
    const { title, description, status, deadline, userId } = req.body;
    const task = await Task.findByPk(id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    if (userId) {
      const user = await User.findByPk(userId);
      if (!user) return res.status(400).json({ message: 'assigned user not found' });
    }
    await task.update({ title, description, status, deadline, userId });
    res.json(task);
  } catch (err) { next(err); }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const id = req.params.id;
    const task = await Task.findByPk(id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    await task.destroy();
    res.json({ message: 'Task deleted' });
  } catch (err) { next(err); }
};
