const express = require('express');
const router = express.Router();
const User = require('../models/user');
const jwt = require('jsonwebtoken');

//signup route
router.post('/signup', async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const user = await User.create({ username, email, password });

        res.status(201).json({message: 'User created successfully',user: {
        username: user.username,
        email: user.email
    }
});
    } 
    catch (error) {
        console.error("SIGNUP ERROR:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

//login route
router.post('/login', async (req, res, next) => {
    try {
        const { identifier, password } = req.body;

        const user = await User.findOne({ 
            $or: [{ email: identifier }, { username: identifier }]
        }).select('+password');

        if (!user || !await user.comparePassword(password)) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign({ 
            id: user._id,
            email: user.email,
            username: user.username
        }, process.env.JWT_SECRET, { expiresIn: '1h' });

        res.json({
            token,
            user: { username: user.username }
        });
    } 
    catch (error) {
        next(error);
    }
});

module.exports = router;
