const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
    courseName: {
        type: String,
        required: true
    },

    courseCode: {
        type: String,
        required: true,
        unique: true
    },

    department: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Department',
        required: true
    },

    credits: {
        type: Number,
        required: true
    },

    description: {
        type: String
    }
});

module.exports = mongoose.model('Course', CourseSchema);
