import mongoose from 'mongoose'

const productSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    subCategory: { type: String, default: '' },
    productType: { type: String, default: '' },
    megapixel: { type: String, required: true },
    cameraMode: { type: String, default: '' },
    description: { type: String, default: '' },
    image: { type: String, default: '' },
    gallery: [{ type: String }],
    features: [{ type: String }],
    specs: {
      resolution: String,
      storage: String,
      nightVision: String,
      audio: String,
      power: String,
      viewingAngle: String,
      warranty: String
    },
    brochureUrl: { type: String, default: '' },
    demoVideoUrl: { type: String, default: '' }
  },
  { timestamps: true }
)

const Product = mongoose.model('Product', productSchema)
export default Product
