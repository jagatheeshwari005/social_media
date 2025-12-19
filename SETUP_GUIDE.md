# Step-by-Step Setup Guide

Follow these steps to get your Instagram clone up and running:

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js installed (v14 or higher) - Check with `node --version`
- ✅ npm installed - Check with `npm --version`
- ✅ MongoDB installed and running - Check with `mongod --version`

## Step 1: Install MongoDB (if not installed)

### Windows:
1. Download MongoDB from https://www.mongodb.com/try/download/community
2. Install MongoDB Community Server
3. MongoDB usually runs as a Windows service automatically
4. If not, start it manually: `mongod`

### Alternative: Use MongoDB Atlas (Cloud)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get your connection string
5. Use it in the `.env` file as `MONGODB_URI`

## Step 2: Backend Setup

1. **Open terminal/command prompt**

2. **Navigate to backend folder:**
   ```bash
   cd "D:\Social Media App\Instagram\backend"
   ```

3. **Install backend dependencies:**
   ```bash
   npm install
   ```
   This will install: express, mongoose, bcryptjs, jsonwebtoken, cors, socket.io, etc.

4. **Create `.env` file in the backend folder:**
   - Copy `.env.example` to `.env`
   - Or create a new file named `.env` with this content:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/instagram
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
   ```
   ⚠️ **Important:** Change `JWT_SECRET` to a random string for security!

5. **Start MongoDB** (if using local MongoDB):
   - If MongoDB is running as a service, it should start automatically
   - Or run: `mongod` in a separate terminal

6. **Start the backend server:**
   ```bash
   npm run dev
   ```
   Or for production:
   ```bash
   npm start
   ```

   You should see:
   ```
   MongoDB Connected
   Server running on port 5000
   ```

7. **Keep this terminal open** - the backend needs to keep running

## Step 3: Frontend Setup

1. **Open a NEW terminal/command prompt** (keep backend running)

2. **Navigate to frontend folder:**
   ```bash
   cd "D:\Social Media App\Instagram\frontend"
   ```

3. **Install frontend dependencies:**
   ```bash
   npm install
   ```
   This will install: react, react-router-dom, axios, socket.io-client, etc.

4. **Create `.env` file in the frontend folder** (optional):
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   REACT_APP_SOCKET_URL=http://localhost:5000
   ```
   Note: These are the default values, so this step is optional.

5. **Start the React development server:**
   ```bash
   npm start
   ```

   The browser should automatically open to `http://localhost:3000`

## Step 4: Test the Application

1. **Sign Up:**
   - Go to `http://localhost:3000/signup`
   - Create a new account with:
     - Username (min 3 characters)
     - Email
     - Password (min 6 characters)

2. **Create a Post:**
   - After signing up, you'll be redirected to the home page
   - Click "Select Image" to choose a photo
   - Add a caption
   - Click "Share Post"

3. **Test Features:**
   - Like posts (heart icon)
   - Add comments
   - Search for users
   - Follow users
   - Send messages
   - Check notifications

## Troubleshooting

### Backend won't start:
- **Error: "MongoDB connection error"**
  - Solution: Make sure MongoDB is running
  - Check: `mongod` command or MongoDB service status
  - Or use MongoDB Atlas connection string

- **Error: "Port 5000 already in use"**
  - Solution: Change PORT in `.env` to another number (e.g., 5001)
  - Update frontend `.env` to match

### Frontend won't start:
- **Error: "Port 3000 already in use"**
  - Solution: Press `Y` when prompted to use another port
  - Or kill the process using port 3000

- **Error: "Cannot connect to API"**
  - Solution: Make sure backend is running on port 5000
  - Check backend terminal for errors
  - Verify `REACT_APP_API_URL` in frontend `.env`

### Images not displaying:
- Currently using base64 encoding (for development)
- In production, set up cloud storage (Cloudinary recommended)
- See README.md for production setup notes

### CORS errors:
- Backend CORS is configured for `http://localhost:3000`
- If using a different port, update CORS in `backend/server.js`

## Next Steps

1. **For Production:**
   - Set up cloud image storage (Cloudinary)
   - Use MongoDB Atlas
   - Deploy backend (Heroku, Railway, etc.)
   - Deploy frontend (Vercel, Netlify, etc.)
   - Update environment variables

2. **Enhancements:**
   - Add image upload to Cloudinary
   - Implement stories feature
   - Add video support
   - Improve UI/UX
   - Add more features from the README

## Quick Commands Reference

```bash
# Backend
cd backend
npm install
npm run dev

# Frontend (in new terminal)
cd frontend
npm install
npm start

# MongoDB (if local)
mongod
```

## Need Help?

- Check the README.md for detailed documentation
- Review error messages in terminal
- Ensure all dependencies are installed
- Verify MongoDB is running
- Check that ports 3000 and 5000 are available

Happy coding! 🚀

