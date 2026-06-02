import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axiosInstance from '../api/axios';
import ImageCard from '../components/ImageCard';
import { Loader2 } from 'lucide-react';

const MyImages = () => {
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
  }

  const handleTogglePublic = async(id)=>{
    try{
      const {data} = await axiosInstance.put(`/images/${id}/public`)
      setImages(images.map(img => img._id === id ? {...img,isPublic:data.isPublic} : img))
    }catch(err){
       console.error(err)

    }
  }
  const handleDelete = async(id)=>{
    if(window.confirm("Are you sure you want to delete this image?")){
      try{
        await axiosInstance.delete(`/images/${id}`)
        setImages(images.filter(img => img._id !== id))
      }catch(err){
        console.error(err)
      }
    }
  };
  if(loading){
    return(
      <div className='flex justify-center items-center min-h-[50vh]'>
        <Loader2 className='w-8 h-8 animate-spin text-indigo-600' />

      </div>
    )
  }
  return (
    <div className='max-w-7xl mx-auto p-6'>
      <h1 className='text-3xl font-bold text-gray-900 mb-8'>My Collection</h1>
      {images.length === 0 ? (
        <div className='text-center py-20 bg-white rounded-2xl shadow-sm'>
          <p>No Images generated yet.</p>

          </div>
      ):(
        <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6'>
          <AnimatePresence>
            {images.map((image)=>(
              <ImageCard key={image._id} image={image} onTogglePublic={handleTogglePublic}
              onDelete={handleDelete}/>
            ))}
          </AnimatePresence>

          </div>
      )}

    </div>
  )
};

export default MyImages;