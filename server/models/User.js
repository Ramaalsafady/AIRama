import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:[true, "please add a name"]
    },
    email:{
        type:String,
        required:[true,"Plesae add an email"],
        unique:true,
        match:[
              /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            'Please add a valid email'
        ]
    },
    password:{
        type:String,
        required:[true,"Please add a password"],
        minLength:6,
        select:false
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
})

const User = mongoose.model("User", userSchema);

export default User;