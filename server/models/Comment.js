import mongoose from "mongoose"

const commentSchema = new mongoose.Schema({
    image:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
        index:true
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    text:{
        type:String,
        required:true,
        trim:true,
        minLength:1,
        maxLength:100
    }
},


{
    timestamps:true
}
);

export default mongoose.model("Comment" , commentSchema)