# SRIRAM TECHNOLOGIES - Complete Deployment & Setup Guide

## Project Overview

SRIRAM TECHNOLOGIES is a complete production-ready CCTV, networking, WiFi, and smart surveillance platform built with:

- **Frontend**: React 18 + Vite + Tailwind CSS
- **Backend**: Node.js + Express.js
- **Database**: MongoDB
- **Storage**: Cloudinary for image/video uploads
- **Auth**: JWT-based authentication
- **Deployment**: Vercel (frontend) + Render (backend)

---

## Prerequisites

- Node.js 18+ and npm/yarn
- MongoDB Atlas account (free tier available)
- Cloudinary account for media uploads
- Vercel account for frontend deployment
- Render account for backend deployment
- Git for version control

---

## Local Development Setup

### 1. Clone & Navigate to Project

```bash
cd "e:\New folder\sriramtech"
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure Backend Environment Variables

Create `server/.env` file:

```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster0.mongodb.net/sriramtech?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_here_min_32_chars
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
NODE_ENV=development
```

**MongoDB Setup:**
1. Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create free M0 cluster
3. Whitelist all IPs (or specific IP for security)
4. Get connection string and replace username:password

**Cloudinary Setup:**
1. Sign up at [cloudinary.com](https://cloudinary.com)
2. Get credentials from Dashboard > Settings

### 4. Seed Initial Data

```bash
npm run seed
```

This creates:
- Admin user: `admin@sriramtech.com` / `SecurePass123`
- Sample categories, products, projects, videos, and reviews

### 5. Start Backend Server

```bash
npm run dev
```

Server runs on `http://localhost:5000`

### 6. Install Frontend Dependencies

```bash
cd ../client
npm install
```

### 7. Start Frontend Development

```bash
npm run dev
```

Frontend runs on `http://localhost:5173`

---

## Testing Locally

1. **Public Website**
   - Visit `http://localhost:5173`
   - Browse all public pages (Home, Products, Services, About, etc.)
   - Try WhatsApp integration on product pages

2. **Admin Panel**
   - Navigate to `http://localhost:5173/admin/login`
   - Use credentials: `admin@sriramtech.com` / `SecurePass123`
   - Test dashboard, product management, lead management, settings

3. **API Testing**
   - Use Postman or curl to test endpoints
   - All admin endpoints require JWT token in Authorization header:
     ```
     Authorization: Bearer <token_from_login>
     ```

---

## Production Build

### Frontend Build

```bash
cd client
npm run build
npm run preview  # Test production build locally
```

Output is in `client/dist` directory.

### Backend Preparation

No build needed - Node.js runs directly. Just ensure all dependencies are installed:

```bash
cd server
npm install --production
```

---

## Deployment to Vercel (Frontend)

### Method 1: GitHub Integration (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Connect Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Select `client` folder as root
   - Add environment variables if needed

3. **Set Environment Variables in Vercel**
   ```
   VITE_API_URL=https://<your-render-backend-url>
   ```

### Method 2: CLI Deployment

```bash
cd client
npm i -g vercel
vercel
```

Follow prompts to connect account and deploy.

---

## Deployment to Render (Backend)

### Step-by-Step Deployment

1. **Push Code to GitHub** (if not already done)

