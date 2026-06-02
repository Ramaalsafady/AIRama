import Comment from "../models/Comment.js"
import Image from "../models/Image.js"

export const getCommentsByImage = async(req,res)=>{
    const {imageId} = req.params

    const comments = await Comment.find({image:imageId})
    .populate("user" , "name avatar")
    .sort({createdAt:-1})
    res.json(comments)
}

export const createComment = async(req,res)=>{
    const {imageId} = req.params
    const {text} = req.body;

    if(!text || !text.trim()){
        return res.status(400).json({message:"Comment text is required"})
    }

    const imageExists = await Image.findById(imageId)
    if(!imageExists){
        return res.status(404).json({message:"Image not found"})
    }

    const comment = await Comment.create({
        image:imageId,
        user:req.user._id,
        text
    });
    const populatedComment = await comment.populate("user" , "name avatar")
    res.status(201).json(populatedComment)
}

export const deleteComment = async(req,res)=>{
    const comment = await Comment.findById(req.params.id)
    if(!comment){
        return res.status(404).json({message:"Comment not found"})
    }
    if(comment.user.toString() !== req.user._id.toString()){
        return res.status(403).json({message:"Not authorized"})
    }
    await comment.deleteOne();
    res.json({message:"Comment removed"})
}