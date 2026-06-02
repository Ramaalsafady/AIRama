import Notification from "../models/Notification.js";

export const createNotification = async ({ userId, title, message, type }) => {
  try {
    const n = await Notification.create({
      userId,
      title,
      message,
      type
    });

    console.log("🔔 Notification created:", n._id);
  } catch (err) {
    console.error("❌ Notification error:", err.message);
  }
};

export const getUserNotifications = async(req,res)=>{
    try{
        const notifications = await Notification.find({
            userId:req.user.id
        }).sort({createdAt:-1})
        res.status(200).json(notifications)
    }catch(err){
        res.status(500).json({message:err.message})
    }
}

export const markAsRead = async(req,res)=>{
    try{
        const notification = await Notification.findById(req.params.id);
        if(!notification){
            return res.status(404).json({mesasage:"Notification not found"})
        }
        if(notification.userId.toString() !== req.user.id) {
            return res.status(401).json({message:"Not authorized"})
        }

        notification.isRead = true;
        await notification.save()
        res.status(200).json(notification)
    }catch(err){
        res.status(500).json({message:err.message})
    }
};

export const markAllAsRead = async(req,res)=>{
    try{
        await Notification.updateMany(
            {userId:req.user.id, isRead:false},
            {isRead:true}
        );
        res.status(200).json({message:"All Notifications marked as read"})
    }catch(err){
        res.status(500).json({message:err.message})
    }
}