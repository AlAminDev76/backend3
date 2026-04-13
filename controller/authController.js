const User = require('../models/authModel')
const authController = (req,res)=>{
    
    const {username,email,password}=req.body
    new User({
        username:username,
        email:email,
        password:password
    }).save();

    res.status(201).send("User Created")
}

module.exports={authController,}