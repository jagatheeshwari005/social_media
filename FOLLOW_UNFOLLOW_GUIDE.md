# Follow/Unfollow Feature Guide

## ✅ Feature: Follow & Unfollow Users

All users can follow and unfollow other users. The follower/following counts update in real-time!

## How It Works

### For All Users:
- ✅ **Follow Button** appears on other users' profiles (not your own)
- ✅ **Follower Count** increases when someone follows you
- ✅ **Following Count** increases when you follow someone
- ✅ **Real-time Updates** - Counts update immediately
- ✅ **Notifications** - Users get notified when someone follows them

## How to Follow/Unfollow

### Step 1: Visit a User's Profile
1. Search for a user in the navbar search bar
2. Click on their profile
3. Or click on their username/avatar from a post

### Step 2: Click Follow/Unfollow
1. On their profile page, you'll see a **"Follow"** button
2. Click it to follow them
3. Button changes to **"Unfollow"**
4. Click again to unfollow

### Step 3: See Updated Counts
- **Followers count** updates immediately
- **Following count** updates for the person who clicked follow
- Changes are saved to MongoDB

## Visual Indicators

### Follow Button States:
- **"Follow"** (Blue button) - Not following this user
- **"Unfollow"** (Gray button) - Currently following this user

### Counts Display:
- **Posts:** Number of posts by this user
- **Followers:** Number of users following this profile
- **Following:** Number of users this profile is following

## Features

✅ **Follow/Unfollow Button** - Visible on all other users' profiles  
✅ **Real-time Count Updates** - Counts update immediately  
✅ **Notifications** - Get notified when someone follows you  
✅ **Persistent** - Follow status saved in MongoDB  
✅ **Optimistic Updates** - UI updates before server confirms  

## Technical Details

### Backend:
- **Endpoint:** `POST /api/users/follow/:userId`
- **Updates:** Both users' follower/following arrays
- **Creates:** Notification for the followed user
- **Returns:** Updated follow status and counts

### Frontend:
- **Button:** Shows "Follow" or "Unfollow" based on status
- **Counts:** Update immediately when button is clicked
- **Refresh:** Profile refreshes to get accurate counts

## Count Updates

When you follow someone:
1. **Their follower count** increases by 1
2. **Your following count** increases by 1
3. **Both counts** update in real-time

When you unfollow someone:
1. **Their follower count** decreases by 1
2. **Your following count** decreases by 1
3. **Both counts** update in real-time

## Notifications

- When User A follows User B:
  - User B gets a notification: "[User A] started following you"
  - Notification appears in User B's notifications page
  - Click notification to visit User A's profile

## Troubleshooting

### Button Not Showing
- **Check:** Are you viewing someone else's profile? (Not your own)
- **Solution:** The button only shows on other users' profiles

### Counts Not Updating
- **Check:** Refresh the page
- **Solution:** Counts should update automatically, but refresh if needed

### Can't Follow Yourself
- **Check:** You're trying to follow your own profile
- **Solution:** This is intentional - you can't follow yourself

### Follow Status Not Saving
- **Check:** Check browser console for errors
- **Solution:** Make sure you're logged in and backend is running

## Summary

✅ **Follow/Unfollow works for all users**  
✅ **Counts update in real-time**  
✅ **Button visible on all profiles (except your own)**  
✅ **Notifications sent when followed**  
✅ **All data saved in MongoDB**

Enjoy following and connecting with other users! 👥

