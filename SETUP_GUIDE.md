# StudyQuest - Complete Implementation Guide

## ✅ What Has Been Implemented

### Backend Setup
- ✅ MongoDB models (User, Quiz, Leaderboard)
- ✅ Authentication system (JWT + bcrypt)
- ✅ PDF upload and text extraction utilities
- ✅ All API routes and controllers
- ✅ Admin dashboard APIs
- ✅ Groq AI integration for question generation

### Frontend Setup
- ✅ Context API for authentication
- ✅ Toast notifications
- ✅ Protected routes
- ✅ Login/Signup pages
- ✅ Admin login & dashboard
- ✅ PDF uploader component
- ✅ API services

## 📦 Installation Steps

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

This installs:
- `mongoose` - MongoDB ORM
- `bcryptjs` - Password hashing
- `jsonwebtoken` - JWT authentication
- `multer` - File upload handling
- `pdf-parse` - PDF text extraction
- `groq-sdk` - AI question generation
- `express` & `cors` - Server and CORS

### 2. Install Frontend Dependencies

```bash
npm install
```

This installs:
- `react-router-dom` - Client-side routing
- `axios` - HTTP client

### 3. Setup MongoDB

**Option A: Local MongoDB**
```bash
# Windows
# Download from https://www.mongodb.com/try/download/community
# Run MongoDB server on default port 27017

# macOS (with Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/studyquest`
4. Update `.env`: `MONGODB_URI=your_connection_string`

### 4. Configure Environment Variables

**Backend (.env)**
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/studyquest
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345678
JWT_EXPIRE=7d
GROQ_API_KEY=your_actual_groq_api_key_here
MAX_FILE_SIZE=10485760
FRONTEND_URL=http://localhost:5173
```

**Frontend (.env if needed)**
```
VITE_API_URL=http://localhost:5000
```

### 5. Create Admin User

Run this in MongoDB (via MongoDB Compass or CLI):

```javascript
// Use 'studyquest' database
db.users.insertOne({
  username: "admin",
  email: "admin@studyquest.com",
  password: "$2a$10$...", // bcrypt hash of "admin123"
  role: "admin",
  level: 10,
  xp: 5000,
  totalQuizzes: 100,
  totalScore: 8500,
  streak: 30,
  createdAt: new Date(),
  updatedAt: new Date()
})
```

Or use this Python script to hash the password:
```python
import bcrypt
password = "admin123"
hashed = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt(10))
print(hashed.decode('utf-8'))
```

## 🚀 Running the Application

### Terminal 1 - Start Backend Server

```bash
cd backend
npm start
# Server will run on http://localhost:5000
```

### Terminal 2 - Start Frontend Dev Server

```bash
npm run dev
# Frontend will run on http://localhost:5173
```

## 📚 API Routes Summary

### Authentication
- `POST /api/auth/register` - User signup
- `POST /api/auth/login` - User login
- `POST /api/auth/admin-login` - Admin login
- `GET /api/auth/me` - Get current user (protected)

### AI & Question Generation
- `POST /api/ai/generate-from-topic` - Generate questions from topic
- `POST /api/ai/generate-from-pdf` - Generate questions from PDF (protected, requires multipart/form-data)

### Quiz
- `POST /api/quiz/save` - Save quiz result (protected)
- `GET /api/quiz/history` - Get user quiz history (protected)
- `GET /api/quiz/stats` - Get user statistics (protected)

### Admin (Protected + Admin Role Required)
- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/admin/users` - Get all users
- `DELETE /api/admin/users/:userId` - Delete user
- `PUT /api/admin/users/:userId/role` - Update user role
- `GET /api/admin/leaderboard` - Get leaderboard

## 🎯 Feature Usage

### PDF Upload & AI Question Generation

1. User logs in
2. Goes to "AI Mock Test" section
3. Switches to "Upload Material" tab
4. Drags & drops PDF (or clicks to browse)
5. Selects number of questions (3-10)
6. Clicks "Generate Questions"
7. Questions generated from PDF content
8. Takes quiz and saves results

### User Login System

1. New user: Click "Sign up"
2. Fill username, email, password
3. Account created, auto-logged in
4. Existing user: Click "Login" with email & password
5. JWT token stored in localStorage
6. Sent in `Authorization: Bearer token` header with all requests

### Admin Dashboard

1. Click "Admin Login" link on login page
2. Enter admin email & password
3. Redirected to `/admin` dashboard
4. View:
   - Total users, quizzes, new users this month
   - Top 10 users by score
   - Recent quizzes
   - Delete users
   - View leaderboard

## 🔒 Security Features

- ✅ Passwords hashed with bcrypt (10 salt rounds)
- ✅ JWT tokens for session management (7 day expiry)
- ✅ Protected routes (must be authenticated)
- ✅ Admin-only routes (role-based access)
- ✅ PDF file size validation (10MB max)
- ✅ File type validation (PDF only)
- ✅ CORS configured for frontend domain

## 📁 Project Structure

```
studyquest/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Quiz.js
│   │   └── Leaderboard.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── quizController.js
│   │   ├── aiController.js
│   │   └── adminController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── quiz.js
│   │   ├── ai.js
│   │   └── admin.js
│   ├── utils/
│   │   └── pdfParser.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── src/
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── ToastContext.jsx
│   ├── hooks/
│   │   ├── useAuth.js
│   │   └── useToast.js
│   ├── components/
│   │   ├── Toast.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── PDFUploader.jsx
│   ├── pages/
│   │   ├── LoginPage.jsx
│   │   ├── SignupPage.jsx
│   │   ├── AdminLoginPage.jsx
│   │   ├── AdminDashboard.jsx
│   │   └── Dashboard.jsx (existing)
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── package.json
└── vite.config.js
```

## 🐛 Troubleshooting

### MongoDB Connection Error
- Check MongoDB is running: `mongod` or `brew services list`
- Verify connection string in `.env`
- For Atlas, whitelist your IP in cluster settings

### CORS Error
- Backend `CORS_ORIGIN` must match frontend URL
- Default: `http://localhost:5173`

### PDF Upload Not Working
- Ensure `pdf-parse` is installed: `npm install pdf-parse`
- Check file size < 10MB
- Verify `Content-Type: multipart/form-data` in request

### JWT Token Issues
- Token must be sent in `Authorization: Bearer <token>` header
- Token stored in `localStorage` after login
- Token expires in 7 days (can be configured)

### Groq API Errors
- Verify `GROQ_API_KEY` is set correctly in `.env`
- Check API key is active (not revoked)
- Groq API rate limits: check documentation

## 🔄 Next Steps (Optional Enhancements)

1. **Email Verification**: Add nodemailer for email verification
2. **Password Reset**: Implement forgot password flow
3. **Study Groups**: Add real-time collaboration
4. **Notifications**: Add email/push notifications
5. **Payment Integration**: Stripe for premium features
6. **Social Login**: Google/GitHub OAuth
7. **Mobile App**: React Native version
8. **Analytics**: More detailed performance metrics

## 📞 Support

For issues:
1. Check `.env` files are configured
2. Ensure all dependencies are installed
3. Check terminal for error messages
4. Verify backend & frontend are running on correct ports
5. Clear browser cache/localStorage if needed

