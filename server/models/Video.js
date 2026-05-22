import mongoose from 'mongoose'

const videoSchema = mongoose.Schema(
  {
    title: { type: String, required: true },
    url: { type: String, required: true },
    thumbnail: { type: String },
    type: { type: String, default: 'demo' },
    featured: { type: Boolean, default: false }
  },
  { timestamps: true }
)

const Video = mongoose.model('Video', videoSchema)
export default Video
