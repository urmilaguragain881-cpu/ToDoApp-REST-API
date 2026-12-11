const express = require('express');
const dotenv = require('dotenv');
const taskRoutes = require('./routes/taskRoutes');
const connectDB = require('./config/db');
const errorMiddleware = require('./middleware/errorMiddleware');
dotenv.config();

const app = express();

// Middleware
app.use(errorMiddleware);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Home route
app.get('/', (req, res) => {
    res.send('To-Do List REST API is running...');
});

// Task routes
app.use('/api/tasks', taskRoutes);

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