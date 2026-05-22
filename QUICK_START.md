# Quick Start Guide - SRIRAM TECHNOLOGIES

Get up and running in 5 minutes!

## ⚡ 5-Minute Setup

### 1. Install Node Dependencies
```bash
# From project root
cd client && npm install && cd ..
cd server && npm install && cd ..
```

### 2. Setup MongoDB
1. Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create free account and cluster
3. Create database user (save credentials)
4. Get connection string
5. Whitelist 0.0.0.0 (allows all IPs for development)

### 3. Create `server/.env`
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sriramtech?retryWrites=true&w=majority
JWT_SECRET=sriram_technologies_jwt_secret_key_2024_secure
CLOUDINARY_CLOUD_NAME=demo
CLOUDINARY_API_KEY=demo
CLOUDINARY_API_SECRET=demo
```

### 4. Seed Database
```bash
cd server
npm run seed
```

### 5. Start Servers
**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

### ✅ Done!
- Public site: http://localhost:5173
- Admin login: http://localhost:5173/admin/login
- Credentials: `admin@sriramtech.com` / `SecurePass123`
- API: http://localhost:5000/api

---

## 🔗 Important Links

| Purpose | Link |
|---------|------|
| MongoDB Setup | [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas) |
| Cloudinary Setup | [cloudinary.com](https://cloudinary.com) |
| Deployment Guide | See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) |
| Full Documentation | See [README.md](./README.md) |

---

## 🗺️ Site Navigation

**Public Pages:**
- Home: `/`
- Products: `/products`
- Services: `/services`
- Projects: `/projects`
- Demo Videos: `/demo-videos`
- About: `/about`
- Contact: `/contact`

**Admin Panel:**
- Login: `/admin/login`
- Dashboard: `/admin`
- Product Management: `/admin/products`
- Lead Tracking: `/admin/leads`
- Settings: `/admin/settings`

---

## ⚠️ Common Issues

**"Cannot connect to MongoDB"**
- Check MONGODB_URI in .env
- Ensure IP is whitelisted
- Verify username/password

**"Login fails"**
- Run `npm run seed` in server folder
- Restart backend server

**"Images not loading"**
- Cloudinary is set to 'demo' mode by default
- Replace with real Cloudinary credentials

---

## 📁 File Locations

```
Key Files:
- Backend config:    server/.env
- Frontend config:   client/.env.local
- Database seed:     server/utils/seed.js
- Routes setup:      client/src/routes/AppRoutes.jsx
- API setup:         client/src/services/api.js
```

---

## 🚀 Next Steps

1. **Customize Content**
   - Edit `client/src/data/sampleData.js`
   - Update company info, services, products

2. **Connect Real Cloudinary** (for image uploads)
   - Get credentials from cloudinary.com
   - Update in `server/.env`

3. **Deploy**
   - See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
   - Push to GitHub
   - Connect Vercel + Render

---

**Questions?** Check [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for complete documentation.
