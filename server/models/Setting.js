import mongoose from 'mongoose'

const settingSchema = mongoose.Schema(
  {
    companyName: { type: String, required: true },
    phone: { type: String, required: true },
    whatsapp: { type: String, required: true },
    address: { type: String, required: true },
    logoUrl: { type: String },
    bannerUrl: { type: String },
    seoTitle: { type: String },
    seoDescription: { type: String },
    heroTitle: { type: String },
    heroDescription: { type: String },
    statisticsTitle: { type: String },
    servicesSectionTitle: { type: String },
    featuredProductsTitle: { type: String },
    projectsSectionTitle: { type: String },
    reviewsSectionTitle: { type: String },
    videosSectionTitle: { type: String },
    customersCount: { type: Number, default: 0 },
    happyCustomersCount: { type: Number, default: 0 },
    completedProjectsCount: { type: Number, default: 0 }
  },
  { timestamps: true }
)

const Setting = mongoose.model('Setting', settingSchema)
export default Setting
