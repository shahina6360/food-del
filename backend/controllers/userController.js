import UserModel from "../models/userModel.js"
import jwt from "jsonwebtoken"
import validator from "validator"
import  bcrypt  from 'bcrypt';
import { response } from "express";


//login user
const loginUser = async(req,res)=>{
    const {email,password} = req.body;
    try{
        const user = await UserModel.findOne({email});

        if(!user)
            {
                return res.json({success:false, message:"User doesn't exist"})
            }

        const isMatch = await bcrypt.compare(password, user.password);

        if(!isMatch){
            return res.json({success:false, message:"Invalid credentials"})

        }
        
        const token = createToken(user._id);
        return res.json({success:true,token})


    }
    catch(error)
    {
        console.log(res.json({success:false, message:"Error"}))

    }

}

const createToken = (id) => {
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is not defined in environment variables");
    }

    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '3d' });
};


//register user
const registerUser = async(req,res)=>{
    const {name,password,email} = req.body;
    try{
        //checking user is already exists
        const exists = await UserModel.findOne({email})
        if(exists)
            {
                return res.json({success:false, message:"User already exists"})

            }
            //validate email format and string password
            if(!validator.isEmail(email)){
                return res.json({success:false, message:"Please enter a valid email"})
            }

            if(password.length < 8){
                return res.json({success:false, message:"Please enter a strong password"})
            }
            
            //hashing user password
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password,salt);


            const newUser = new UserModel({
                name:name,
                email:email,
                password:hashedPassword

            })
          const user = await newUser.save();
          const token = createToken(user._id)

          res.json({success:true,token})

    }
    catch(error){
        console.error("Error during user registration:", error.message);
        res.status(500).json({ success: false, message: error.message });
    }

}

export {loginUser,registerUser}