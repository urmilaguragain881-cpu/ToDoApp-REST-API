const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    title: {
    type: String,
    required: [true, 'Task title is required'],
    trim: true,
    maxlength: [100, 'Task title cannot exceed 100 characters']
},

    isActive: {
        type: Boolean,
        default: true
    },

    description: {
        type: String,
        default: ''
    },

    isCompleted: {
        type: Boolean,
        default: false
    },

    dueDate: {
        type: Date
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Task', taskSchema);