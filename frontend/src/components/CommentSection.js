import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import './CommentSection.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const CommentSection = ({ postId, initialComments = [] }) => {
  const { user } = useContext(AuthContext);
  const [comments, setComments] = useState(initialComments);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchComments();
  }, [postId]);

  const fetchComments = async () => {
    try {
      const res = await axios.get(`${API_URL}/comments/${postId}`);
      setComments(res.data);
    } catch (error) {
      console.error('Error fetching comments:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/comments/${postId}`, {
        text: newComment
      });
      setComments([res.data, ...comments]);
      setNewComment('');
    } catch (error) {
      console.error('Error adding comment:', error);
      alert('Failed to add comment');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (commentId) => {
    try {
      await axios.delete(`${API_URL}/comments/${commentId}`);
      setComments(comments.filter(comment => comment._id !== commentId));
    } catch (error) {
      console.error('Error deleting comment:', error);
      alert('Failed to delete comment');
    }
  };

  return (
    <div className="comment-section">
      <div className="comments-list">
        {comments.map((comment) => (
          <div key={comment._id} className="comment-item">
            <img
              src={comment.user.profilePic || '/default-avatar.png'}
              alt={comment.user.username}
              className="comment-avatar"
            />
            <div className="comment-content">
              <div className="comment-text">
                <span className="comment-username">{comment.user.username}</span>
                <span>{comment.text}</span>
              </div>
              <div className="comment-meta">
                <span className="comment-time">
                  {new Date(comment.createdAt).toLocaleDateString()}
                </span>
                {comment.user._id === user._id && (
                  <button
                    onClick={() => handleDelete(comment._id)}
                    className="delete-comment-btn"
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="comment-form">
        <input
          type="text"
          placeholder="Add a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          className="comment-input"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !newComment.trim()}
          className="comment-submit-btn"
        >
          Post
        </button>
      </form>
    </div>
  );
};

export default CommentSection;

