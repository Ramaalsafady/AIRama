import Image from "../models/Image.js"
import { createNotification } from "./notificationController.js";


export const getUserImages = async(req,res)=>{
    try{
        const images = await Image.find({userId:req.user.id}).sort({createdAt:-1})
        res.status(200).json(images)
    }catch(err){
        res.status(500).json({message:err.message})
    }
}

export const getPublicImages = async(req,res)=>{
    try{
        const images = await Image.find({isPublic:true}).sort({createdAt:-1})
        res.status(200).json(images)
    }catch(err){
        res.status(500).json({message:err.message})
    }
}

export const togglePublic = async(req,res)=>{
    try{
        const image = await Image.findById(req.params.id)
        if(!image){
            return res.status(404).json({message:"Image not found"})
        }

        if(!req.user){
            return res.status(401).json({message:"User not found"})
        }

        if(image.userId.toString() !== req.user.id){
            return res.status(401).json({message:"User not authorized"})
        }

        image.isPublic = !image.isPublic;
        await image.save()

        await createNotification({
  userId: req.user.id,
  title: image.isPublic ? "Image Published" : "Image Hidden",
  message: image.isPublic
    ? "Your image is now public."
    : "Your image is now private.",
  type: "info"
});
        res.status(200).json(image)
    }catch(err){
        res.status(500).json({message:err.message})
    }
}

export const deleteImage = async(req,res)=>{
    try{
        const image = await Image.findById(req.params.id)

        if(!image){
            return res.status(404).json({message:"Image not found"})
        }

        if(!req.user){
            return res.status(401).json({message:"User not found"})
        }

        if(image.userId.toString() !== req.user.id){
             return res.status(401).json({message:"User not authorized"})
        }

        await image.deleteOne();

        await createNotification({
            userId:req.user.id,
            title:"Image Deleted",
            message:"Your image has been deleted.",
            type:"warning"
        })

        res.status(200).json({id:req.params.id})
    }catch(err){
        res.status(500).json({message:err.message})
    }
}