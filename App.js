require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const app = express();

const GetDetails = require('./GetDetails');
const Login = require('./Login');
const Register = require('./Register');

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        message: "College Department Management System"
    });
});

app.use('/details', GetDetails);
app.use('/login', Login);
app.use('/register', Register);

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected");

    app.listen(4000, () => {
        console.log("Server is running at 4000 port");
    });
})
.catch((err) => {
    console.log("Database Connection Failed", err);
});
