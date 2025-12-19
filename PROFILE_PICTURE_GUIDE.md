# Profile Picture Upload Guide

## ✅ Feature: Upload & Update Profile Pictures

You can now upload JPG (or PNG/GIF) images as your profile picture and update them anytime!

## How to Upload/Change Profile Picture

### Step 1: Go to Your Profile
1. Click on your profile picture in the navbar
2. Or navigate to `/profile/[your-user-id]`

### Step 2: Edit Profile
1. Click the **"Edit Profile"** button
2. You'll see an edit form appear

### Step 3: Upload New Picture
1. While editing, you'll see a **"Change Photo"** button above your profile picture
2. Click **"Change Photo"**
3. Select a JPG, PNG, or GIF image from your computer
4. The image will be previewed immediately
5. Maximum file size: **2MB**

### Step 4: Save Changes
1. Make any other changes (username, bio) if needed
2. Click **"Save Changes"** button
3. Your profile picture will be updated immediately!

## Features

✅ **Upload JPG/PNG/GIF images**  
✅ **Preview before saving**  
✅ **Update anytime** - Change your picture whenever you want  
✅ **Immediate update** - Picture updates across the app instantly  
✅ **File validation** - Checks file type and size  
✅ **Base64 storage** - Stored in MongoDB (same as posts)

## Image Requirements

- **Formats:** JPG, JPEG, PNG, GIF
- **Maximum Size:** 2MB
- **Recommended:** Square images (1:1 ratio) work best for circular avatars

## How It Works

1. **Upload:** Select image file from your computer
2. **Convert:** Image is converted to base64 format
3. **Preview:** You see preview immediately
4. **Save:** Image is stored in MongoDB when you save
5. **Update:** Picture appears everywhere instantly

## Updating Your Picture Later

1. Go to your profile
2. Click "Edit Profile"
3. Click "Change Photo"
4. Select a new image
5. Click "Save Changes"

Your old picture will be replaced with the new one!

## Technical Details

- **Storage:** Base64 encoded images stored in MongoDB
- **Format:** `data:image/jpeg;base64,...` format
- **Location:** Stored in `users` collection, `profilePic` field
- **Update:** Can be changed anytime via profile edit

## Troubleshooting

### "Image size should be less than 2MB"
- **Solution:** Compress your image or use a smaller file
- Use an image compressor tool online

### "Please select a valid image file"
- **Solution:** Make sure you're selecting a JPG, PNG, or GIF file
- Check the file extension

### Picture not updating
- **Solution:** Refresh the page after saving
- Check browser console for errors

### Preview not showing
- **Solution:** Make sure the file is a valid image
- Try a different image file

## Notes

- Profile pictures are stored as base64 strings (same as posts)
- For production, consider using cloud storage (Cloudinary, AWS S3)
- Images are automatically optimized for display
- Old pictures are replaced when you upload new ones

Enjoy your new profile picture feature! 📸

