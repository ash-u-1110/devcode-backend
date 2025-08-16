const jwt = require('jsonwebtoken');
const User = require('../models/UserModel.js');

//protect is my middleware 
const protect = async (req,res,next)=>{
    let token ;

    //check if the token is in the header and is the Bearer token
    if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')){
        try{
            //1.Get the token from the header 
            token = req.headers.authorization.split(' ')[1];

            //2.Verify the token using our secret key 
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            //3.Get the user data from DB and attach it to req object 
            //exclude password also 
            req.user = await User.findById(decoded.id).select("-password");

            //4.Move on to next function 
            next();
        }
        catch(error){
            console.error(error);
            res.status(401); //Unauthorised
            throw new Error('Not authorized , token failed ');
        }
    }  
    if(!token){
        res.status(401);
        throw new Error('Not authorised , no token');
    }
};

module.exports = {protect};