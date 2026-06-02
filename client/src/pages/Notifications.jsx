import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axiosInstance from "../api/axios";
import {
  Bell,
  Check,
  Loader2,
  AlertCircle,
  Info
} from "lucide-react";

const Notifications = () => {

    const [notifications , setNotifications] = useState([])
    const [loading , setLoading] = useState(true)

    useEffect(()=>{
        fetchNotifications()
    },[])

    const fetchNotifications = async()=>{
        try{
            const {data} = await axiosInstance.get("/notifications")
            setNotifications(data)
        }catch(err){
            console.error(err)
        }finally{
            setLoading(false)
        }
    }

    const markAsRead = async(id)=>{
        await axiosInstance.put(`/notifications/${id}/read`)
        setNotifications(
            notifications.map(n=>
                n._id === id ? {...n , isRead:true} : n
            )
        )
    }

    const markAllAsRead = async()=>{
        await axiosInstance.put("/notifications/read-all")
        setNotifications(
            notifications.map(n => ({...n,isRead:true}))
        )
    }
    if(loading){
        return(
            <div className="flex justify-center items-center min-h-[60vh]">
                <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
            </div>
        )
    }
  return (
    <div className="min-h-screen bg-gray-50 pt-28 px-4">
        <div className="max-w-4xl mx-auto">
            <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}
            className="flex justify-between items-center mb-10">
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                    <Bell className="text-indigo-600" />
                    Notifications
                </h1>

                <button onClick={markAllAsRead} className="px-4 py-2 rounded-lg bg-indigo-600 text-white
                 hover:bg-indigo-700 transition">
                    Mark all as read
                </button>

            </motion.div>

            <AnimatePresence>
                {notifications.length === 0 ? (
                    <motion.div initial={{opacity:0}} animate={{opacity:1}}
                    className="bg-white rounded-2xl shadow-sm p-20 text-center">
                        <p>No Notifications yet.</p>

                    </motion.div>
                ) : (
                    notifications.map(notification =>(
                        <motion.div key={notification._id} initial={{opacity:0,y:15}}
                        animate={{opacity:1,y:0}}
                        exit={{opacity:0}}
                        className={`bg-white border rounded-2xl shadow-sm p-6 mb-4 flex gap-4 
                        ${!notification.isRead ? "border-indigo-500" : "opacity-70"}`}>
                            <div className="mt-1">
                                {notification.type === "success" && <Check />}
                                {notification.type === "warning" && <AlertCircle />}
                                {notification.type === "info" && <Info />}

                            </div>
                            <div className="flex-1">
                                <h3 className="font-semibold text-gray-900">
                                    {notification.title}
                                </h3>

                                <p className="text-gray-600 text-sm mt-1">
                                    {notification.message}
                                </p>
                                <p className="text-xs text-gray-400 mt-2">
                                    {new Date(notification.createdAt).toLocaleString()}
                                </p>

                            </div>

                            {!notification.isRead &&(
                                <button onClick={()=> markAsRead(notification._id)}
                                className="text-sm text-indigo-600 hover:underline">
                                    Mark as read

                                </button>
                            )}

                        </motion.div>
                    ))
                )}
            </AnimatePresence>

        </div>

    </div>
  )
};

export default Notifications;