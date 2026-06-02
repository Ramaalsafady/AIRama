import { motion } from 'framer-motion';
import { Download, Share2, Trash2, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from "react-router-dom";
const ImageCard = ({ image, onTogglePublic, onDelete }) => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const isOwner = user && user._id === image.userId;

    const handleDownload = async () => {
        try {
            const response = await fetch(image.url);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `ai-generated-${image._id}.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (error) {
            console.error('Download failed:', error);
        }
    };

    return (
        <motion.div
         onClick={() => navigate(`/comments/${image._id}`)}
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="group relative  rounded-xl overflow-hidden shadow-lg bg-white"
        >
           <img
  src={image.url}
  alt={image.prompt}
 
  className="w-full h-auto object-cover aspect-square transition-transform
   duration-300 group-hover:scale-105 cursor-pointer"
  loading="lazy"
/>
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 
            transition-opacity duration-300 flex flex-col justify-between p-4">
                <div className="flex justify-end space-x-2">
                    {isOwner && (
                        <>
                            <button
                                onClick={(e) => {
    e.stopPropagation();
    onTogglePublic(image._id);
  }}
                                className="p-2 bg-white/20 backdrop-blur-sm rounded-full
                                 hover:bg-white/40 text-white transition-colors"
                                title={image.isPublic ? "Make Private" : "Make Public"}
                            >
                                {image.isPublic ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                            </button>
                            <button
                                onClick={() => onDelete(image._id)}
                                className="p-2 bg-red-500/80 backdrop-blur-sm rounded-full
                                 hover:bg-red-600 text-white transition-colors"
                                title="Delete"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </>
                    )}
                </div>
                <div>
                    <p className="text-white text-sm font-medium line-clamp-2 mb-2">{image.prompt}</p>
                    <div className="flex justify-between items-center">
                        <span className="text-white/60 text-xs">{new Date(image.createdAt).toLocaleDateString()}</span>
                        <button
                            onClick={handleDownload}
                            className="p-2 bg-white/20 backdrop-blur-sm rounded-full
                             hover:bg-white/40 text-white transition-colors"
                            title="Download"
                        >
                            <Download className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default ImageCard;
