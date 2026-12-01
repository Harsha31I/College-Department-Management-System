const mongoose = require('mongoose');

const DepartmentSchema = new mongoose.Schema({
    departmentName: {
        type: String,
        required: true
    },

    departmentCode: {
        type: String,
        required: true,
        unique: true
    },

    description: {
        type: String
    }
});

module.exports = mongoose.model('Department', DepartmentSchema);
