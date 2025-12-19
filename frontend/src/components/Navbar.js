import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ThemeContext } from '../context/ThemeContext';
import axios from 'axios';
import './Navbar.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearch, setShowSearch] = useState(false);

  const handleSearch = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim()) {
      try {
        const res = await axios.get(`${API_URL}/users/search?q=${query}`);
        setSearchResults(res.data);
        setShowSearch(true);
      } catch (error) {
        console.error('Search error:', error);
      }
    } else {
      setSearchResults([]);
      setShowSearch(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleToggleFollow = async (e, targetUser, isCurrentlyFollowing) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      navigate('/login');
      return;
    }

    try {
      const res = await axios.post(`${API_URL}/users/follow/${targetUser._id}`);
      const following = res.data.following;

      // Update local search results state
      setSearchResults((prev) =>
        prev.map((u) =>
          u._id === targetUser._id ? { ...u, isFollowing: following } : u
        )
      );
    } catch (error) {
      console.error('Error following/unfollowing from search:', error);
      alert(
        error.response?.data?.message || 'Failed to follow/unfollow user.'
      );
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          LinkUp
        </Link>

        <div className="navbar-search">
          <input
            type="text"
            placeholder="Search users..."
            value={searchQuery}
            onChange={handleSearch}
            onFocus={() => searchQuery && setShowSearch(true)}
            onBlur={() => setTimeout(() => setShowSearch(false), 200)}
          />
          {showSearch && searchResults.length > 0 && (
            <div className="search-results">
              {searchResults.map((result) => {
                const isFollowing =
                  typeof result.isFollowing === 'boolean'
                    ? result.isFollowing
                    : (user?.following || []).some((f) => {
                        const id =
                          typeof f === 'object' ? f._id?.toString() : f?.toString();
                        return id === result._id;
                      });

                const isOwnProfile = user && user._id === result._id;

                return (
                  <div key={result._id} className="search-result-item">
                    <Link
                      to={`/profile/${result._id}`}
                      className="search-result-main"
                    >
                      <img
                        src={result.profilePic || '/default-avatar.png'}
                        alt={result.username}
                        className="search-avatar"
                      />
                      <div>
                        <div className="search-username">{result.username}</div>
                        <div className="search-name">{result.email}</div>
                      </div>
                    </Link>
                    {!isOwnProfile && (
                      <button
                        type="button"
                        className={`search-follow-btn ${
                          isFollowing ? 'following' : ''
                        }`}
                        onClick={(e) =>
                          handleToggleFollow(e, result, isFollowing)
                        }
                      >
                        {isFollowing ? 'Unfollow' : 'Follow'}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="navbar-links">
          <Link to="/create" className="navbar-link" title="Create post">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <line x1="12" y1="8" x2="12" y2="16" />
              <line x1="8" y1="12" x2="16" y2="12" />
            </svg>
          </Link>
          <button
            type="button"
            className="navbar-link theme-toggle-btn"
            onClick={toggleTheme}
            title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 12.79A9 9 0 0 1 11.21 3 7 7 0 1 0 21 12.79z" />
              </svg>
            )}
          </button>
          <Link to="/" className="navbar-link">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </Link>
          <Link to="/messages" className="navbar-link">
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
          </Link>
          <Link to="/notifications" className="navbar-link">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </Link>
          <Link to={`/profile/${user?._id}`} className="navbar-link">
            <img
              src={user?.profilePic || '/default-avatar.png'}
              alt="Profile"
              className="navbar-avatar"
            />
          </Link>
          <button onClick={handleLogout} className="navbar-link logout-btn">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

