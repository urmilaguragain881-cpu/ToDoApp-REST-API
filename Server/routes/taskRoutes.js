const express = require('express');
const Task = require('../models/Task');

const router = express.Router();

// CREATE TASKS (POST)
router.post('/', async (req, res, next) => {
    try {
        const tasksData = req.body;

        if (Array.isArray(tasksData)) {
            if (tasksData.length === 0) {
                return res.status(400).json({
                    message: 'Please provide at least one task'
                });
            }

            for (const task of tasksData) {
                if (!task.title || !task.title.trim()) {
                    return res.status(400).json({
                        message: 'Task title is required'
                    });
                }
            }

            const tasks = await Task.insertMany(tasksData);

            return res.status(201).json({
                message: 'Tasks created successfully',
            });
        }

        if (!tasksData.title || !tasksData.title.trim()) {
            return res.status(400).json({
                message: 'Task title is required'
            });
        }

        const task = await Task.create(tasksData);

        res.status(201).json({
            message: 'Task created successfully',
        });

    } catch (error) {
        next(error);
    }
});

// GET ALL TASKS (with isActive filter)
router.get('/', async (req, res, next) => {
    try {
        const filter = {};

        if (req.query.isActive !== undefined) {
            if (!['true', 'false'].includes(req.query.isActive)) {
                return res.status(400).json({
                    message: 'isActive must be true or false'
                });
            }

            filter.isActive = req.query.isActive === 'true';
        }

        const tasks = await Task.find(filter);

        res.status(200).json(tasks);

    } catch (error) {
        next(error);
    }
});

// GET TASK by ID (GET)
router.get('/:id', async (req, res, next) => {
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
});

// UPDATE TASK (PUT)
router.put('/:id', async (req, res, next) => {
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
});

// DELETE TASK (DELETE)
router.delete('/:id', async (req, res, next) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.status(200).json({
            message: 'Task deleted successfully',
        });

    } catch (error) {
        next(error);
    }
});

// EXPORT ROUTER
module.exports = router;
