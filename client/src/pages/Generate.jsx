import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, Wand2 } from "lucide-react";
import axiosInstance from "../api/axios";
import { useNavigate } from "react-router-dom";

const Generate = () => {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("none");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [generatedImage, setGeneratedImage] = useState(null);

  const navigate = useNavigate();

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setGeneratedImage(null);

    try {
      const { data } = await axiosInstance.post("/ai/generate", {
        prompt,
        style,
      });

      setGeneratedImage(data);
    } catch (err) {
      setError(err.response?.data?.message || "");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gray-50 pt-28 px-4 select-none">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto"
      >
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-10">
          
      
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-semibold text-gray-800 mb-8 flex items-center gap-3"
          >
            <Wand2 className="w-7 h-7 text-indigo-500" />
            Generate Image
          </motion.h1>


          <form onSubmit={handleGenerate} className="space-y-6">
            <div>
              <label className="block mb-2 text-sm text-gray-700 font-medium">
                Prompt
              </label>

              <input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                type="text"
                placeholder="Describe your image..."
                className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 
                focus:ring-2 focus:ring-indigo-400 focus:border-transparent outline-none transition"
                required
              />
            </div>

            <div>
              <label className="block mb-2 text-sm text-gray-700 font-medium">
                Style
              </label>

              <select
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                className="w-full p-3 rounded-lg border border-gray-300 bg-white text-gray-900 
                focus:ring-2 focus:ring-indigo-400 outline-none transition"
              >
                <option value="none">No Style</option>
                <option value="cinematic">Cinematic</option>
                <option value="anime">Anime</option>
                <option value="digital-art">Digital Art</option>
                <option value="oil-painting">Oil Painting</option>
              </select>
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="w-full bg-indigo-600 text-white font-medium py-3 rounded-lg
              hover:bg-indigo-700 transition shadow disabled:opacity-50 flex justify-center items-center"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-3 animate-spin" />
                  Generating...
                </>
              ) : (
                "Generate"
              )}
            </motion.button>
          </form>

    
          {error && (
            <div className="mt-5 bg-red-100 text-red-700 border border-red-200 p-3 rounded-lg">
              {error}
            </div>
          )}

       
          <AnimatePresence>
            {generatedImage && (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                className="mt-10"
              >
                <div className="rounded-xl overflow-hidden border
                 border-gray-200 shadow-sm">
                  <img src={generatedImage.url} className="w-full" />
                </div>

                <button
                  onClick={() => navigate("/my-images")}
                  className="mt-6 px-5 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 
                  text-gray-800 transition"
                >
                  View in My Images
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default Generate;