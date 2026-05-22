# SRIRAM TECHNOLOGIES

Enterprise-grade CCTV, networking, WiFi, security & surveillance platform.

## 🎯 Project Overview

A complete production-ready full-stack application for SRIRAM TECHNOLOGIES featuring:

**🌐 Public Website**
- Responsive marketing site with all service pages
- Product catalog with advanced filtering
- Detailed product pages with specifications
- Project portfolio and case studies
- Demo video gallery
- Contact and inquiry forms
- WhatsApp integration throughout

**🔐 Admin Dashboard**
- Secure JWT authentication
- Product management (CRUD operations)
- Category management
- Lead/inquiry tracking
- Project showcase management
- Video content management
- Customer reviews management
- Website settings and customization

## 🛠️ Tech Stack

### Frontend
- **React 18** with Vite for blazing-fast development
- **Tailwind CSS** for modern, responsive design
- **Framer Motion** for smooth animations
- **React Router DOM** for page navigation
- **React Hook Form** for efficient form handling
- **Axios** for API communication
- **React Helmet** for SEO optimization
- **React Icons** for beautiful iconography

### Backend
- **Node.js** with **Express.js** framework
- **MongoDB** with Mongoose ODM
- **JWT** for secure authentication
- **Bcryptjs** for password hashing
- **Cloudinary** integration for image/video storage
- **CORS** enabled for cross-origin requests
- **Morgan** for request logging

### Deployment
- **Vercel** for frontend hosting
- **Render** for backend API hosting
- **MongoDB Atlas** for database
- **Cloudinary** for media management

## 📁 Project Structure

```
sriramtech/
├── client/                      # React Frontend
│   ├── src/
│   │   ├── components/          # Reusable components
│   │   │   └── layout/
│   │   │       ├── Navbar.jsx
│   │   │       ├── Footer.jsx
│   │   │       └── WhatsAppFloat.jsx
│   │   ├── pages/               # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── ProductDetail.jsx
│   │   │   ├── Services.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── DemoVideos.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Contact.jsx
│   │   │   └── Admin/
│   │   │       ├── Login.jsx
│   │   │       ├── Dashboard.jsx
│   │   │       ├── Products.jsx
│   │   │       ├── ProductForm.jsx
│   │   │       ├── Categories.jsx
│   │   │       ├── Leads.jsx
│   │   │       ├── Projects.jsx
│   │   │       ├── Videos.jsx
│   │   │       ├── Reviews.jsx
│   │   │       └── Settings.jsx
│   │   ├── contexts/            # React contexts
│   │   │   └── AuthContext.jsx
│   │   ├── routes/              # Router configuration
│   │   │   ├── AppRoutes.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── services/            # API integration
│   │   │   ├── api.js
│   │   │   └── apiService.js
│   │   ├── data/                # Sample data
│   │   │   └── sampleData.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vercel.json             # Vercel deployment config
│   └── .env.example
├── server/                       # Express Backend
│   ├── config/                  # Configuration files
│   │   ├── db.js               # MongoDB connection
│   │   └── cloudinary.js       # Cloudinary setup
│   ├── controllers/             # Business logic
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── categoryController.js
│   │   ├── leadController.js
│   │   ├── projectController.js
│   │   ├── videoController.js
│   │   ├── reviewController.js
│   │   ├── settingsController.js
│   │   └── userController.js
│   ├── middleware/              # Custom middleware
│   │   ├── auth.js             # JWT verification
│   │   └── errorHandler.js     # Error handling
│   ├── models/                  # MongoDB schemas
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Category.js
│   │   ├── Lead.js
│   │   ├── Project.js
│   │   ├── Video.js
│   │   ├── Review.js
│   │   └── Setting.js
│   ├── routes/                  # API routes
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── categoryRoutes.js
│   │   ├── leadRoutes.js
│   │   ├── projectRoutes.js
│   │   ├── videoRoutes.js
│   │   ├── reviewRoutes.js
│   │   ├── settingsRoutes.js
│   │   └── userRoutes.js
│   ├── utils/                   # Utilities
│   │   └── seed.js             # Database seeding
│   ├── index.js                # Express server entry
│   ├── package.json
│   ├── render.yaml             # Render deployment config
│   ├── .env.example
│   └── .gitignore
├── DEPLOYMENT_GUIDE.md         # Complete deployment instructions
├── README.md                   # This file
└── .gitignore

```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- MongoDB Atlas account (free)
- Git

