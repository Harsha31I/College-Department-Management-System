
const express = require('express');
const router = express.Router();

const User = require('./models/User');
const bcrypt = require('bcryptjs');

router.post('/', async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        if (!name || !email || !password || !role) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const existingUser = await User.findOne({
            email: email.toLowerCase()
        });

        if (existingUser) {
            return res.status(409).json({
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name: name,
            email: email.toLowerCase(),
            password: hashedPassword,
            role: role
        });

        await newUser.save();

        res.status(201).json({
            message: "User Registered Successfully"
        });
    }
    catch (err) {
        res.status(500).json({
            message: "Registration Failed"
        });
    }
});

module.exports = router;
