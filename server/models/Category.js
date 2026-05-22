import mongoose from 'mongoose'

const subCategorySchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String },
    megapixels: [{ type: String }],
    modes: [{ type: String }]
  },
  { _id: false }
)

const categorySchema = mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    slug: { type: String },
    description: { type: String },
    subCategories: [subCategorySchema]
  },
  { timestamps: true }
)

const Category = mongoose.model('Category', categorySchema)
export default Category
