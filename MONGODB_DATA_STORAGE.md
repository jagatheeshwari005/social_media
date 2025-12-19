# MongoDB Data Storage - Complete Guide

## ✅ All Data is Stored in MongoDB

This application stores **ALL data** in MongoDB using the connection string from your `backend/.env` file.

## Data Collections

### 1. **Users Collection** (`users`)
Stores all user account information:
- Username, email, password (hashed)
- Profile picture URL
- Bio/description
- Arrays of: followers, following, posts, savedPosts
- Timestamps (createdAt, updatedAt)

**Model:** `backend/models/User.js`

### 2. **Posts Collection** (`posts`)
Stores all posts:
- User reference (who created it)
- Image (base64 string or URL)
- Caption
- Arrays of: likes (user IDs), comments (comment IDs), shares
- Timestamps

**Model:** `backend/models/Post.js`

### 3. **Comments Collection** (`comments`)
Stores all comments on posts:
- Post reference
- User reference (who commented)
- Comment text
- Timestamps

**Model:** `backend/models/Comment.js`

### 4. **Messages Collection** (`messages`)
Stores direct messages:
- Sender user reference
- Receiver user reference
- Message content
- Optional post reference (for shared posts)
- Read status
- Timestamps

**Model:** `backend/models/Message.js`

### 5. **Notifications Collection** (`notifications`)
Stores user notifications:
- User reference (who receives it)
- Type (like, comment, follow, message, share)
- From user reference (who triggered it)
- Optional post reference
- Read status
- Timestamps

**Model:** `backend/models/Notification.js`

## Connection Configuration

### Where Connection is Set Up

**File:** `backend/server.js`

```javascript
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/instagram';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
```

### How It Works

1. **Environment Variable:** The app reads `MONGODB_URI` from `backend/.env`
2. **Single Connection:** All models share the same MongoDB connection
3. **Automatic Database Creation:** MongoDB creates the database when you first save data
4. **Collection Creation:** Collections are created automatically when models are used

## Verifying Data Storage

### 1. Check Connection
```bash
cd backend
npm run verify-db
```

This will:
- Verify MongoDB connection
- Show database name
- List all collections
- Count documents in each collection

### 2. Check Server Logs
When you start the server, you should see:
```
📝 Using MongoDB URI from .env file
✅ MongoDB Connected Successfully
📊 Database: instagram
```

### 3. Use MongoDB Compass (GUI Tool)
- Download: https://www.mongodb.com/try/download/compass
- Connect using your `MONGODB_URI` from `.env`
- Browse all collections and documents

### 4. Use MongoDB Shell
```bash
# Connect to your database
mongosh "your_mongodb_uri"

# Or for local MongoDB
mongosh mongodb://localhost:27017/instagram

# List databases
show dbs

# Use your database
use instagram

# List collections
show collections

# View documents
db.users.find()
db.posts.find()
db.comments.find()
db.messages.find()
db.notifications.find()
```

## Data Flow

```
User Action → Frontend → API Request → Backend Route → MongoDB Model → MongoDB Database
                                                              ↓
                                                         Data Stored
                                                              ↓
User Sees Result ← Frontend ← API Response ← Backend Route ← MongoDB Query
```

## Important Notes

1. **All Models Use Same Connection:**
   - User, Post, Comment, Message, Notification models
   - All use `mongoose.model()` which connects to the same database
   - Connection is established once in `server.js`

2. **Data Persistence:**
   - All data persists in MongoDB
   - Data survives server restarts
   - Data is stored permanently until deleted

3. **Database Name:**
   - Specified in your `MONGODB_URI`
   - Example: `mongodb://localhost:27017/instagram` → database: `instagram`
   - Example: `mongodb+srv://.../myapp` → database: `myapp`

4. **No Local Storage:**
   - Images are stored as base64 strings in MongoDB (for now)
   - In production, use cloud storage and store URLs only

## Troubleshooting

### Data Not Saving?

1. **Check MongoDB Connection:**
   ```bash
   npm run verify-db
   ```

2. **Check Server Logs:**
   - Look for MongoDB connection errors
   - Verify connection string is correct

3. **Check .env File:**
   - Ensure `MONGODB_URI` is set correctly
   - No typos in connection string

### Can't See Data?

1. **Check Database Name:**
   - Verify the database name in your connection string
   - Make sure you're looking at the right database

2. **Check Collections:**
   - Collections are created automatically
   - They may not exist until first data is saved

3. **Use MongoDB Compass:**
   - Visual tool to browse your data
   - Easier than command line

## Production Considerations

1. **Use MongoDB Atlas:**
   - Cloud-hosted MongoDB
   - Automatic backups
   - Better security

2. **Image Storage:**
   - Don't store base64 in MongoDB for production
   - Use Cloudinary, AWS S3, or similar
   - Store only image URLs in MongoDB

3. **Backup Strategy:**
   - Set up regular backups
   - MongoDB Atlas has automatic backups
   - For local MongoDB, use `mongodump`

4. **Security:**
   - Use strong passwords
   - Restrict network access
   - Enable authentication
   - Use connection string with credentials

## Summary

✅ **All data is stored in MongoDB**  
✅ **Connection configured in `backend/.env`**  
✅ **All models use the same connection**  
✅ **Data persists across server restarts**  
✅ **Collections created automatically**

Your data is safe and stored in MongoDB! 🎉

