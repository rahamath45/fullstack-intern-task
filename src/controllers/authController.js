import User from "../models/User.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export const Register = async(req,res)=>{
  try{
       const { email,name,password} = req.body;
       const  user = await User.findOne({email});
       if(user){
        return res.status(400),json({
            status:"error",
            message:"user already exists with email"
        })
       }
       const hashedpass = await bcrypt.hash(password,10);

       await User.create({name,email,password:hashedpass});

       res.status(200).json({
          message:"User registered successfully"
       })
  }
  catch(err){
      console.log(err)
  }
}

export const Login =async (req,res)=>{
   const { email,password} = req.body;
    const  user = await User.findOne({email});
       if(!user){
        return res.status(400),json({
            status:"error",
            message:"Invalid email"
        })
       }
       const match = await bcrypt.compare(password,user.password);
       if(!match){
        return res.status(400).json({
            message:"wrong password"
        })
       }
       const token = jwt.sign({id:user._id},process.env.JWT_AUTH_SECRET_KEY);
        res.status(200).json({
             token
        })
}