import dotenv from 'dotenv'
import connectDB from '../config/db.js'
import User from '../models/User.js'
import Category from '../models/Category.js'
import Product from '../models/Product.js'
import Project from '../models/Project.js'
import Video from '../models/Video.js'
import Review from '../models/Review.js'
import Setting from '../models/Setting.js'

dotenv.config()

const sampleCategories = [
  {
    name: 'WiFi Cameras',
    slug: 'wifi',
    description: 'Advanced wireless CCTV cameras with smart features.',
    subCategories: [
      { name: 'Robot Camera', slug: 'robot', megapixels: ['2MP', '2MP + 2MP Dual Lens', '3MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Colour Only', 'Colour + Audio'] },
      { name: 'Linkage Camera', slug: 'linkage', megapixels: ['2MP', '2MP + 2MP Dual Lens', '3MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Colour Only', 'Colour + Audio'] },
      { name: 'PT Camera', slug: 'pt', megapixels: ['2MP', '2MP + 2MP Dual Lens', '3MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Colour Only', 'Colour + Audio'] },
      { name: 'PTZ Camera', slug: 'ptz', megapixels: ['2MP', '2MP + 2MP Dual Lens', '3MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Colour Only', 'Colour + Audio'] },
      { name: 'Bullet Camera', slug: 'bullet', megapixels: ['2MP', '2MP + 2MP Dual Lens', '3MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Colour Only', 'Colour + Audio'] },
      { name: 'Dome Camera', slug: 'dome', megapixels: ['2MP', '2MP + 2MP Dual Lens', '3MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Colour Only', 'Colour + Audio'] },
      { name: 'Bulb Camera', slug: 'bulb', megapixels: ['2MP', '2MP + 2MP Dual Lens', '3MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Colour Only', 'Colour + Audio'] },
      { name: 'Spy Camera', slug: 'spy', megapixels: ['2MP', '2MP + 2MP Dual Lens', '3MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Colour Only', 'Colour + Audio'] }
    ]
  },
  {
    name: '4G Cameras',
    slug: '4g',
    description: 'Mobile network CCTV solutions for remote locations.',
    subCategories: [
      { name: 'Linkage Camera', slug: 'linkage', megapixels: ['3MP', '4MP', '5MP', '8MP'] },
      { name: 'PT Camera', slug: 'pt', megapixels: ['3MP', '4MP', '5MP', '8MP'] },
      { name: 'PTZ Camera', slug: 'ptz', megapixels: ['3MP', '4MP', '5MP', '8MP'] },
      { name: 'Dome Camera', slug: 'dome', megapixels: ['3MP', '4MP', '5MP', '8MP'] },
      { name: 'Bullet Camera', slug: 'bullet', megapixels: ['3MP', '4MP', '5MP', '8MP'] }
    ]
  },
  {
    name: 'Solar Cameras',
    slug: 'solar',
    description: 'Solar-powered CCTV systems for off-grid security.',
    subCategories: [
      { name: 'PT Camera', slug: 'pt', megapixels: ['3MP', '4MP', '5MP', '8MP'] },
      { name: 'PTZ Camera', slug: 'ptz', megapixels: ['3MP', '4MP', '5MP', '8MP'] },
      { name: 'Linkage Camera', slug: 'linkage', megapixels: ['3MP', '4MP', '5MP', '8MP'] },
      { name: 'Bullet Camera', slug: 'bullet', megapixels: ['3MP', '4MP', '5MP', '8MP'] }
    ]
  },
  {
    name: 'N-LOG HD Cameras',
    slug: 'nlog',
    description: 'High-definition N-LOG CCTV for professional surveillance.',
    subCategories: [
      { name: 'Dome Camera', slug: 'dome', megapixels: ['2.4MP', '3MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Colour Only', 'Colour + Audio'] },
      { name: 'Bullet Camera', slug: 'bullet', megapixels: ['2.4MP', '3MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Colour Only', 'Colour + Audio'] },
      { name: 'PT Camera', slug: 'pt', megapixels: ['2.4MP', '3MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Colour Only', 'Colour + Audio'] }
    ]
  },
  {
    name: 'IP Cameras',
    slug: 'ip',
    description: 'Ethernet-ready IP security cameras for wired systems.',
    subCategories: [
      { name: 'Dome Camera', slug: 'dome', megapixels: ['2MP', '4MP', '5MP', '8MP', '12MP'], modes: ['IR Night Vision', 'Colour', 'Colour + Audio', 'Auto Tracking'] },
      { name: 'Bullet Camera', slug: 'bullet', megapixels: ['2MP', '4MP', '5MP', '8MP', '12MP'], modes: ['IR Night Vision', 'Colour', 'Colour + Audio', 'Auto Tracking'] },
      { name: 'PTZ Camera', slug: 'ptz', megapixels: ['2MP', '4MP', '5MP', '8MP', '12MP'], modes: ['IR Night Vision', 'Colour', 'Colour + Audio', 'Auto Tracking'] }
    ]
  }
]

// Ensure every subcategory has standardized camera mode labels
const STANDARD_MODES = ['IR Night Vision', 'Full Color', 'Full Color + Audio']
const _normalizeMode = (m) => {
  if (!m) return m
  const key = String(m).toLowerCase().replace(/colour/g, 'color').replace(/\s*\(.*\)/, '').trim()
  if (key.includes('ir') && key.includes('night')) return 'IR Night Vision'
  if (key.includes('audio')) return 'Full Color + Audio'
  if (key.includes('color')) return 'Full Color'
  return m
}

