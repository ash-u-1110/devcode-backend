const User = require('../models/UserModel.js');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


//Reusable function to generate a JWT
const generateToken = (id)=> {
    return jwt.sign({id} , process.env.JWT_SECRET , {
        expiresIn:'30d',
    });
};

//desc -> Register a new user 
//route POST  /api/users
//access -> Public

//Register a user 
const registerUser = async(request, response ) => {
    const {name , email , password} = request.body ;

    //1.Check if user already exist 
    const userExists = await User.findOne({email:email});

    if(userExists){
        response.status(400);//Bad request
        throw new Error('User already exists');
    }

    //2.Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password,salt);

    //3.Create the  user 
    const user = await User.create({
        name ,
        email,
        password : hashedPassword ,
    });

    if(user){
        response.status(201).json({
            _id: user.id,
            name : user.name,
            email: user.email,
            role:user.role,
        });
    }
    else{
        response(400);
        throw new Error('Invalid user data');
    }
};


//Login a user 
//desc -> Authenticate a user (Login)
//POST api/users/login
//access -> public 

const loginUser = async(req,res)=> {
    const {email,password} = req.body ;

    //1.Find user by email 
    const user = await User.findOne({email});

    //2.Check if user exists AND if password match 
    if(user && (await bcrypt.compare(password,user.password))){
        console.log("User is valid ")
        res.json({
            _id: user.id ,
            name:user.name,
            email:user.email,
            role:user.role,
            token:generateToken(user._id),

        });
    }
    else{
        res.status(401);
        throw new Error('Invalid email or password ');
    }
};


//export 
module.exports ={registerUser, loginUser};