# Instagram Clone - MERN Stack Social Media Application

A full-featured Instagram-like social media application built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- ✅ **Authentication**: Signup/Login with JWT tokens
- ✅ **User Profiles**: Profile pictures, bio, email, and user information
- ✅ **Posts**: Create, view, and delete posts with images and captions
- ✅ **Likes**: Like and unlike posts
- ✅ **Comments**: Add and delete comments on posts
- ✅ **Follow/Unfollow**: Follow and unfollow other users
- ✅ **Direct Messaging**: Send messages and share posts via DM
- ✅ **Feed**: Auto-refreshing feed showing posts from followed users
- ✅ **Notifications**: Real-time notifications for likes, comments, follows, and messages
- ✅ **Search**: Search for users by username or email

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Socket.io for real-time messaging
- bcryptjs for password hashing

### Frontend
- React
- React Router for navigation
- Axios for API calls
- Socket.io-client for real-time features
- CSS for styling

## Project Structure

```
Instagram/
├── backend/
│   ├── models/          # MongoDB models (User, Post, Comment, Message, Notification)
│   ├── routes/          # API routes
│   ├── middleware/      # Authentication middleware
│   ├── server.js        # Express server setup
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/  # Reusable React components
│   │   ├── pages/       # Page components
│   │   ├── context/     # React Context (AuthContext)
│   │   └── App.js
│   └── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Step 1: Clone the Repository
```bash
cd "D:\Social Media App\Instagram"
```

### Step 2: Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/instagram
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

4. Start MongoDB (if running locally):
```bash
# On Windows, make sure MongoDB service is running
# Or start MongoDB manually:
mongod
```

5. Start the backend server:
```bash
npm run dev
# or
npm start
```

The backend server will run on `http://localhost:5000`

### Step 3: Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (optional):
```bash
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

4. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users/me` - Get current user
- `GET /api/users/profile/:userId` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `POST /api/users/follow/:userId` - Follow/Unfollow user
- `GET /api/users/search?q=query` - Search users

### Posts
- `POST /api/posts` - Create a new post
- `GET /api/posts/feed` - Get feed posts
- `GET /api/posts/:postId` - Get single post
- `POST /api/posts/:postId/like` - Like/Unlike post
- `DELETE /api/posts/:postId` - Delete post

### Comments
- `POST /api/comments/:postId` - Add comment
- `GET /api/comments/:postId` - Get comments
- `DELETE /api/comments/:commentId` - Delete comment

### Messages
- `POST /api/messages` - Send message
- `GET /api/messages/conversations` - Get all conversations
- `GET /api/messages/:userId` - Get messages with user

### Notifications
- `GET /api/notifications` - Get all notifications
- `PUT /api/notifications/:notificationId/read` - Mark as read
- `PUT /api/notifications/read-all` - Mark all as read
- `GET /api/notifications/unread-count` - Get unread count

## Usage Guide

### 1. Sign Up / Login
- Navigate to `/signup` to create a new account
- Or go to `/login` to sign in with existing credentials

### 2. Create a Post
- On the home page, use the "Create New Post" section
- Select an image (currently accepts base64 - in production, use cloud storage)
- Add a caption
- Click "Share Post"

### 3. Interact with Posts
- Click the heart icon to like/unlike
- Click the comment icon to view/add comments
- Click the share icon to share via DM
- Delete your own posts using the delete button

### 4. Follow Users
- Search for users in the navbar search bar
- Visit their profile and click "Follow"
- Their posts will appear in your feed

### 5. Direct Messaging
- Click the message icon in the navbar
- Select a conversation or start a new one
- Share posts by using the share button on posts

### 6. View Notifications
- Click the notification bell icon
- See all your notifications (likes, comments, follows, messages)
- Mark notifications as read

## Important Notes

### Image Storage
Currently, images are stored as base64 strings in the database. For production:
- Use cloud storage services (Cloudinary, AWS S3, etc.)
- Update the `CreatePost` component to upload to cloud storage
- Store only the image URL in the database

### Environment Variables
Make sure to:
- Change `JWT_SECRET` to a strong, random string in production
- Use MongoDB Atlas for production instead of local MongoDB
- Set up proper CORS settings for production

### Security Enhancements
For production, consider:
- Input validation and sanitization
- Rate limiting
- File upload size limits
- HTTPS
- Environment-specific configurations

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally
- Check the `MONGODB_URI` in `.env`
- For MongoDB Atlas, use the connection string provided

### CORS Errors
- Ensure backend CORS is configured correctly
- Check that frontend API URL matches backend URL

### Socket.io Connection Issues
- Verify both backend and frontend Socket.io URLs match
- Check that the backend server is running

## Future Enhancements

- [ ] Image upload to cloud storage (Cloudinary)
- [ ] Stories feature
- [ ] Video posts
- [ ] Hashtags and mentions
- [ ] Post editing
- [ ] Advanced search filters
- [ ] Push notifications
- [ ] Email notifications
- [ ] User blocking/reporting
- [ ] Post saving/bookmarking

## License

This project is open source and available for educational purposes.

## Support

For issues or questions, please check the code comments or create an issue in the repository.

