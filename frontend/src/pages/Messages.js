import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import axios from 'axios';
import io from 'socket.io-client';
import './Messages.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

const Messages = () => {
  const { user } = useContext(AuthContext);
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [socket, setSocket] = useState(null);
  const [showNewMessage, setShowNewMessage] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    fetchConversations();

    // Initialize socket connection
    const newSocket = io(SOCKET_URL);
    newSocket.emit('join-room', user._id);
    setSocket(newSocket);

    newSocket.on('receive-message', (data) => {
      if (selectedConversation && data.sender === selectedConversation.user._id) {
        setMessages([...messages, data]);
      }
      fetchConversations();
    });

    return () => {
      newSocket.disconnect();
    };
  }, []);

  useEffect(() => {
    if (selectedConversation) {
      fetchMessages(selectedConversation.user._id);
    }
  }, [selectedConversation]);

  const fetchConversations = async () => {
    try {
      const res = await axios.get(`${API_URL}/messages/conversations`);
      setConversations(res.data);
    } catch (error) {
      console.error('Error fetching conversations:', error);
    }
  };

  const fetchMessages = async (userId) => {
    try {
      const res = await axios.get(`${API_URL}/messages/${userId}`);
      setMessages(res.data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedConversation) return;

    try {
      const res = await axios.post(`${API_URL}/messages`, {
        receiverId: selectedConversation.user._id,
        content: newMessage
      });

      setMessages([...messages, res.data]);
      setNewMessage('');
      fetchConversations();

      if (socket) {
        socket.emit('send-message', {
          receiverId: selectedConversation.user._id,
          content: newMessage
        });
      }
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const handleSharePost = async (postId) => {
    if (!selectedConversation) return;

    try {
      await axios.post(`${API_URL}/messages`, {
        receiverId: selectedConversation.user._id,
        content: 'Check out this post!',
        postId
      });
      fetchMessages(selectedConversation.user._id);
      fetchConversations();
      alert('Post shared successfully!');
    } catch (error) {
      console.error('Error sharing post:', error);
    }
  };

  const handleSearchUsers = async (query) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      const res = await axios.get(`${API_URL}/users/search?q=${query}`);
      // Filter out current user
      const filtered = res.data.filter(u => u._id !== user._id);
      setSearchResults(filtered);
    } catch (error) {
      console.error('Error searching users:', error);
    }
  };

  const startConversation = async (userId, username) => {
    try {
      // Check if conversation already exists
      const existingConv = conversations.find(
        conv => conv.user._id === userId
      );

      if (existingConv) {
        setSelectedConversation(existingConv);
        fetchMessages(userId);
      } else {
        // Create a new conversation by selecting the user
        const userData = searchResults.find(u => u._id === userId);
        const newConv = {
          user: userData,
          messages: [],
          unreadCount: 0
        };
        setSelectedConversation(newConv);
        setConversations([newConv, ...conversations]);
        fetchMessages(userId);
      }
      setShowNewMessage(false);
      setSearchQuery('');
      setSearchResults([]);
    } catch (error) {
      console.error('Error starting conversation:', error);
    }
  };

  return (
    <>
      <Navbar />
      <div className="messages-container">
        <div className="messages-sidebar">
          <div className="messages-sidebar-header">
            <h2>Direct Messages</h2>
            <button
              onClick={() => setShowNewMessage(!showNewMessage)}
              className="new-message-btn"
              title="New Message"
            >
              +
            </button>
          </div>
          {showNewMessage && (
            <div className="new-message-search">
              <input
                type="text"
                placeholder="Search users to message..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  handleSearchUsers(e.target.value);
                }}
                className="message-search-input"
              />
              {searchResults.length > 0 && (
                <div className="search-results-messages">
                  {searchResults.map((result) => (
                    <div
                      key={result._id}
                      className="search-result-message-item"
                      onClick={() => startConversation(result._id, result.username)}
                    >
                      <img
                        src={result.profilePic || '/default-avatar.png'}
                        alt={result.username}
                        className="search-result-avatar"
                      />
                      <div>
                        <div className="search-result-username">{result.username}</div>
                        <div className="search-result-bio">{result.bio || result.email}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
          <div className="conversations-list">
            {conversations.length === 0 ? (
              <p className="no-conversations">No conversations yet</p>
            ) : (
              conversations.map((conv) => (
                <div
                  key={conv.user._id}
                  className={`conversation-item ${
                    selectedConversation?.user._id === conv.user._id ? 'active' : ''
                  }`}
                  onClick={() => setSelectedConversation(conv)}
                >
                  <img
                    src={conv.user.profilePic || '/default-avatar.png'}
                    alt={conv.user.username}
                    className="conversation-avatar"
                  />
                  <div className="conversation-info">
                    <div className="conversation-username">{conv.user.username}</div>
                    {conv.unreadCount > 0 && (
                      <span className="unread-badge">{conv.unreadCount}</span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
        <div className="messages-main">
          {selectedConversation ? (
            <>
              <div className="messages-header">
                <img
                  src={selectedConversation.user.profilePic || '/default-avatar.png'}
                  alt={selectedConversation.user.username}
                  className="messages-header-avatar"
                />
                <span>{selectedConversation.user.username}</span>
              </div>
              <div className="messages-list">
                {messages.map((msg) => (
                  <div
                    key={msg._id}
                    className={`message-item ${
                      msg.sender._id === user._id ? 'sent' : 'received'
                    }`}
                  >
                    {msg.post && (
                      <div className="shared-post">
                        <img src={msg.post.image} alt="Shared post" />
                        <p>{msg.post.caption}</p>
                      </div>
                    )}
                    <div className="message-content">{msg.content}</div>
                    <div className="message-time">
                      {new Date(msg.createdAt).toLocaleTimeString()}
                    </div>
                  </div>
                ))}
              </div>
              <form onSubmit={handleSendMessage} className="message-form">
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  className="message-input"
                />
                <button type="submit" className="send-message-btn">
                  Send
                </button>
              </form>
            </>
          ) : (
            <div className="no-conversation-selected">
              <p>Select a conversation to start messaging</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Messages;

