import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Post from '../components/Post';
import axios from 'axios';
import './Profile.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const Profile = () => {
  const { userId } = useParams();
  const { user: currentUser } = useContext(AuthContext);
  const [profileUser, setProfileUser] = useState(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    username: '',
    bio: '',
    profilePic: ''
  });
  const [profilePicFile, setProfilePicFile] = useState(null);
  const [profilePicPreview, setProfilePicPreview] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  const fetchProfile = async () => {
    try {
      const res = await axios.get(`${API_URL}/users/profile/${userId}`);
      const profileData = res.data;
      setProfileUser(profileData);

      // Safely determine if current user is following this profile
      if (currentUser && profileData.followers) {
        const isCurrentlyFollowing = profileData.followers.some((f) => {
          const id =
            typeof f === 'object' ? f._id?.toString() : f?.toString();
          return id === currentUser._id?.toString();
        });
        setIsFollowing(isCurrentlyFollowing);
      } else {
        setIsFollowing(false);
      }
      setEditForm({
        username: res.data.username,
        bio: res.data.bio || '',
        profilePic: res.data.profilePic || ''
      });
      setProfilePicPreview(res.data.profilePic || null);
      setProfilePicFile(null);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    try {
      if (!currentUser) {
        alert('Please log in again to follow users.');
        return;
      }

      const res = await axios.post(`${API_URL}/users/follow/${userId}`);
      setIsFollowing(res.data.following);
      
      // Immediately update the counts in the UI
      if (profileUser) {
        const updatedFollowers = res.data.following 
          ? [...(profileUser.followers || []), currentUser._id]
          : (profileUser.followers || []).filter(
              f => {
                const followerId = typeof f === 'object' ? f._id?.toString() : f?.toString();
                return followerId !== currentUser?._id?.toString();
              }
            );
        
        setProfileUser({
          ...profileUser,
          followers: updatedFollowers,
          followersCount: updatedFollowers.length
        });
      }
      
      // Refresh profile to get accurate counts from server
      fetchProfile();
    } catch (error) {
      console.error('Error following/unfollowing:', error);
      alert(error.response?.data?.message || 'Failed to follow/unfollow user');
    }
  };

  const handleProfilePicChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file (JPG, PNG, etc.)');
        return;
      }

      // Validate file size (2MB limit for profile pics)
      if (file.size > 2 * 1024 * 1024) {
        alert('Image size should be less than 2MB');
        return;
      }

      setProfilePicFile(file);
      
      const reader = new FileReader();
      reader.onerror = () => {
        alert('Failed to read image file. Please try again.');
        setProfilePicFile(null);
        setProfilePicPreview(null);
      };
      reader.onloadend = () => {
        if (reader.result) {
          setProfilePicPreview(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    try {
      setUploading(true);
      
      // If a new profile picture was selected, use it; otherwise use existing
      const profilePicToSave = profilePicPreview || editForm.profilePic;

      const updateData = {
        username: editForm.username,
        bio: editForm.bio,
        profilePic: profilePicToSave
      };

      await axios.put(`${API_URL}/users/profile`, updateData);
      
      setEditing(false);
      setProfilePicFile(null);
      fetchProfile();
      
      // Refresh to update current user context and show updated picture
      window.location.reload();
    } catch (error) {
      console.error('Error updating profile:', error);
      alert(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading-container">
          <div className="loading">Loading profile...</div>
        </div>
      </>
    );
  }

  if (!profileUser) {
    return (
      <>
        <Navbar />
        <div className="loading-container">
          <div className="loading">User not found</div>
        </div>
      </>
    );
  }

  const isOwnProfile =
    currentUser && userId && userId.toString() === currentUser._id?.toString();

  return (
    <>
      <Navbar />
      <div className="profile-container">
        <div className="profile-header">
          <div className="profile-avatar-section">
            <img
              src={profilePicPreview || profileUser.profilePic || '/default-avatar.png'}
              alt={profileUser.username}
              className="profile-avatar"
            />
            {editing && isOwnProfile && (
              <label htmlFor="profile-pic-upload" className="change-profile-pic-btn">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
                {profilePicFile ? 'Change Photo' : 'Change Photo'}
              </label>
            )}
            <input
              id="profile-pic-upload"
              type="file"
              accept="image/jpeg,image/jpg,image/png,image/gif"
              onChange={handleProfilePicChange}
              style={{ display: 'none' }}
            />
          </div>
          <div className="profile-info">
            <div className="profile-header-top">
              <h1 className="profile-username">{profileUser.username}</h1>
              {isOwnProfile ? (
                <button
                  onClick={() => setEditing(!editing)}
                  className="edit-profile-btn"
                >
                  {editing ? 'Cancel' : 'Edit Profile'}
                </button>
              ) : (
                <button 
                  onClick={handleFollow} 
                  className={`follow-btn ${isFollowing ? 'following' : ''}`}
                  disabled={!currentUser}
                >
                  {isFollowing ? 'Unfollow' : 'Follow'}
                </button>
              )}
            </div>
            {editing ? (
              <div className="edit-profile-form">
                <div className="form-group">
                  <label>Username</label>
                  <input
                    type="text"
                    placeholder="Username"
                    value={editForm.username}
                    onChange={(e) =>
                      setEditForm({ ...editForm, username: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label>Bio</label>
                  <textarea
                    placeholder="Write a bio..."
                    value={editForm.bio}
                    onChange={(e) =>
                      setEditForm({ ...editForm, bio: e.target.value })
                    }
                    maxLength={150}
                  />
                  <span className="char-count">{editForm.bio.length}/150</span>
                </div>
                <div className="form-group">
                  <label>Profile Picture</label>
                  <div className="profile-pic-upload-info">
                    {profilePicFile ? (
                      <div className="upload-success">
                        <span>✓ New photo selected: {profilePicFile.name}</span>
                        <button
                          type="button"
                          onClick={() => {
                            setProfilePicFile(null);
                            setProfilePicPreview(editForm.profilePic || null);
                            document.getElementById('profile-pic-upload').value = '';
                          }}
                          className="remove-pic-btn"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <p className="upload-hint">
                        Click "Change Photo" above the avatar to upload a new JPG image
                      </p>
                    )}
                  </div>
                </div>
                <button 
                  onClick={handleEdit} 
                  className="save-profile-btn"
                  disabled={uploading}
                >
                  {uploading ? 'Saving...' : 'Save Changes'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditing(false);
                    setProfilePicFile(null);
                    setProfilePicPreview(profileUser.profilePic || null);
                    fetchProfile();
                  }}
                  className="cancel-profile-btn"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <>
                <div className="profile-stats">
                  <div className="stat">
                    <span className="stat-value">{profileUser.posts?.length || 0}</span>
                    <span className="stat-label">posts</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">
                      {profileUser.followers?.length || 0}
                    </span>
                    <span className="stat-label">followers</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">
                      {profileUser.following?.length || 0}
                    </span>
                    <span className="stat-label">following</span>
                  </div>
                </div>
                {profileUser.bio && (
                  <div className="profile-bio">
                    <p>{profileUser.bio}</p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
        <div className="profile-posts">
          <h2 className="posts-header">Posts</h2>
          {profileUser.posts && profileUser.posts.length > 0 ? (
            <div className="posts-grid">
              {profileUser.posts.map((post) => (
                <Post
                  key={post._id}
                  post={post}
                  currentUser={currentUser}
                  onPostDeleted={fetchProfile}
                />
              ))}
            </div>
          ) : (
            <div className="no-posts">
              <p>No posts yet</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Profile;

