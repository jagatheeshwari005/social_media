# Environment Variables Setup

## Required .env File

Create a `.env` file in the `backend` folder with the following variables:

```env
# Server Port
PORT=5000

# MongoDB Connection String
# For MongoDB Atlas (Cloud):
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/instagram?retryWrites=true&w=majority

# For Local MongoDB:
# MONGODB_URI=mongodb://localhost:27017/instagram

# JWT Secret Key (Change this to a random string!)
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

## How to Create .env File

1. **Copy the example file:**
   ```bash
   cd backend
   copy .env.example .env
   ```
   Or on Mac/Linux:
   ```bash
   cp .env.example .env
   ```

2. **Edit the .env file:**
   - Open `.env` in a text editor
   - Replace `MONGODB_URI` with your actual MongoDB connection string
   - Replace `JWT_SECRET` with a strong random string
   - Save the file

3. **Verify it's working:**
   - Start the server: `npm run dev`
   - You should see: "📝 Using MongoDB URI from .env file"
   - Then: "✅ MongoDB Connected Successfully"

## MongoDB Connection String Examples

### MongoDB Atlas (Cloud)
```
MONGODB_URI=mongodb+srv://myuser:mypassword@cluster0.abc123.mongodb.net/instagram?retryWrites=true&w=majority
```

### Local MongoDB
```
MONGODB_URI=mongodb://localhost:27017/instagram
```

### Local MongoDB with Authentication
```
MONGODB_URI=mongodb://username:password@localhost:27017/instagram?authSource=admin
```

## Security Notes

- ⚠️ **Never commit .env to Git** (it's already in .gitignore)
- 🔒 **Keep JWT_SECRET secret** - Use a long random string
- 🔐 **Protect MongoDB credentials** - Don't share your connection string
- 🌐 **For production:** Use environment variables on your hosting platform

## Generating a Secure JWT_SECRET

You can generate a secure random string using:

**Node.js:**
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

**Online:**
- Use a password generator
- Generate at least 32 characters
- Use a mix of letters, numbers, and symbols

