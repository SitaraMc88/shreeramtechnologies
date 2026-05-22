import mongoose from 'mongoose'

const leadSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String },
    product: { type: String },
    status: { type: String, default: 'New' },
    notes: { type: String }
  },
  { timestamps: true }
)

const Lead = mongoose.model('Lead', leadSchema)
export default Lead
