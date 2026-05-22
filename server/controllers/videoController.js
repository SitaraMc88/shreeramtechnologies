import asyncHandler from 'express-async-handler'
import Video from '../models/Video.js'

export const getVideos = asyncHandler(async (req, res) => {
  const videos = await Video.find({}).sort({ createdAt: -1 })
  res.json(videos)
})

export const createVideo = asyncHandler(async (req, res) => {
  const video = new Video(req.body)
  const createdVideo = await video.save()
  res.status(201).json(createdVideo)
})

export const updateVideo = asyncHandler(async (req, res) => {
  const video = await Video.findById(req.params.id)
  if (video) {
    Object.assign(video, req.body)
    const updatedVideo = await video.save()
    res.json(updatedVideo)
  } else {
    res.status(404)
    throw new Error('Video not found')
  }
})

export const deleteVideo = asyncHandler(async (req, res) => {
  const video = await Video.findById(req.params.id)
  if (video) {
    await video.deleteOne()
    res.json({ message: 'Video removed' })
  } else {
    res.status(404)
    throw new Error('Video not found')
  }
})
