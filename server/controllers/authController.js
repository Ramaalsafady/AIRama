import User from "../models/User.js"
import jwt from "jsonwebtoken"
import  bcrypt  from "bcrypt"



const generateToken = (id)=>{
    return jwt.sign({id}, process.env.JWT_SECRET,{
        expiresIn:"7d",
    });
}


export const registerUser = async(req,res)=>{
    const {name , email , password} = req.body

    try{
        const userExists = await User.findOne({email})
        if(userExists){
            return res.status(400).json({message:"User already exists"})
        }

        const salt = await bcrypt.genSalt(10) 
        const hashedPassword =await bcrypt.hash(password , salt);

        const user = await User.create({
            name ,
            email,
            password:hashedPassword,
        });
        if(user){
            const token = generateToken(user._id);
            res.cookie("token" , token,{
                httpOnly:true,
                secure:false,
                sameSite:"Lax",
                maxAge:7 * 24 * 60 * 60 * 1000,
            });
            res.status(201).json({
                _id:user._id,
                name:user.name,
                email:user.email,
            });
        }else{
            res.status(400).json({message:"Invalid user data"})
        }
    }catch(err){
        res.status(500).json({message:err.message})
    }
}

export const loginUser = async(req,res)=>{
    const {email,password} = req.body;
    try{
        const user = await User.findOne({email}).select("+password")

        if(user && (await bcrypt.compare(password,user.password))){
            const token = generateToken(user._id);
            res.cookie("token" , token,{
                httpOnly:true,
                secure:false,
                sameSite:"Lax",
                maxAge:7*24*60*60*1000,
            });
            res.json({
                _id:user._id,
                name:user.name,
                email:user.email,
            });
        }else{
            res.status(401).json({message:"Invalid credentials"})
        }
    }catch(err){
        res.status(500).json({message:err.message})
    }
};

export const logoutUser = (req,res)=>{
    res.cookie("token", "" , {
        httpOnly:true,
        secure:false,
        sameSite:"Lax",
        expires:new Date(0),
    });
    res.status(200).json({message:"Logged out successfully"})

};


export const getMe = async(req,res)=>{
    res.status(200).json(req.user)
}

