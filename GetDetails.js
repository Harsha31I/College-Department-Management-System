
const express = require('express');
const router = express.Router();

const Department = require('./models/Department');
const HOD = require('./models/HOD');
const Faculty = require('./models/Faculty');
const Course = require('./models/Course');

const { verifyToken } = require('./QuthMiddleware');

router.get('/departments', verifyToken, async (req, res) => {
    try {
        const departments = await Department.find();

        res.status(200).json({
            message: "Department Details Retrieved",
            departments
        });
    }
    catch (err) {
        res.status(500).json({
            message: "Error retrieving departments"
        });
    }
});

router.post('/departments', verifyToken, async (req, res) => {
    try {
        const department = new Department(req.body);
        await department.save();

        res.status(201).json({
            message: 'Department Added Successfully',
            department
        });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.put('/departments/:id', verifyToken, async (req, res) => {
    try {
        const department = await Department.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!department) {
            return res.status(404).json({ message: 'Department Not Found' });
        }

        res.json({
            message: 'Department Updated Successfully',
            department
        });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.delete('/departments/:id', verifyToken, async (req, res) => {
    try {
        const department = await Department.findByIdAndDelete(req.params.id);

        if (!department) {
            return res.status(404).json({
                message: 'Department Not Found'
            });
        }

        res.json({
            message: 'Department Deleted Successfully',
            department
        });
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

router.get('/hods', verifyToken, async (req, res) => {
    try {
        const hods = await HOD.find().populate('department');

        res.status(200).json({
            message: "HOD Details Retrieved",
            hods
        });
    }
    catch (err) {
        res.status(500).json({
            message: "Error retrieving HOD details"
        });
    }
});

router.post('/hods', verifyToken, async (req, res) => {
    try {
        const hod = new HOD(req.body);
        await hod.save();

        res.status(201).json({
            message: 'HOD Added Successfully',
            hod
        });
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

router.put('/hods/:id', verifyToken, async (req, res) => {
    try {
        const hod = await HOD.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!hod) {
            return res.status(404).json({
                message: 'HOD Not Found'
            });
        }

        res.json({
            message: 'HOD Updated Successfully',
            hod
        });
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

router.delete('/hods/:id', verifyToken, async (req, res) => {
    try {
        const hod = await HOD.findByIdAndDelete(req.params.id);

        if (!hod) {
            return res.status(404).json({
                message: 'HOD Not Found'
            });
        }

        res.json({
            message: 'HOD Deleted Successfully',
            hod
        });
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

router.get('/faculty', verifyToken, async (req, res) => {
    try {
        const faculty = await Faculty.find().populate('department');

        res.status(200).json({
            message: "Faculty Details Retrieved",
            faculty
        });
    }
    catch (err) {
        res.status(500).json({
            message: "Error retrieving faculty details"
        });
    }
});

router.post('/faculty', verifyToken, async (req, res) => {
    try {
        const faculty = new Faculty(req.body);
        await faculty.save();

        res.status(201).json({
            message: 'Faculty Added Successfully',
            faculty
        });
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

router.put('/faculty/:id', verifyToken, async (req, res) => {
    try {
        const faculty = await Faculty.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!faculty) {
            return res.status(404).json({
                message: 'Faculty Not Found'
            });
        }

        res.json({
            message: 'Faculty Updated Successfully',
            faculty
        });
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

router.delete('/faculty/:id', verifyToken, async (req, res) => {
    try {
        const faculty = await Faculty.findByIdAndDelete(req.params.id);

        if (!faculty) {
            return res.status(404).json({
                message: 'Faculty Not Found'
            });
        }

        res.json({
            message: 'Faculty Deleted Successfully',
            faculty
        });
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

router.get('/courses', verifyToken, async (req, res) => {
    try {
        const courses = await Course.find().populate('department');

        res.status(200).json({
            message: "Course Details Retrieved",
            courses
        });
    }
    catch (err) {
        res.status(500).json({
            message: "Error retrieving course details"
        });
    }
});

router.post('/courses', verifyToken, async (req, res) => {
    try {
        const course = new Course(req.body);
        await course.save();

        res.status(201).json({
            message: 'Course Added Successfully',
            course
        });
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

router.put('/courses/:id', verifyToken, async (req, res) => {
    try {
        const course = await Course.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!course) {
            return res.status(404).json({
                message: 'Course Not Found'
            });
        }

        res.json({
            message: 'Course Updated Successfully',
            course
        });
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

router.delete('/courses/:id', verifyToken, async (req, res) => {
    try {
        const course = await Course.findByIdAndDelete(req.params.id);

        if (!course) {
            return res.status(404).json({
                message: 'Course Not Found'
            });
        }

        res.json({
            message: 'Course Deleted Successfully',
            course
        });
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
