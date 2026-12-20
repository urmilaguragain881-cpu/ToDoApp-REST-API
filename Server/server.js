const express = require('express');
const dotenv = require('dotenv');
const taskRoutes = require('./routes/taskRoutes');
const connectDB = require('./config/db');
const errorMiddleware = require('./middleware/errorMiddleware');
const authRoutes = require('./routes/authRoutes');
const authMiddleware = require('./middleware/auth');
const cors = require('cors');
dotenv.config();

const app = express();
const uiOrigin = process.env.UI_URL?.replace(/\/+$/, '');
app.use(cors({
    origin: uiOrigin
}));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Home route
app.get('/', (req, res) => {
    res.send('To-Do List REST API is running...');
});

// Task routes
app.use('/api/tasks', authMiddleware, taskRoutes);

// Auth routes
app.use('/api/auth', authRoutes);

// Error handling middleware
app.use(errorMiddleware);

// Port
const PORT = 5000;
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
        console.log(`http://localhost:${PORT}/`);
    });
});