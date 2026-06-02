import axios from "axios"
import Image from "../models/Image.js"
import { createNotification } from "./notificationController.js";



export const generateImage = async(req,res)=>{
    const { prompt, style } = req.body;

    if(!prompt){
        return res.status(400).json({message:"Prompt is required"});
    }

    try{
        const fullPrompt = style && style !== "none"
            ? `${prompt}, ${style} style`
            : prompt;

   
        const aiRes = await axios.post("http://127.0.0.1:7860/sdapi/v1/txt2img" , {
            prompt: fullPrompt,
            steps: 20,
            width: 512,
            height: 512,
        });

        if(aiRes.data && aiRes.data.images && aiRes.data.images.length > 0){
            const base64Image = aiRes.data.images[0];
            const imageUrl = `data:image/png;base64,${base64Image}`;

            const image = await Image.create({
                userId: req.user.id,
                prompt,
                style,
                url: imageUrl,
            });
            await createNotification({
  userId: req.user.id,
  title: "Image Generated",
  message: "Your image has been generated successfully.",
  type: "success"
});

            return res.status(200).json(image);
        }else{
            return res.status(500).json({
                message: "Failed to generate image from AI"
            });
        }

    }catch(err){
        console.error(err.message);

        if(err.code === "ECONNREFUSED"){
            return res.status(503).json({
                message:"AI Service Unavailable. Is Stable Diffusion running locally?"
            });
        }

        return res.status(500).json({message: err.message});
    }
}