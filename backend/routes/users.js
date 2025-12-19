const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User');
const Notification = require('../models/Notification');
const router = express.Router();

// Get user profile
router.get('/profile/:userId', auth, async (req, res) => {
  try {
    const user = await User.findById(req.params.userId)
      .select('-password')
      .populate('followers', 'username profilePic')
      .populate('following', 'username profilePic')
      .populate({
        path: 'posts',
        populate: {
          path: 'user',
          select: 'username profilePic'
        }
      });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update user profile
router.put('/profile', auth, async (req, res) => {
  try {
    const { username, bio, profilePic } = req.body;
    const user = await User.findById(req.user._id);

    // Validate username if provided
    if (username) {
      if (username.length < 3 || username.length > 30) {
        return res.status(400).json({ message: 'Username must be between 3 and 30 characters' });
      }
      // Check if username is already taken by another user
      const existingUser = await User.findOne({ username, _id: { $ne: req.user._id } });
      if (existingUser) {
        return res.status(400).json({ message: 'Username is already taken' });
      }
      user.username = username;
    }
    
    if (bio !== undefined) {
      if (bio.length > 150) {
        return res.status(400).json({ message: 'Bio must be 150 characters or less' });
      }
      user.bio = bio;
    }
    
    // Validate profile picture if provided
    if (profilePic) {
      // Check if it's a valid base64 image or URL
      if (profilePic.startsWith('data:image/')) {
        // Validate base64 image size (2MB limit)
        const base64Size = (profilePic.length * 3) / 4;
        if (base64Size > 2 * 1024 * 1024) {
          return res.status(400).json({ message: 'Profile picture is too large. Maximum size is 2MB.' });
        }
      }
      user.profilePic = profilePic;
    }

    await user.save();

    res.json({
      id: user._id,
      username: user.username,
      email: user.email,
      profilePic: user.profilePic,
      bio: user.bio
    });
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ message: error.message || 'Failed to update profile' });
  }
});

// Follow user
router.post('/follow/:userId', auth, async (req, res) => {
  try {
    const targetUser = await User.findById(req.params.userId);
    const currentUser = await User.findById(req.user._id);

    if (!targetUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (targetUser._id.toString() === currentUser._id.toString()) {
      return res.status(400).json({ message: 'Cannot follow yourself' });
    }

    const isFollowing = currentUser.following.includes(targetUser._id);

    if (isFollowing) {
      // Unfollow
      currentUser.following = currentUser.following.filter(
        id => id.toString() !== targetUser._id.toString()
      );
      targetUser.followers = targetUser.followers.filter(
        id => id.toString() !== currentUser._id.toString()
      );
    } else {
      // Follow
      currentUser.following.push(targetUser._id);
      targetUser.followers.push(currentUser._id);

      // Create notification
      const notification = new Notification({
        user: targetUser._id,
        type: 'follow',
        from: currentUser._id
      });
      await notification.save();
    }

    await currentUser.save();
    await targetUser.save();

    // Refresh both users to get updated counts
    const updatedTargetUser = await User.findById(req.params.userId)
      .select('followers following');
    const updatedCurrentUser = await User.findById(req.user._id)
      .select('following');

    res.json({ 
      message: isFollowing ? 'Unfollowed successfully' : 'Followed successfully',
      following: !isFollowing,
      followerCount: updatedTargetUser.followers.length,
      followingCount: updatedCurrentUser.following.length
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Search users
router.get('/search', auth, async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.json([]);
    }

    const users = await User.find({
      $or: [
        { username: { $regex: q, $options: 'i' } },
        { email: { $regex: q, $options: 'i' } }
      ]
    })
    .select('username profilePic bio followers following')
    .limit(20);

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get current user
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

