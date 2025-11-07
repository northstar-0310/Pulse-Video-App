# 🎬 Pulse - Video Processing Application

A full-stack video processing platform that enables users to upload videos, process them for content sensitivity analysis, and stream videos with real-time progress tracking. Built with Node.js/Express backend and React/Vite frontend.

**Live Demo:** [GitHub Repository](https://github.com/northstar-0310/Pulse-Video-App)

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Frontend Features](#frontend-features)
- [Admin Features](#admin-features)
- [Testing Guide](#testing-guide)
- [Troubleshooting](#troubleshooting)
- [Deployment](#deployment)
- [Future Enhancements](#future-enhancements)

---

## ✨ Features

### Core Features
✅ **User Authentication** - Secure JWT-based login and registration  
✅ **Video Upload** - Drag & drop video upload with progress tracking  
✅ **Real-Time Processing** - Live progress updates via WebSocket (Socket.io)  
✅ **Video Streaming** - HTTP range requests for smooth playback  
✅ **Content Analysis** - Automated sensitivity detection  
✅ **Role-Based Access Control** - Viewer, Editor, Admin roles  
✅ **Multi-Tenant Architecture** - Complete user data isolation  
✅ **Responsive Design** - Mobile-friendly UI with Tailwind CSS  

### Admin Features
👑 **User Management** - View and modify user roles  
👑 **System Statistics** - Real-time system metrics  
👑 **Admin Dashboard** - Comprehensive admin panel  

---

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|-----------|---------|
| Node.js | JavaScript runtime |
| Express.js | Web framework |
| MongoDB | NoSQL database |
| Socket.io | Real-time WebSocket communication |
| FFmpeg | Video processing & metadata extraction |
| JWT | Authentication tokens |
| Bcryptjs | Password hashing |
| Multer | File upload handling |

### Frontend
| Technology | Purpose |
|-----------|---------|
| React 18 | UI library |
| Vite | Fast build tool |
| React Router | Client-side routing |
| Axios | HTTP client |
| Socket.io Client | WebSocket client |
| Tailwind CSS | Utility-first CSS |
| Context API | State management |

---

## 📁 Project Structure

Pulse_full-stack_assignment/
│
├── server/
│ ├── config/
│ │ ├── database.js
│ │ ├── socket.js
│ │ └── multer.js
│ ├── models/
│ │ ├── User.js
│ │ └── Video.js
│ ├── controllers/
│ │ ├── auth.controller.js
│ │ ├── video.controller.js
│ │ └── user.controller.js
│ ├── middleware/
│ │ ├── auth.js
│ │ └── rbac.js
│ ├── routes/
│ │ ├── index.js
│ │ ├── auth.routes.js
│ │ ├── video.routes.js
│ │ └── user.routes.js
│ ├── services/
│ │ ├── videoProcessor.js
│ │ └── sensitivityAnalyzer.js
│ ├── utils/
│ │ ├── errorHandler.js
│ │ └── validators.js
│ └── server.js
│
├── client/
│ ├── src/
│ │ ├── components/
│ │ │ ├── auth/
│ │ │ ├── layout/
│ │ │ ├── video/
│ │ │ ├── dashboard/
│ │ │ ├── admin/
│ │ │ └── common/
│ │ ├── contexts/
│ │ ├── hooks/
│ │ ├── services/
│ │ ├── utils/
│ │ ├── pages/
│ │ ├── App.jsx
│ │ ├── main.jsx
│ │ └── index.css
│ ├── index.html
│ ├── package.json
│ ├── vite.config.js
│ ├── tailwind.config.js
│ └── postcss.config.js
│
├── uploads/
├── .env
├── .gitignore
├── package.json
└── README.md

text

---

## 📋 Prerequisites

- **Node.js** v14+ ([Download](https://nodejs.org/))
- **npm** or **yarn**
- **MongoDB** ([Local](https://www.mongodb.com/try/download/community) or [Atlas](https://www.mongodb.com/cloud/atlas))
- **FFmpeg** ([Download](https://ffmpeg.org/download.html))
- **Git** ([Download](https://git-scm.com/))

### Verify Installation
node --version
npm --version
mongod --version
ffmpeg -version
git --version

text

---

## 🚀 Installation & Setup

### Step 1: Clone Repository
git clone https://github.com/northstar-0310/Pulse-Video-App.git
cd Pulse_full-stack_assignment

text

### Step 2: Create .env File
Create `.env` in project root:
Server
PORT=5000
NODE_ENV=development

Database
MONGODB_URI=mongodb://localhost:27017/video-app

Security
JWT_SECRET=your_super_secret_jwt_key_change_in_production_12345

Client
CLIENT_URL=http://localhost:5173

text

### Step 3: Install Backend Dependencies
npm install

text

### Step 4: Install Frontend Dependencies
cd client
npm install
cd ..

text

### Step 5: Start MongoDB
macOS
brew services start mongodb-community

Linux
sudo systemctl start mongod

Windows
net start MongoDB

text

---

## ▶️ Running the Application

### Option 1: Run Both Servers (Recommended)
npm run dev

text
- Backend: http://localhost:5000
- Frontend: http://localhost:5173

### Option 2: Run Separately

**Terminal 1 - Backend:**
npm run server

text

**Terminal 2 - Frontend:**
cd client
npm run dev

text

### Health Check
curl http://localhost:5000/api/health

text

---

## 📚 API Documentation

### Base URL
http://localhost:5000/api

text

### Response Format

**Success:**
{
"success": true,
"message": "Operation successful",
"data": {}
}

text

**Error:**
{
"success": false,
"message": "Error description"
}

text

---

## 🔐 Authentication Endpoints

### 1. Register User
POST /auth/register
Content-Type: application/json

{
"username": "johndoe",
"email": "john@example.com",
"password": "password123",
"role": "editor"
}

text

**Roles:** `viewer`, `editor`, `admin`

---

### 2. Login User
POST /auth/login
Content-Type: application/json

{
"email": "john@example.com",
"password": "password123"
}

text

---

### 3. Get Current User
GET /auth/me
Authorization: Bearer YOUR_TOKEN

text

---

## 🎬 Video Endpoints

### 4. Upload Video
POST /videos/upload
Authorization: Bearer YOUR_TOKEN
Content-Type: multipart/form-data

Parameters:

video: [File] - MP4, MOV, AVI, MKV, WEBM (max 100MB)

title: [String] - Video title

description: [String] - Video description

text

---

### 5. Get All Videos
GET /videos
Authorization: Bearer YOUR_TOKEN

Query Params:

status: uploading | processing | completed | failed

sensitivityFlag: safe | flagged | pending

search: keyword

text

---

### 6. Get Single Video
GET /videos/:id
Authorization: Bearer YOUR_TOKEN

text

---

### 7. Stream Video
GET /videos/:id/stream?token=YOUR_TOKEN

Supports HTTP Range requests for partial content (206 response)

text

---

### 8. Update Video
PATCH /videos/:id
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
"title": "Updated Title",
"description": "Updated description"
}

text

---

### 9. Delete Video
DELETE /videos/:id
Authorization: Bearer YOUR_TOKEN

text

---

## 👥 User Endpoints

### 10. Get User Statistics
GET /users/stats
Authorization: Bearer YOUR_TOKEN

Response:
{
"totalVideos": 5,
"processingVideos": 1,
"completedVideos": 3,
"failedVideos": 1,
"safeVideos": 2,
"flaggedVideos": 1
}

text

---

## 👑 Admin Endpoints (Admin Only)

### 11. Get All Users
GET /users
Authorization: Bearer YOUR_ADMIN_TOKEN

text

---

### 12. Update User Role
PATCH /users/:id/role
Authorization: Bearer YOUR_ADMIN_TOKEN
Content-Type: application/json

{
"role": "editor"
}

text

---

## 🎯 Frontend Features

- ✅ User registration with role selection
- ✅ Secure JWT-based login
- ✅ Protected routes with authentication
- ✅ Drag & drop video upload
- ✅ Real-time upload progress
- ✅ Video filtering (status, sensitivity, search)
- ✅ Real-time processing queue
- ✅ HTML5 video player with controls
- ✅ HTTP range request support
- ✅ Dashboard with statistics
- ✅ Video deletion with confirmation
- ✅ Responsive mobile-friendly design

---

## 👑 Admin Features

### Admin Dashboard Tabs
1. **Videos** - Upload and manage videos
2. **User Management** - View all users and change roles
3. **Admin Stats** - System statistics

### Admin Capabilities
- View all registered users
- Change user roles (Viewer ↔ Editor ↔ Admin)
- View user email addresses
- Real-time statistics
- System overview

### Accessing Admin Panel
1. Login as admin user
2. Go to dashboard: http://localhost:5173/dashboard
3. See tabs: Videos, User Management, Admin Stats
4. Admin badge appears in navbar

---

## 🧪 Testing Guide

### Test Users
Admin:

Username: admin

Email: admin@example.com

Password: password123

Role: admin

Editor:

Username: editor

Email: editor@example.com

Password: password123

Role: editor

Viewer:

Username: viewer

Email: viewer@example.com

Password: password123

Role: viewer

text

### Testing Workflow

#### 1. Authentication
1. Open http://localhost:5173
2. Click "Create a new account"
3. Register with test credentials
4. Verify redirect to dashboard
5. Logout and login again

#### 2. Video Upload
1. Click "Upload Video"
2. Drag & drop a video file
3. Add title and description
4. Watch progress bar (0-100%)
5. Verify video in list

#### 3. Real-Time Processing
1. After upload, watch processing queue
2. See progress: 25% → 50% → 75% → 100%
3. Watch status change: "processing" → "completed"
4. See sensitivity flag update

#### 4. Video Streaming
1. Click on a completed video
2. Click play button
3. Test video controls
4. Try fullscreen
5. Test seeking

#### 5. Filtering
1. Go to dashboard
2. Use filter dropdowns
3. Filter by status/sensitivity/search
4. Verify list updates

#### 6. Admin Features
1. Login as admin
2. See three tabs in dashboard
3. Go to User Management
4. Click "Change Role" on user
5. Select new role and save
6. Verify role updates

---

## 🐛 Troubleshooting

### Port 5000 Already in Use
lsof -ti:5000 | xargs kill -9

text

### MongoDB Connection Failed
Start MongoDB
brew services start mongodb-community # macOS
sudo systemctl start mongod # Linux

Or use MongoDB Atlas cloud service
text

### FFmpeg Not Found
brew install ffmpeg # macOS
apt-get install ffmpeg # Ubuntu
choco install ffmpeg # Windows

text

### Socket.io Not Connecting
- Check backend is running
- Verify VITE_API_URL in client/.env.local
- Check browser console for errors

### Video Not Playing
- Ensure video completed processing
- Verify file exists in uploads/ folder
- Check browser console for errors
- Try different video format

### CORS Error
CLIENT_URL=http://localhost:5173

text

### Auth Token Expired
- Re-login to get new token
- Token validity: 7 days
- Token stored in localStorage

---

## 📦 Build & Deployment

### Build Frontend
cd client
npm run build

text

### Environment Variables for Production
NODE_ENV=production
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/video-app
JWT_SECRET=your_production_secret_key_min_32_characters
CLIENT_URL=https://yourdomain.com
PORT=5000

text

### Deployment Platforms

**Backend:**
- Render.com
- Railway
- AWS EC2
- DigitalOcean

**Frontend:**
- Vercel
- Netlify
- GitHub Pages

---

## 🔮 Future Enhancements

- [ ] AWS S3/Cloudinary integration
- [ ] Video compression and format conversion
- [ ] ML-based advanced content analysis
- [ ] Video thumbnails and previews
- [ ] Advanced filtering and search
- [ ] Video sharing and permissions
- [ ] Batch uploads
- [ ] Video editing tools
- [ ] CDN integration
- [ ] Two-factor authentication
- [ ] Email notifications
- [ ] Activity logs
- [ ] API rate limiting

---

## ✅ Success Checklist

- [x] Backend APIs fully functional
- [x] Frontend responsive and complete
- [x] Real-time WebSocket updates
- [x] Video upload and streaming
- [x] User authentication with JWT
- [x] Role-based access control
- [x] Admin panel with user management
- [x] Database models and relationships
- [x] Error handling and validation
- [x] Production-ready code
- [x] Comprehensive documentation

---

## 📄 License

ISC

---

## 👨‍💻 Author

**Akshatt** - Backend & Full-Stack Developer

GitHub: [@northstar-0310](https://github.com/northstar-0310)

---

## 🤝 Support

For issues:
1. Check [Troubleshooting](#troubleshooting) section
2. Review [API Documentation](#api-documentation)
3. Check browser console and backend logs
4. Create GitHub issue with error details

---

**Last Updated:** November 7, 2025  
**Version:** 1.0.0
