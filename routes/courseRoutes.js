const express = require('express');
const router = express.Router();
const { getCourses, createCourse ,updateCourse ,getCourseById, 
    deleteCourse} = require('../controllers/courseController.js');
const { protect } = require('../middleware/authMiddleware.js');

// Public route - anyone can see the courses
router.get('/', getCourses);

//require get course by id 
router.get('/:id', getCourseById);

// Private route - only logged-in users can create a course
router.post('/', protect, createCourse);

//private route to update course 
router.put('/:id', protect, updateCourse);

//delete course ->private route 
router.delete('/:id', protect, deleteCourse);


module.exports = router;

