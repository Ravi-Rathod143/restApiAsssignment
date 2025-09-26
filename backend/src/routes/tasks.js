const express = require('express');
const { body, validationResult } = require('express-validator');
const Task = require('../models/Task');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// Create task
router.post('/', authenticate, [
  body('title').isLength({ min: 1 })
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const task = await Task.create({ title: req.body.title, description: req.body.description || '', owner: req.user._id });
    res.status(201).json(task);
  } catch (err) { next(err); }
});

// Get all tasks (admin sees all, user sees own)
router.get('/', authenticate, async (req, res, next) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { owner: req.user._id };
    const tasks = await Task.find(filter).sort('-createdAt');
    res.json(tasks);
  } catch (err) { next(err); }
});

// Get single
router.get('/:id', authenticate, async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    if (req.user.role !== 'admin' && !task.owner.equals(req.user._id)) return res.status(403).json({ message: 'Forbidden' });
    res.json(task);
  } catch (err) { next(err); }
});

// Update
router.put('/:id', authenticate, async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    if (req.user.role !== 'admin' && !task.owner.equals(req.user._id)) return res.status(403).json({ message: 'Forbidden' });
    task.title = req.body.title ?? task.title;
    task.description = req.body.description ?? task.description;
    if (typeof req.body.completed === 'boolean') task.completed = req.body.completed;
    await task.save();
    res.json(task);
  } catch (err) { next(err); }
});

// Delete (only admin or owner)
router.delete('/:id', authenticate, async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    if (req.user.role !== 'admin' && !task.owner.equals(req.user._id)) return res.status(403).json({ message: 'Forbidden' });
    await task.remove();
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
});

module.exports = router;
