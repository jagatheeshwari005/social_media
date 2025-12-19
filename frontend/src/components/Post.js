import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import CommentSection from './CommentSection';
import './Post.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const Post = ({ post, currentUser, onPostDeleted }) => {
  const [liked, setLiked] = useState(
    post.likes.some(like => 
      (typeof like === 'object' ? like._id : like) === currentUser._id
    )
  );
  const [likesCount, setLikesCount] = useState(post.likes.length);
  const [showComments, setShowComments] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);

  const handleLike = async () => {
    try {
      const res = await axios.post(`${API_URL}/posts/${post._id}/like`);
      setLiked(res.data.isLiked);
      setLikesCount(res.data.likes);
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await axios.delete(`${API_URL}/posts/${post._id}`);
        onPostDeleted(post._id);
      } catch (error) {
        console.error('Error deleting post:', error);
        alert('Failed to delete post');
      }
    }
  };

  const handleShare = async (receiverId) => {
    try {
      await axios.post(`${API_URL}/messages`, {
        receiverId,
        content: `Check out this post!`,
        postId: post._id
      });
      setShowShareMenu(false);
      alert('Post shared successfully!');
    } catch (error) {
      console.error('Error sharing post:', error);
      alert('Failed to share post');
    }
  };

  const isOwner = post.user._id === currentUser._id;

  return (
    <div className="post">
      <div className="post-header">
        <Link to={`/profile/${post.user._id}`} className="post-user-info">
          <img
            src={post.user.profilePic || '/default-avatar.png'}
            alt={post.user.username}
            className="post-avatar"
          />
          <span className="post-username">{post.user.username}</span>
        </Link>
        {isOwner && (
          <button onClick={handleDelete} className="delete-post-btn">
            Delete
          </button>
        )}
      </div>
      <div className="post-image-container">
        <img src={post.image} alt={post.caption} className="post-image" />
      </div>
      <div className="post-actions">
        <div className="post-actions-left">
          <button
            onClick={handleLike}
            className={`like-btn ${liked ? 'liked' : ''}`}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill={liked ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
          <button
            onClick={() => setShowComments(!showComments)}
            className="comment-btn"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </button>
          <div className="share-menu-container">
            <button
              onClick={() => setShowShareMenu(!showShareMenu)}
              className="share-btn"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
              </svg>
            </button>
            {showShareMenu && (
              <ShareMenu
                postId={post._id}
                onShare={handleShare}
                onClose={() => setShowShareMenu(false)}
              />
            )}
          </div>
        </div>
      </div>
      <div className="post-content">
        <div className="post-likes">{likesCount} likes</div>
        <div className="post-caption">
          <Link to={`/profile/${post.user._id}`} className="caption-username">
            {post.user.username}
          </Link>
          <span>{post.caption}</span>
        </div>
        {post.comments.length > 0 && (
          <button
            onClick={() => setShowComments(!showComments)}
            className="view-comments-btn"
          >
            View all {post.comments.length} comments
          </button>
        )}
      </div>
      {showComments && (
        <CommentSection postId={post._id} comments={post.comments} />
      )}
    </div>
  );
};

const ShareMenu = ({ postId, onShare, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (value) => {
    setSearchQuery(value);
    setError('');

    if (!value.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    try {
      const res = await axios.get(`${API_URL}/users/search?q=${value}`);
      setResults(res.data);
    } catch (err) {
      console.error('Error searching users to share with:', err);
      setError('Failed to search users. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectUser = async (userId) => {
    await onShare(userId);
  };

  return (
    <div className="share-menu">
      <div className="share-menu-header">
        <h4>Share Post</h4>
        <button onClick={onClose} className="close-share-menu">×</button>
      </div>
      <div className="share-menu-content">
        <input
          type="text"
          placeholder="Search users to share with..."
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          className="share-search-input"
        />
        {loading && <p className="share-note">Searching...</p>}
        {error && <p className="share-note" style={{ color: '#ed4956' }}>{error}</p>}
        {!loading && results.length === 0 && searchQuery.trim() && !error && (
          <p className="share-note">No users found.</p>
        )}
        {!loading && results.length > 0 && (
          <div className="share-users-list">
            {results.map((user) => (
              <button
                key={user._id}
                className="share-user-item"
                onClick={() => handleSelectUser(user._id)}
              >
                <img
                  src={user.profilePic || '/default-avatar.png'}
                  alt={user.username}
                  className="share-user-avatar"
                />
                <div className="share-user-info">
                  <span className="share-user-username">{user.username}</span>
                  <span className="share-user-email">{user.email}</span>
                </div>
              </button>
            ))}
          </div>
        )}
        {!searchQuery && !loading && (
          <p className="share-note">
            Search for a user to share this post via Direct Message.
          </p>
        )}
      </div>
    </div>
  );
};

export default Post;

