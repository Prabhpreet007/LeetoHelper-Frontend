import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CreateRoom.css';

const CreateRoom = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState(localStorage.getItem('username') || '');
  const [problemText, setProblemText] = useState('');
  const [referenceSolution, setReferenceSolution] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState('');

  const handleCreateRoom = async (e) => {
    e.preventDefault();
    
    if (!username.trim()) {
      setError('Please enter your name');
      return;
    }

    setIsCreating(true);
    setError('');

    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'}/api/rooms/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username,
          problemText: problemText.trim() || undefined,
          referenceSolution: referenceSolution.trim() || undefined,
        }),
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem('userId', data.userId);
        localStorage.setItem('username', username);
        navigate(`/room/${data.roomCode}`);
      } else {
        setError(data.error || 'Failed to create room');
      }
    } catch (error) {
      console.error('Create room error:', error);
      setError('Network error. Please try again.');
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="create-room-container">
      <div className="create-room-card">
        <h1>LeetoHelper</h1>
        <h2>Create Interview Room</h2>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleCreateRoom}>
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
            <label htmlFor="problem">Problem Statement (Optional)</label>
            <textarea
              id="problem"
              value={problemText}
              onChange={(e) => setProblemText(e.target.value)}
              placeholder="Paste the problem statement here... The AI will parse it automatically"
              rows="8"
            />
            <small>Leave empty to add problem later</small>
          </div>

          <div className="form-group">
            <label htmlFor="solution">Reference Solution (Optional)</label>
            <textarea
              id="solution"
              value={referenceSolution}
              onChange={(e) => setReferenceSolution(e.target.value)}
              placeholder="Paste a reference solution to validate testcases"
              rows="4"
            />
          </div>

          <button 
            type="submit" 
            className="create-btn"
            disabled={isCreating}
          >
            {isCreating ? 'Creating Room...' : 'Create Room'}
          </button>
        </form>

        <div className="join-link">
          <p>Want to join an existing room?</p>
          <button 
            onClick={() => navigate('/join')}
            className="join-btn"
          >
            Join Room
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateRoom;