const Task = require('../models/Task');

// CREATE a new task
const createTask = async (req, res, next) => {
    try {
        const { title, description, isCompleted, dueDate } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: 'Task title is required'
            });
        }

        const task = await Task.create({
            title,
            description,
            isCompleted,
            dueDate
        });

        res.status(201).json({
            message: 'Task created successfully',
            task
        });
    } catch (error) {
        next(error);
    }
};

// READ all tasks
const getAllTasks = async (req, res, next) => {
    try {
        const filter = {};

        if (req.query.completed !== undefined) {
            if (!['true', 'false'].includes(req.query.completed)) {
                return res.status(400).json({
                    message: 'Completed must be true or false'
                });
            }

            filter.isCompleted = req.query.completed === 'true';
        }

        const tasks = await Task.find(filter);

        res.status(200).json(tasks);
    } catch (error) {
        next(error);
    }
};

// READ one task by ID
const getTaskById = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.status(200).json(task);
    } catch (error) {
        next(error);
    }
};

// UPDATE a task
const updateTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.status(200).json({
            message: 'Task updated successfully',
            task
        });
    } catch (error) {
        next(error);
    }
};

// DELETE a task
const deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.status(200).json({
            message: 'Task deleted successfully',
            task
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask
};
