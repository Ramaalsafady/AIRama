import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axiosInstance from "../api/axios";
import { Loader2, Images, Globe, Lock } from "lucide-react";
import ImageCard from "../components/ImageCard";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Profile = () => {
    const {user} = useAuth()
    const navigate = useNavigate()
    const [images , setImages] = useState([])
    const [loading , setLoading] = useState(true)

    useEffect(()=>{
        fetchImages()
    },[])
    const fetchImages = async()=>{
        try{
            const {data} = await axiosInstance.get("/images/user")
            setImages(data)
        }catch(err){
            console.error(err)
        }finally{
            setLoading(false)
        }
    };

    const totalImages = images.length;
    const publicImages = images.filter(img => img.isPublic).length;
    const privateImages = totalImages - publicImages;

    if(loading){
        return(
            <div className="flex justify-center items-center min-h-[60vh] ">
                <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />

            </div>
        )
    }
  return (
    <div className="min-h-screen bg-gray-50 pt-28 px-4">
        <div className="max-w-7xl mx-auto space-y-16">

            <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}
            className="bg-white rounded-3xl border shadow-sm p-10">
                <h1 className="text-4xl font-bold text-gray-900 mb-2">
                    {user?.name}
                </h1>
                <p className="text-gray-500 mb-4">
                    {user?.email}
                </p>
                <p className="text-sm text-gray-400">
                    Member since{new Date(user.createdAt).toLocaleDateString()}
                </p>

            </motion.div>

            <motion.div initial={{opacity:0}} animate={{opacity:1}} className="grid 
            grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                icon={<Images />}
                label="Total Images"
                value={totalImages}
                />

                <StatCard
                icon={<Globe />}
                label="Public Images"
                value={publicImages}
                />

                <StatCard
                icon={<Lock />}
                label="Private Images"
                value={privateImages}
                 />

            </motion.div>

            <motion.div initial={{opacity:0}} animate={{opacity:1}}>
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-semibold text-gray-900">
                        Latest Images

                    </h2>

                    <button onClick={()=> navigate("/my-images")}
                        className="px-4 py-2 rounded-lg bg-indigo-600 txt-white
                         hover:bg-indigo-700 transition">
                            View All

                    </button>

                </div>

                {images.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-2xl border shadow-sm">
                        <p>No Images yet.</p>
                    </div>
                ):(
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        <AnimatePresence>
                            {images.slice(0,8).map(image => (
                                <ImageCard key={image._id}  image={image}/>
                            ))}
                        </AnimatePresence>

                    </div>
                )}

            </motion.div>

        </div>

    </div>
  )
};

export default Profile;


const StatCard = ({icon , label , value}) => (
    <motion.div whileHover={{y:-5}}
    className="bg-white border rounded-2xl shadow-sm p-6 flex items-center gap-4">
        <div className="p-3 rounded-xl bg-indigo-100 text-indigo-600">
            {icon}
        </div>
        <div>
            <p className="text-sm text-gray-500">{label}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>

    </motion.div>
)