### 1. Install Dependencies

```bash
# Frontend
cd client
npm install

# Backend
cd ../server
npm install
```

### 2. Configure Environment Variables

**Backend** (`server/.env`):
```env
PORT=5000
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/sriramtech
JWT_SECRET=your_secure_32_char_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

**Frontend** (`client/.env.local`):
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Seed Database

```bash
cd server
npm run seed
```

Creates admin account: `admin@sriramtech.com` / `SecurePass123`

### 4. Start Development Servers

**Backend** (from `server/` directory):
```bash
npm run dev
```
Runs on http://localhost:5000

**Frontend** (from `client/` directory):
```bash
npm run dev
```
Runs on http://localhost:5173

## 📋 Features

### Public Features
- ✅ Responsive design on all devices
- ✅ Fast loading with Vite
- ✅ SEO optimized with React Helmet
- ✅ Product filtering by category
- ✅ Product search functionality
- ✅ Detailed product specifications
- ✅ Image gallery with zoom
- ✅ WhatsApp integration buttons
- ✅ Contact form with validation
- ✅ Project portfolio
- ✅ Video demonstrations
- ✅ Customer testimonials
- ✅ Smooth animations with Framer Motion
- ✅ Dark mode cyber security theme

### Admin Features
- ✅ Secure login with JWT
- ✅ Dashboard with statistics
- ✅ Product management (CRUD)
- ✅ Category management
- ✅ Lead tracking and export
- ✅ Project portfolio management
- ✅ Video content management
- ✅ Review management
- ✅ Website settings customization
- ✅ User management
- ✅ Protected routes

## 🔒 Security

- JWT-based authentication
- Password hashing with bcryptjs
- Protected API routes
- CORS enabled
- Environment variables for secrets
- SQL injection prevention with Mongoose
- XSS protection through React

## 📱 API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/register` - Create admin account

### Products
- `GET /api/products` - List products
- `GET /api/products?category=wifi` - Filter by category
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (auth required)
- `PUT /api/products/:id` - Update product (auth required)
- `DELETE /api/products/:id` - Delete product (auth required)

### Categories, Leads, Projects, Videos, Reviews
- Similar CRUD endpoints for each resource

### Settings
- `GET /api/settings` - Get website settings
- `PUT /api/settings` - Update settings (auth required)

## 🎨 Design Features

- **Color Scheme**: Dark cyber security theme
  - Primary: #2563EB (Blue)
  - Secondary: #0F172A (Dark Navy)
  - Accent: #38BDF8 (Light Blue)
  - Background: #020617 (Almost Black)

- **Typography**: Modern, clean sans-serif
- **Animations**: Smooth transitions and micro-interactions
- **Components**: Glassmorphism effects, gradient backgrounds
- **Responsive**: Mobile-first design approach

## 📊 Database Models

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  isAdmin: Boolean,
  createdAt: Date
}
```

### Product
```javascript
{
  name: String,
  category: String,
  megapixel: String,
  description: String,
  image: String,
  gallery: [String],
  features: [String],
  specs: {
    resolution: String,
    storage: String,
    nightVision: String,
    audio: String,
    power: String,
    warranty: String
  },
  createdAt: Date
}
```

Similar schemas for Category, Lead, Project, Video, Review, and Setting.

## 🚢 Deployment

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for complete instructions.

**Quick Deploy:**
1. Push code to GitHub
2. Connect Vercel (frontend) and Render (backend)
3. Set environment variables
4. Deploy with one click

## 🐛 Troubleshooting

**Frontend won't connect to backend:**
- Check `VITE_API_URL` is correct
- Verify backend is running
- Check browser console for errors

**Login fails:**
- Ensure MongoDB is connected
- Run seed script
- Check JWT_SECRET is set

**Images not loading:**
- Verify Cloudinary credentials
- Check image URLs in database

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for more troubleshooting.

## 📞 Contact

**SRIRAM TECHNOLOGIES**
- Phone/WhatsApp: +91 9030781120
- Address: 3-9, Main Road, T. Arjapuram
- Tagline: Reliable WiFi. Smart Security.

## 📄 License

This project is built for SRIRAM TECHNOLOGIES. All rights reserved.

---

**Status**: ✅ Production Ready  
**Last Updated**: May 21, 2026  
**Version**: 1.0.0
