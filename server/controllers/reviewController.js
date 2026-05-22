import asyncHandler from 'express-async-handler'
import Review from '../models/Review.js'

export const getReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({}).sort({ createdAt: -1 })
  res.json(reviews)
})

export const createReview = asyncHandler(async (req, res) => {
  const review = new Review(req.body)
  const createdReview = await review.save()
  res.status(201).json(createdReview)
})

export const updateReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id)
  if (review) {
    Object.assign(review, req.body)
    const updatedReview = await review.save()
    res.json(updatedReview)
  } else {
    res.status(404)
    throw new Error('Review not found')
  }
})

export const deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id)
  if (review) {
    await review.deleteOne()
    res.json({ message: 'Review removed' })
  } else {
    res.status(404)
    throw new Error('Review not found')
  }
})
