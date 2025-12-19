const express = require('express');
const auth = require('../middleware/auth');
const Message = require('../models/Message');
const Post = require('../models/Post');
const Notification = require('../models/Notification');
const router = express.Router();

// Send message (share post)
router.post('/', auth, async (req, res) => {
  try {
    const { receiverId, content, postId } = req.body;

    const message = new Message({
      sender: req.user._id,
      receiver: receiverId,
      content,
      post: postId || null
    });

    await message.save();

    // Create notification
    const notification = new Notification({
      user: receiverId,
      type: postId ? 'share' : 'message',
      from: req.user._id,
      post: postId || null
    });
    await notification.save();

    // If sharing a post, update post shares
    if (postId) {
      await Post.findByIdAndUpdate(postId, {
        $push: {
          shares: {
            user: req.user._id,
            sharedAt: new Date()
          }
        }
      });
    }

    const populatedMessage = await Message.findById(message._id)
      .populate('sender', 'username profilePic')
      .populate('receiver', 'username profilePic')
      .populate('post', 'image caption');

    res.status(201).json(populatedMessage);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get conversations
router.get('/conversations', auth, async (req, res) => {
  try {
    const conversations = await Message.find({
      $or: [
        { sender: req.user._id },
        { receiver: req.user._id }
      ]
    })
    .populate('sender', 'username profilePic')
    .populate('receiver', 'username profilePic')
    .populate('post', 'image caption')
    .sort({ createdAt: -1 });

    // Group by conversation partner
    const conversationMap = {};
    conversations.forEach(msg => {
      const partnerId = msg.sender._id.toString() === req.user._id.toString()
        ? msg.receiver._id.toString()
        : msg.sender._id.toString();
      
      if (!conversationMap[partnerId]) {
        conversationMap[partnerId] = {
          user: msg.sender._id.toString() === req.user._id.toString() 
            ? msg.receiver 
            : msg.sender,
          messages: [],
          unreadCount: 0
        };
      }
      
      conversationMap[partnerId].messages.push(msg);
      if (!msg.read && msg.receiver._id.toString() === req.user._id.toString()) {
        conversationMap[partnerId].unreadCount++;
      }
    });

    res.json(Object.values(conversationMap));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get messages with a specific user
router.get('/:userId', auth, async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [
        { sender: req.user._id, receiver: req.params.userId },
        { sender: req.params.userId, receiver: req.user._id }
      ]
    })
    .populate('sender', 'username profilePic')
    .populate('receiver', 'username profilePic')
    .populate('post', 'image caption')
    .sort({ createdAt: 1 });

    // Mark messages as read
    await Message.updateMany(
      { sender: req.params.userId, receiver: req.user._id, read: false },
      { read: true }
    );

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

