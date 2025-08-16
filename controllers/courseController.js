const Course = require('../models/courseModel.js');

//get courses 
const getCourses = async(req,res) => {
    const courses = await Course.find({});
    res.status(200).json(courses);

};

//create courses 
const createCourse = async(req,res) => {
    const {title, description , price} = req.body ;

    if(!title || !description || price === undefined){
        res.status(400) ;
        throw new Error("Please provide all the required fields");
    }

    const course = await Course.create({
        title,
        description,
        price,
        instructor: req.user._id, //We get req.user from our 'protect' middleware
    });
    res.status(201).json(course);
};

//Update course -> PUT api/courses/:id -> private only to instructor

const updateCourse = async (req,res) => {
    const course = await Course.findById(req.params.id);

    if(!course){
        res.status(400);
        throw new Error('Course Not Found');
    }

    //it should only be allowed by instructor
    if(course.instructor.toString() != req.user.id){
        res.status(401); //Unauthorised
        throw new Error('User not authorized');

    }
    
    //if req is send by instructor
    const updatedCourse = await Course.findByIdAndUpdate(req.params.id,req.body, {
        new : true , // this return modified course
    }) ;
    res.status(200).json('updatedCourse');
};

//Get course By Id ->public access 
const getCourseById = async (req, res) => {
    const course = await Course.findById(req.params.id);

    if (course) {
        res.status(200).json(course);
    } else {
        res.status(404);
        throw new Error('Course not found');
    }
};

//Delete a course -> private
const deleteCourse = async (req, res) => {
    const course = await Course.findById(req.params.id);

    if (!course) {
        res.status(404);
        throw new Error('Course not found');
    }

    // Make sure the logged-in user is the course instructor
    if (course.instructor.toString() !== req.user.id) {
        res.status(401);
        throw new Error('User not authorized');
    }

    await Course.findByIdAndDelete(req.params.id);

    res.status(200).json({ id: req.params.id, message: 'Course removed' });
};



module.exports = {
    getCourses,
    createCourse,
    updateCourse,
    getCourseById, 
    deleteCourse,
};

