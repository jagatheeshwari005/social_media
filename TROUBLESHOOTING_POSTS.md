# Troubleshooting: Can't Post Photos

## Common Issues and Solutions

### Issue 1: "Failed to create post" Error

**Possible Causes:**
- Backend server not running
- MongoDB not connected
- Image too large
- Authentication token expired

**Solutions:**
1. **Check Backend Server:**
   ```bash
   cd backend
   npm run dev
   ```
   Make sure you see: "Server running on port 5000" and "MongoDB Connected"

2. **Check MongoDB:**
   - Ensure MongoDB is running
   - Check connection string in `backend/.env`

3. **Check Browser Console:**
   - Open browser DevTools (F12)
   - Go to Console tab
   - Look for error messages
   - Check Network tab to see if request is being sent

4. **Try Logging Out and Back In:**
   - Your JWT token might have expired
   - Log out and log back in

### Issue 2: Image Not Loading/Preview Not Showing

**Solutions:**
1. **Check Image Format:**
   - Supported: JPG, JPEG, PNG, GIF, WebP
   - Try a different image file

2. **Check Image Size:**
   - Maximum: 5MB
   - Try compressing the image

3. **Clear Browser Cache:**
   - Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

### Issue 3: "Image is required" Error

**Solutions:**
1. Make sure you click "Select Image" and choose a file
2. Wait for the image preview to appear before clicking "Share Post"
3. If preview doesn't show, try a different image file

### Issue 4: Network/CORS Errors

**Solutions:**
1. **Check API URL:**
   - Verify `REACT_APP_API_URL` in `frontend/.env`
   - Should be: `http://localhost:5000/api`

2. **Check Backend CORS:**
   - Backend should allow requests from `http://localhost:3000`
   - Check `backend/server.js` CORS configuration

### Issue 5: Request Payload Too Large

**Solutions:**
1. **Backend body limit increased:**
   - The server now accepts up to 50MB
   - If still having issues, try a smaller image

2. **Compress Image:**
   - Use an image compressor tool
   - Aim for under 2MB for best performance

## Step-by-Step Debugging

1. **Open Browser DevTools (F12)**
2. **Go to Console Tab:**
   - Look for any red error messages
   - Check if you see "Creating post with image..." message

3. **Go to Network Tab:**
   - Try to create a post
   - Look for a request to `/api/posts`
   - Check the request status:
     - 201 = Success
     - 400 = Bad Request (check error message)
     - 401 = Unauthorized (login again)
     - 500 = Server Error (check backend logs)

4. **Check Backend Terminal:**
   - Look for error messages
   - Should see "Error creating post:" if there's an issue

## Testing the Fix

After applying the fixes:

1. **Restart Backend:**
   ```bash
   # Stop the server (Ctrl+C)
   cd backend
   npm run dev
   ```

2. **Restart Frontend:**
   ```bash
   # Stop the server (Ctrl+C)
   cd frontend
   npm start
   ```

3. **Test Posting:**
   - Select a small image (under 2MB)
   - Add a caption
   - Click "Share Post"
   - Check browser console for messages
   - Check backend terminal for any errors

## Still Having Issues?

1. **Check Backend Logs:**
   - Look at the terminal where backend is running
   - Share any error messages you see

2. **Check Frontend Console:**
   - Open DevTools Console
   - Share any error messages

3. **Verify Setup:**
   - Backend running on port 5000
   - Frontend running on port 3000
   - MongoDB connected
   - User is logged in

## Quick Test

Try this minimal test:
1. Select a very small image (under 500KB)
2. Don't add a caption
3. Click "Share Post"
4. Check if it works

If this works, the issue might be with larger images or captions.