2. **Go to [render.com](https://render.com)**
   - Sign up/login with GitHub
   - Click "New +" > "Web Service"
   - Select your GitHub repository
   - Choose `server` folder as root directory

3. **Configure Service**
   - **Name**: `sriram-technologies-api`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free (or paid for production)

4. **Add Environment Variables**
   ```
   PORT=5000
   MONGODB_URI=<your-mongodb-atlas-uri>
   JWT_SECRET=<your-jwt-secret>
   CLOUDINARY_CLOUD_NAME=<your-cloudinary-name>
   CLOUDINARY_API_KEY=<your-cloudinary-api-key>
   CLOUDINARY_API_SECRET=<your-cloudinary-api-secret>
   NODE_ENV=production
   ```

5. **Deploy**
   - Render automatically deploys on push to main branch
   - Get your backend URL (e.g., `https://sriram-technologies-api.onrender.com`)

6. **Update Frontend**
   - In Vercel, update `VITE_API_URL` environment variable
   - Redeploy frontend

---

## Environment Variables Reference

### Frontend (.env or Vercel)

```env
VITE_API_URL=https://your-backend-url.com
```

### Backend (.env or Render)

```env
PORT=5000
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your_secret_key_min_32_chars
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
NODE_ENV=production
```

---

## Database Backups

### MongoDB Atlas Backups

1. Go to Clusters > Your Cluster
2. Click "Backup" tab
3. Enable automatic backups (Free M0 supports daily backup)
4. Download backups as needed

---

## Monitoring & Logs

### Vercel Logs
- Dashboard > Project > Deployments > Select deployment > Logs

### Render Logs
- Dashboard > Web Service > Logs

### Monitor API Health
```bash
curl https://your-backend-url/api/
```

Should return: `{"message":"SRIRAM TECHNOLOGIES API is running"}`

---

## Security Checklist

- [ ] Change default admin password
- [ ] Enable CORS only for your domains
- [ ] Use HTTPS everywhere
- [ ] Keep JWT_SECRET secure (30+ chars, random)
- [ ] Whitelist MongoDB IPs for production
- [ ] Enable Cloudinary security settings
- [ ] Set rate limiting for APIs
- [ ] Use environment variables for all secrets
- [ ] Regular database backups enabled
- [ ] Monitor error logs for suspicious activity

---

## Troubleshooting

### Frontend Won't Connect to Backend
- Check `VITE_API_URL` environment variable
- Ensure backend is running and accessible
- Check browser console for CORS errors
- Verify proxy setting in `vite.config.js`

### Login Not Working
- Verify MongoDB connection: `mongodb+srv://user:pass@cluster.mongodb.net/sriramtech`
- Check JWT_SECRET is set in both places
- Ensure seed script was run

### Product Images Not Loading
- Verify Cloudinary credentials
- Check image URLs in database
- Use Cloudinary dashboard to verify uploads

### API Returning 500 Errors
- Check Render logs for error details
- Verify environment variables are set
- Ensure MongoDB URI is correct
- Check firewall/IP whitelist

### Slow Performance
- Enable MongoDB caching
- Use Cloudinary's image optimization
- Enable gzip compression (included in Express setup)
- Consider upgrading from Render Free tier

---

## Database Schema

```
Users (admin panel access)
├── Products (camera inventory)
├── Categories (product organization)
├── Projects (installation case studies)
├── Videos (demo content)
├── Reviews (customer testimonials)
├── Leads (customer inquiries)
├── Settings (site configuration)
```

---

## API Endpoints

### Public Endpoints
- `GET /api/products` - List all products
- `GET /api/products/:id` - Get single product
- `GET /api/categories` - List categories
- `GET /api/projects` - List projects
- `GET /api/videos` - List videos
- `GET /api/reviews` - List reviews
- `POST /api/leads` - Create inquiries
- `POST /api/auth/login` - Admin login
- `POST /api/auth/register` - Create admin account

### Protected Endpoints (Require JWT)
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- Similar for categories, projects, videos, reviews
- `GET/PUT /api/settings` - Manage site settings
- `GET /api/users` - List admin users

---

## Maintenance Tasks

### Weekly
- Check error logs
- Monitor database size
- Test critical features

### Monthly
- Review analytics
- Update products/content
- Backup database manually

### Quarterly
- Security audit
- Performance optimization
- Update dependencies

---

## Support & Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Atlas Docs](https://docs.atlas.mongodb.com)
- [Vercel Deployment](https://vercel.com/docs)
- [Render Deployment](https://render.com/docs)
- [Cloudinary Docs](https://cloudinary.com/documentation)

---

## Contact

**SRIRAM TECHNOLOGIES**
- Phone: +91 9030781120
- WhatsApp: +91 9030781120
- Address: 3-9, Main Road, T. Arjapuram

---

**Last Updated**: May 21, 2026
**Status**: Production Ready
