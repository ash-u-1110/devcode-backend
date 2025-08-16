const mongoose = require('mongoose');

const courseSchema = mongoose.Schema(
    {
        title:{
            type:String,
            required:true ,
        },
        description:{
            type:String,
            required:true,
        },
        instructor:{
            type:mongoose.Schema.Types.ObjectId,
            required:true,
            ref:'User', //creates a relationship between the User Model 
        },
        price:{
            type:Number,
            required:true,
            default:0,
        },
    },
    {
        timestamps:true ,
    }
);

const Course = mongoose.model('Course',courseSchema);
module.exports = Course ;