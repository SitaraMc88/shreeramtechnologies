import mongoose from 'mongoose'

const projectSchema = mongoose.Schema(
  {
    title: { type: String, required: true },
    type: { type: String, required: true },
    location: { type: String },
    beforeImage: { type: String },
    afterImage: { type: String },
    videoUrl: { type: String },
    feedback: { type: String }
  },
  { timestamps: true }
)

const Project = mongoose.model('Project', projectSchema)
export default Project
