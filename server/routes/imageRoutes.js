import express from "express"

import {getUserImages,getPublicImages,togglePublic,deleteImage} 
from "../controllers/imageController.js"
import {protect} from "../middleware/authMiddleware.js"

const router = express.Router()

router.get("/user" , protect , getUserImages)
router.get("/public" , getPublicImages)
router.put("/:id/public" , protect , togglePublic)
router.delete("/:id" , protect , deleteImage)

export default router