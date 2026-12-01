const mongoose = require('mongoose');

const HODSchema = new mongoose.Schema({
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
        default: 'Head of Department'
    }
});

module.exports = mongoose.model('HOD', HODSchema);
