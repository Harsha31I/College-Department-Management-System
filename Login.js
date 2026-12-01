
const express = require('express');
const router = express.Router();

const User = require('./models/User');
const bcrypt = require('bcryptjs');
const { generateToken } = require('./QuthMiddleware');

router.post('/', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and Password are required"
            });
        }

        const user = await User.findOne({
            email: email.toLowerCase()
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid Password"
            });
        }

        const token = await generateToken(
            user._id,
            user.name,
            user.role
        );

        res.status(200).json({
            message: "Login Successful",
            token: token
        });
    }
    catch (err) {
        res.status(500).json({
            message: "Login Failed"
        });
    }
});

module.exports = router;
