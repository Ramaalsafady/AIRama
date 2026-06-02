import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "");
    }
  };

  return (
    <div className="min-h-[calc(110vh-4rem)] 
    flex items-center justify-center bg-gray-50 p-4">


      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-10 shadow-lg w-full max-w-md border border-gray-200"
      >

        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Welcome Back
        </h2>

      
        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-center border border-red-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

     
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2 
              text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 
              focus:ring-indigo-400"
              placeholder="Enter your email"
              required
            />
          </div>

        
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2 
              text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 
              focus:ring-indigo-400"
              placeholder="Enter your password"
              required
            />
          </div>

     
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white font-bold py-3 
            rounded-lg hover:bg-indigo-700 transition-colors shadow-md mt-6"
          >
            Sign In
          </button>
        </form>

   
        <p className="text-gray-600 text-center mt-6 text-sm">
          Don't have an account?{" "}
          <Link to="/register" className="text-indigo-600 font-medium hover:underline">
            Sign up
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;