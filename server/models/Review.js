import mongoose from 'mongoose'

const reviewSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    role: { type: String },
    rating: { type: Number, default: 5 },
    message: { type: String, required: true }
  },
  { timestamps: true }
)

const Review = mongoose.model('Review', reviewSchema)
export default Review
