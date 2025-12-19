const express = require('express');
const auth = require('../middleware/auth');
const Post = require('../models/Post');
const User = require('../models/User');
const Notification = require('../models/Notification');
const router = express.Router();

// Create post
router.post('/', auth, async (req, res) => {
  try {
    const { image, caption } = req.body;

    // Validate image
    if (!image) {
      return res.status(400).json({ message: 'Image is required' });
    }

    // Validate image format (should be base64 data URL)
    if (typeof image !== 'string' || !image.startsWith('data:image/')) {
      return res.status(400).json({ message: 'Invalid image format. Please select a valid image file.' });
    }

    // Check image size (base64 is ~33% larger than original)
    const base64Size = (image.length * 3) / 4;
    if (base64Size > 10 * 1024 * 1024) { // 10MB limit
      return res.status(400).json({ message: 'Image is too large. Maximum size is 10MB.' });
    }

    const post = new Post({
      user: req.user._id,
      image,
      caption: caption || ''
    });

    await post.save();

    // Add post to user's posts array
    await User.findByIdAndUpdate(req.user._id, {
      $push: { posts: post._id }
    });

    // Notify all followers about the new post
    const postCreator = await User.findById(req.user._id);
    if (postCreator.followers && postCreator.followers.length > 0) {
      const notifications = postCreator.followers.map(followerId => ({
        user: followerId,
        type: 'post',
        from: req.user._id,
        post: post._id
      }));
      
      await Notification.insertMany(notifications);
    }

    const populatedPost = await Post.findById(post._id)
      .populate('user', 'username profilePic');

    res.status(201).json(populatedPost);
  } catch (error) {
    console.error('Error creating post:', error);
    res.status(500).json({ message: error.message || 'Failed to create post. Please try again.' });
  }
});

// Get all posts (feed) - Show posts from ALL users
router.get('/feed', auth, async (req, res) => {
  try {
    // Get all posts from all users (public feed)
    const posts = await Post.find({})
      .populate('user', 'username profilePic')
      .populate('likes', 'username profilePic')
      .populate({
        path: 'comments',
        populate: {
          path: 'user',
          select: 'username profilePic'
        }
      })
      .sort({ createdAt: -1 })
      .limit(50); // Increased limit to show more posts

    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single post
router.get('/:postId', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId)
      .populate('user', 'username profilePic')
      .populate('likes', 'username profilePic')
      .populate({
        path: 'comments',
        populate: {
          path: 'user',
          select: 'username profilePic'
        }
      });

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Like/Unlike post
router.post('/:postId/like', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const isLiked = post.likes.includes(req.user._id);

    if (isLiked) {
      // Unlike
      post.likes = post.likes.filter(
        id => id.toString() !== req.user._id.toString()
      );
    } else {
      // Like
      post.likes.push(req.user._id);

      // Create notification (only if not own post)
      if (post.user.toString() !== req.user._id.toString()) {
        const notification = new Notification({
          user: post.user,
          type: 'like',
          from: req.user._id,
          post: post._id
        });
        await notification.save();
      }
    }

    await post.save();

    res.json({ 
      message: isLiked ? 'Post unliked' : 'Post liked',
      likes: post.likes.length,
      isLiked: !isLiked
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete post
router.delete('/:postId', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Post.findByIdAndDelete(req.params.postId);

    // Remove from user's posts array
    await User.findByIdAndUpdate(req.user._id, {
      $pull: { posts: req.params.postId }
    });

    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

