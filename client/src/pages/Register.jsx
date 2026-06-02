import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Register = () => {
  const [name , setName] = useState("")
  const [email , setEmail] = useState("")
  const [password , setPassword] = useState("")
  const [error,setError] = useState("")
  const {register} = useAuth()
  const nav = useNavigate()

  const handleSubmit = async(e)=>{
    e.preventDefault()
    try{
      await register(name , email , password)
      nav("/")
    }catch(err){
      setError(err.response?.data?.message || "")
    }
  }

  return (
    <div className='min-h-[calc(110vh-4rem)]
    flex items-center justify-center bg-gray-50 p-4'>

      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}
      className='bg-white/90 rounded-2xl p-8 shadow-xl
      w-full max-w-md border border-white/40'>
        
        <h2 className='text-3xl font-bold text-gray-800 mb-6 text-center'>
          Create Account
        </h2>

        {error && (
          <div className='bg-red-500/20 text-red-700 p-3 rounded-lg mb-4 text-center'>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className='space-y-4'>
          
          <div>
            <label className='block text-gray-700 text-sm font-medium mb-1'>Name</label>
            <input 
              type='text'
              value={name}
              onChange={(e)=> setName(e.target.value)}
              className='w-full bg-white border border-gray-300 
              rounded-lg px-4 py-2 text-gray-900 placeholder-gray-400 
              focus:outline-none focus:ring-2 focus:ring-indigo-400'
              placeholder='Enter your name'
              required
            />
          </div>

          <div>
            <label className='block text-gray-700 text-sm font-medium mb-1'>Email</label>
            <input 
              type='email'
              value={email}
              onChange={(e)=> setEmail(e.target.value)}
              className='w-full bg-white border border-gray-300 
              rounded-lg px-4 py-2 text-gray-900 placeholder-gray-400 
              focus:outline-none focus:ring-2 focus:ring-indigo-400'
              placeholder='Enter your email'
              required
            />
          </div>

          <div>
            <label className='block text-gray-700 text-sm font-medium mb-1'>Password</label>
            <input 
              type='password'
              value={password}
              onChange={(e)=> setPassword(e.target.value)}
              className='w-full bg-white border border-gray-300 
              rounded-lg px-4 py-2 text-gray-900 placeholder-gray-400 
              focus:outline-none focus:ring-2 focus:ring-indigo-400'
              placeholder='Enter your password'
              required
            />
          </div>

          <button 
            type='submit'
            className='w-full bg-indigo-600 text-white font-bold py-3 
            rounded-lg hover:bg-indigo-700 transition-colors shadow-lg mt-6'
          >
            Sign Up
          </button>

        </form>

        <p className='text-gray-700 text-center mt-6 text-sm'>
          Already have an account?{' '}
          <Link to="/login" className='text-indigo-700 font-medium hover:underline'>
            Sign in
          </Link>
        </p>

      </motion.div>
    </div>
  )
};

export default Register;