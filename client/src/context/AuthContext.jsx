import { createContext, useState, useEffect, useContext } from 'react';
import axiosInstance from '../api/axios';


const AuthContext = createContext()

export const useAuth = ()=> useContext(AuthContext)

export const AuthProvider = ({children})=>{
    const [user , setUser] = useState(null)
    const [loading , setLoading] = useState(true)

    useEffect(()=>{
        const checkUser = async()=>{
            try{
                const {data} = await axiosInstance.get("/auth/me")
                setUser(data)
            }catch(err){
                setUser(null)
            }finally{
                setLoading(false)
            }
        };
        checkUser()
    },[])

    const login = async (email,password)=>{
        const {data} = await axiosInstance.post("/auth/login" , {email,password})  ;
        setUser(data)
        return data
    }

    const register = async(name, email , password)=>{
         const {data} = await axiosInstance.post("/auth/register" , {name , email,password})  ;
          setUser(data)
        return data

    };

    const logout = async()=>{
        await axiosInstance.post("/auth/logout")
        setUser(null)
    };
    return(
        <AuthContext.Provider value={{user , login , register , logout , loading}}>
             {!loading && children}

        </AuthContext.Provider>
    )
}