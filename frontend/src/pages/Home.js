import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Post from '../components/Post';
import CreatePost from '../components/CreatePost';
import axios from 'axios';
import './Home.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const Home = () => {
  const { user } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchPosts = async () => {
    try {
      const res = await axios.get(`${API_URL}/posts/feed`);
      setPosts(res.data);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchPosts();
    
    // Refresh feed every 30 seconds
    const interval = setInterval(() => {
      setRefreshing(true);
      fetchPosts();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handlePostCreated = () => {
    fetchPosts();
  };

  const handlePostDeleted = (postId) => {
    setPosts(posts.filter(post => post._id !== postId));
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading-container">
          <div className="loading">Loading feed...</div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="home-container">
        <div className="home-content">
          <CreatePost onPostCreated={handlePostCreated} />
          {refreshing && <div className="refreshing-indicator">Refreshing feed...</div>}
          <div className="posts-container">
            {posts.length === 0 ? (
              <div className="no-posts">
                <p>No posts yet. Follow users to see their posts!</p>
              </div>
            ) : (
              posts.map((post) => (
                <Post
                  key={post._id}
                  post={post}
                  currentUser={user}
                  onPostDeleted={handlePostDeleted}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;

