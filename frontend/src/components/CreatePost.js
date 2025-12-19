import React, { useState } from 'react';
import axios from 'axios';
import './CreatePost.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const CreatePost = ({ onPostCreated }) => {
  const [caption, setCaption] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError('Please select a valid image file (JPG, PNG, GIF, etc.)');
        return;
      }

      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        setError('Image size should be less than 5MB');
        return;
      }

      setError(''); // Clear previous errors
      setImage(file);
      
      const reader = new FileReader();
      reader.onerror = () => {
        setError('Failed to read image file. Please try again.');
        setImage(null);
        setImagePreview(null);
      };
      reader.onloadend = () => {
        if (reader.result) {
          setImagePreview(reader.result);
          setError(''); // Clear any errors on success
        } else {
          setError('Failed to load image preview.');
        }
      };
      reader.readAsDataURL(file);
    } else {
      setImage(null);
      setImagePreview(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) {
      setError('Please select an image');
      return;
    }

    if (!imagePreview) {
      setError('Image preview not loaded. Please select the image again.');
      return;
    }

    setUploading(true);
    setError('');

    try {
      // Convert image to base64 for simplicity
      // In production, you should upload to cloud storage (Cloudinary, AWS S3, etc.)
      const base64Image = imagePreview;

      if (!base64Image || !base64Image.startsWith('data:image/')) {
        setError('Invalid image format. Please select a valid image file.');
        setUploading(false);
        return;
      }

      console.log('Creating post with image...');
      const res = await axios.post(`${API_URL}/posts`, {
        image: base64Image,
        caption: caption || ''
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      console.log('Post created successfully:', res.data);

      // Reset form
      setCaption('');
      setImage(null);
      setImagePreview(null);
      const imageInput = document.getElementById('image-input');
      if (imageInput) {
        imageInput.value = '';
      }

      // Show success message
      alert('Post created successfully!');
      
      // Refresh the feed
      if (onPostCreated) {
        onPostCreated();
      }
    } catch (error) {
      console.error('Error creating post:', error);
      const errorMessage = error.response?.data?.message 
        || error.message 
        || 'Failed to create post. Please check your connection and try again.';
      setError(errorMessage);
      console.error('Full error:', error.response || error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="create-post">
      <form onSubmit={handleSubmit} className="create-post-form">
        <div className="create-post-header">
          <h3>Create New Post</h3>
        </div>
        <div className="create-post-body">
          <div className="image-upload-section">
            {imagePreview ? (
              <img src={imagePreview} alt="Preview" className="image-preview" />
            ) : (
              <label htmlFor="image-input" className="image-upload-label">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
                <span>Select Image</span>
              </label>
            )}
            <input
              id="image-input"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              style={{ display: 'none' }}
            />
            {imagePreview && (
              <button
                type="button"
                onClick={() => {
                  setImage(null);
                  setImagePreview(null);
                  document.getElementById('image-input').value = '';
                }}
                className="remove-image-btn"
              >
                Remove
              </button>
            )}
          </div>
          <textarea
            placeholder="Write a caption..."
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            maxLength={500}
            className="caption-input"
          />
          {error && <div className="error-message">{error}</div>}
          <button
            type="submit"
            disabled={uploading || !image}
            className="submit-post-btn"
          >
            {uploading ? 'Uploading...' : 'Share Post'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePost;

