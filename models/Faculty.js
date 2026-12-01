
const mongoose = require('mongoose');

const FacultySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },

    department: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Department',
        required: true
    },

    designation: {
        type: String,
        required: true
    },

    qualification: {
        type: String
    }
});

module.exports = mongoose.model('Faculty', FacultySchema);
