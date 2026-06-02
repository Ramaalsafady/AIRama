import express from "express"

import {
    getCommentsByImage,
    createComment,
    deleteComment
} from "../controllers/commentController.js"
import {protect} from "../middleware/authMiddleware.js"

const router = express.Router()


router.get("/:imageId" , getCommentsByImage)
router.post("/:imageId" , protect , createComment)
router.delete("/delete/:id"  , protect , deleteComment)

export default router