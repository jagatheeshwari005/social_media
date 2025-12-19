import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import CreatePost from '../components/CreatePost';
import './Home.css';

const CreatePostPage = () => {
  const navigate = useNavigate();

  const handlePostCreated = () => {
    // After creating a post, go back to the home feed
    navigate('/');
  };

  return (
    <>
      <Navbar />
      <div className="home-container">
        <div className="home-content">
          <CreatePost onPostCreated={handlePostCreated} />
        </div>
      </div>
    </>
  );
};

export default CreatePostPage;


