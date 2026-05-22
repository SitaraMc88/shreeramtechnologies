import express from 'express'
import { getVideos, createVideo, updateVideo, deleteVideo } from '../controllers/videoController.js'
import { protect, admin } from '../middleware/auth.js'

const router = express.Router()

router.route('/').get(getVideos).post(protect, admin, createVideo)
router.route('/:id').put(protect, admin, updateVideo).delete(protect, admin, deleteVideo)

export default router
