import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Send, MessageCircle } from "lucide-react";
import axios from "../api/axios";

const ImageComments = () => {
    const {id} = useParams();
    const [comments,setComments]= useState([])
    const [text , setText] = useState("")
    const [loading , setLoading] = useState(true)

    useEffect(()=>{
        fetchComments()
    },[id])

    const fetchComments = async()=>{
        const {data} = await axios.get(`/comments/${id}`);
        setComments(data)
        setLoading(false)
    }

    const submitHandler = async(e)=>{
        e.preventDefault();
        if(!text.trim()) return;
        const {data} = await axios.post(`/comments/${id}` , {text})
        setComments((prev)=> [data, ...prev]);
        setText('')
    }
  return (
    <div className="pt-34 max-w-3xl mx-auto px-4 py-10">
        <div className="flex items-center gap-2 mb-6">
            <MessageCircle size={22} />
            <h2 className="text-xl font-semibold">Comments</h2>

        </div>

        <motion.form onSubmit={submitHandler} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}
        className="mb-8">
            <textarea value={text} onChange={(e)=> setText(e.target.value)}
            placeholder="Write a comment..." className="w-full min-h-[90px] p-3 border rounded-md 
            resize-none focus:outline-none focus:ring" />

            <div className="flex justify-end mt-2">
                <button className="flex items-center gap-2 px-4 py-2
                 border rounded-md hover:bg-gray-100 transition">
                    <Send size={16} />
                    Post

                </button>

            </div>

        </motion.form>

        <div className="space-y-6">
            {loading &&<p className="text-sm text-gray-500">Loading Comments...</p>}

            <AnimatePresence>
                {comments.map((comment)=>(
                    <motion.div key={comment._id} initial={{opacity:0,y:15}} animate={{opacity:1,y:0}}
                    exit={{opacity:0}} transition={{duration:0.25}}
                    className="flex gap-4">

                        <img src={comment.user.avatar || "https://p7.hiclipart.com/preview/722/101/213/computer-icons-user-profile-circle-abstract.jpg"} 
                        className="w-11 h-11 rounded-full object-cover border"/>

                        <div className="flex-1"> 
                            <div className="flex items-center gap-2">
                                <span className="font-medium">
                                    {comment.user.name}

                                </span>
                                <span className="text-xs text-gray-500">
                                    {new Date(comment.createdAt).toLocaleString()}

                                </span>

                            </div>
                            <p className="mt-1 text-gray-800 leading-relaxed">
                                {comment.text}

                            </p>

                        </div>

                    </motion.div>
                ))}
            </AnimatePresence>

        </div>

    </div>
  )
};

export default ImageComments;