for (const cat of sampleCategories) {
  cat.subCategories = (cat.subCategories || []).map((sub) => {
    const modes = (sub.modes && sub.modes.length) ? sub.modes.map(_normalizeMode) : STANDARD_MODES.slice()
    // dedupe
    sub.modes = Array.from(new Set(modes))
    return sub
  })
}

const sampleProducts = [
  {
    name: 'WiFi PTZ Camera',
    category: 'WiFi Cameras',
    subCategory: 'PTZ Camera',
    productType: 'PTZ',
    megapixel: '5MP',
    cameraMode: 'Colour + Audio',
    description: 'Premium WiFi PTZ camera with intelligent tracking, mobile app control, and high-definition surveillance.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=900&q=80'
    ],
    features: ['IR Night Vision', 'Two-way Audio', 'Motion Detection', 'Mobile App Support'],
    specs: {
      resolution: '2560 x 1944',
      lensType: 'Motorized Varifocal',
      storageSupport: 'Micro SD + Cloud',
      nightVisionRange: '30m',
      audioSupport: 'Two-way audio',
      motionDetection: 'Smart motion alerts',
      mobileAppSupport: 'SRIRAM Secure App',
      powerSupply: '12V DC / PoE',
      warranty: '2 years'
    },
    demoVideoUrl: 'https://www.youtube.com/embed/3fumBcKC6RE',
    brochureUrl: 'https://example.com/brochure-wifi-ptz.pdf'
  },
  {
    name: '4G Bullet Camera',
    category: '4G Cameras',
    subCategory: 'Bullet Camera',
    productType: 'Bullet',
    megapixel: '4MP',
    cameraMode: 'Colour',
    description: 'Robust 4G bullet camera for remote sites with weatherproof design and mobile access.',
    image: 'https://images.unsplash.com/photo-1567515004623-36b5d0ff3f4e?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1567515004623-36b5d0ff3f4e?auto=format&fit=crop&w=900&q=80'
    ],
    features: ['4G LTE support', 'Weatherproof housing', 'Remote monitoring'],
    specs: {
      resolution: '2688 x 1520',
      lensType: 'Fixed wide-angle',
      storageSupport: 'Micro SD + Cloud',
      nightVisionRange: '20m',
      audioSupport: 'Built-in microphone',
      motionDetection: 'Motion alert',
      mobileAppSupport: 'SRIRAM Secure App',
      powerSupply: 'Solar compatible',
      warranty: '1 year'
    },
    demoVideoUrl: 'https://www.youtube.com/embed/3fumBcKC6RE',
    brochureUrl: 'https://example.com/brochure-4g-bullet.pdf'
  }
]

const sampleProjects = [
  {
    title: 'Office Networking Upgrade',
    type: 'Office Networking',
    location: 'T. Arjapuram',
    beforeImage: '',
    afterImage: '',
    videoUrl: '',
    feedback: 'Network reliability increased and CCTV coverage was improved across the site.'
  }
]

const sampleVideos = [
  { title: 'Solar CCTV Installation Demo', url: 'https://www.youtube.com/embed/3fumBcKC6RE', thumbnail: '' }
]

const sampleReviews = [
  { name: 'Aarthi R.', role: 'Home Owner', rating: 5, message: 'Installation was fast and the support team explained every detail clearly.' }
]

const sampleSettings = {
  companyName: 'SRIRAM TECHNOLOGIES',
  phone: '+91 9030781120',
  whatsapp: '+91 9030781120',
  address: '3-9, Main Road, T. Arjapuram',
  seoTitle: 'SRIRAM TECHNOLOGIES | Reliable WiFi. Smart Security.',
  seoDescription: 'Enterprise-grade CCTV, networking, WiFi and smart security solutions.',
  heroTitle: 'Fast WiFi & Smart Security Solutions',
  heroDescription: 'Professional WiFi, networking & CCTV installation for homes, offices, shops and commercial buildings.',
  statisticsTitle: 'Trusted by customers across the region',
  servicesSectionTitle: 'Solutions built for secure spaces',
  featuredProductsTitle: 'Cameras engineered for maximum coverage',
  projectsSectionTitle: 'Delivering secure networks across the region',
  reviewsSectionTitle: 'Customer Reviews',
  videosSectionTitle: 'Video Testimonials & Demos',
  customersCount: 1200,
  happyCustomersCount: 1100,
  completedProjectsCount: 75
}

const importData = async () => {
  try {
    await connectDB()
    await User.deleteMany()
    await Category.deleteMany()
    await Product.deleteMany()
    await Project.deleteMany()
    await Video.deleteMany()
    await Review.deleteMany()
    await Setting.deleteMany()

    await User.create({ name: 'Admin', email: 'admin@sriramtech.com', password: 'SecurePass123', isAdmin: true })

    const createdCategories = await Category.insertMany(sampleCategories)
    const categoryMap = createdCategories.reduce((map, category) => {
      map[category.name] = category._id
      return map
    }, {})

    const productsWithCategoryIds = sampleProducts.map((product) => ({
      ...product,
      category: categoryMap[product.category] || product.category
    }))

    await Product.insertMany(productsWithCategoryIds)
    await Project.insertMany(sampleProjects)
    await Video.insertMany(sampleVideos)
    await Review.insertMany(sampleReviews)
    await Setting.create(sampleSettings)

    console.log('Data imported successfully')
    process.exit()
  } catch (error) {
    console.error(`${error}`)
    process.exit(1)
  }
}

importData()
