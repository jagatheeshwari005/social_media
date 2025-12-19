# MongoDB Setup Guide

All data in this application is stored in MongoDB using the connection string from your `.env` file.

## Setting Up MongoDB

### Option 1: MongoDB Atlas (Cloud - Recommended)

1. **Create a MongoDB Atlas Account:**
   - Go to https://www.mongodb.com/cloud/atlas
   - Sign up for a free account

2. **Create a Cluster:**
   - Click "Build a Database"
   - Choose the FREE tier (M0)
   - Select a cloud provider and region
   - Click "Create"

3. **Set Up Database Access:**
   - Go to "Database Access" in the left menu
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Create a username and password (save these!)
   - Set user privileges to "Atlas admin" or "Read and write to any database"
   - Click "Add User"

4. **Set Up Network Access:**
   - Go to "Network Access" in the left menu
   - Click "Add IP Address"
   - For development: Click "Allow Access from Anywhere" (0.0.0.0/0)
   - For production: Add only your server's IP address
   - Click "Confirm"

5. **Get Your Connection String:**
   - Go to "Database" in the left menu
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - It will look like: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`

6. **Update Your .env File:**
   ```env
   MONGODB_URI=mongodb+srv://yourusername:yourpassword@cluster0.xxxxx.mongodb.net/instagram?retryWrites=true&w=majority
   ```
   - Replace `yourusername` with your database username
   - Replace `yourpassword` with your database password
   - Replace `cluster0.xxxxx` with your cluster name
   - The `/instagram` part is the database name (you can change it)

### Option 2: Local MongoDB

1. **Install MongoDB:**
   - Download from https://www.mongodb.com/try/download/community
   - Install MongoDB Community Server
   - Follow installation instructions for your OS

2. **Start MongoDB:**
   - **Windows:** MongoDB usually runs as a service automatically
   - **Mac/Linux:** Run `mongod` in terminal
   - Or start MongoDB service manually

3. **Update Your .env File:**
   ```env
   MONGODB_URI=mongodb://localhost:27017/instagram
   ```
   - `localhost:27017` is the default MongoDB address
   - `instagram` is your database name (you can change it)

## .env File Format

Your `backend/.env` file should look like this:

```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/instagram?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

**Important:**
- Never commit your `.env` file to Git (it's in `.gitignore`)
- Keep your MongoDB password secure
- Use different databases for development and production

## Verifying Connection

When you start the backend server, you should see:

```
📝 Using MongoDB URI from .env file
✅ MongoDB Connected Successfully
📊 Database: instagram
Server running on port 5000
```

If you see errors:
- Check your `.env` file has the correct `MONGODB_URI`
- Verify MongoDB is running (for local) or cluster is active (for Atlas)
- Check network access settings (for Atlas)
- Verify username and password are correct

## Data Storage

All data is stored in MongoDB:

- **Users Collection:** User accounts, profiles, followers, following
- **Posts Collection:** All posts with images, captions, likes, comments
- **Comments Collection:** All comments on posts
- **Messages Collection:** Direct messages between users
- **Notifications Collection:** All user notifications

All collections are automatically created when you first save data.

## Troubleshooting

### Connection Timeout
- Check your internet connection (for Atlas)
- Verify network access IP addresses (for Atlas)
- Check firewall settings

### Authentication Failed
- Verify username and password in connection string
- Check database user permissions in Atlas

### Connection Refused (Local)
- Ensure MongoDB service is running
- Check if MongoDB is listening on port 27017
- Verify MongoDB installation

### Database Not Found
- This is normal! MongoDB creates the database automatically when you first save data
- The database name is specified in your connection string (e.g., `/instagram`)

