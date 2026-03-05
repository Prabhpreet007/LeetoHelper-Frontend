import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './JoinRoom.css';

const JoinRoom = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState(localStorage.getItem('username') || '');
  const [roomCode, setRoomCode] = useState('');
  const [isJoining, setIsJoining] = useState(false);
  const [error, setError] = useState('');

  const handleJoinRoom = async (e) => {
    e.preventDefault();
    
    if (!username.trim()) {
      setError('Please enter your name');
      return;
    }

    if (!roomCode.trim()) {
      setError('Please enter room code');
      return;
    }

    setIsJoining(true);
    setError('');

    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'}/api/rooms/join`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username,
          roomCode: roomCode.toUpperCase(),
        }),
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem('userId', data.userId);
        localStorage.setItem('username', username);
        navigate(`/room/${roomCode.toUpperCase()}`);
      } else {
        setError(data.error || 'Failed to join room');
      }
    } catch (error) {
      console.error('Join room error:', error);
      setError('Network error. Please try again.');
    } finally {
      setIsJoining(false);
    }
  };

  return (
    <div className="join-room-container">
      <div className="join-room-card">
        <h1>LeetoHelper</h1>
        <h2>Join Interview Room</h2>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleJoinRoom}>
          <div className="form-group">
            <label htmlFor="username">Your Name *</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="roomCode">Room Code *</label>
            <input
              type="text"
              id="roomCode"
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
              placeholder="Enter room code (e.g., ABC123)"
              maxLength="8"
              required
            />
          </div>

          <button 
            type="submit" 
            className="join-btn"
            disabled={isJoining}
          >
            {isJoining ? 'Joining Room...' : 'Join Room'}
          </button>
        </form>

        <div className="create-link">
          <p>Want to create a new room?</p>
          <button 
            onClick={() => navigate('/')}
            className="create-btn"
          >
            Create Room
          </button>
        </div>
      </div>
    </div>
  );
};

export default JoinRoom;