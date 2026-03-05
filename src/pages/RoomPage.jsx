import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { socket } from '../socket';
import ProblemPanel from '../components/ProblemPanel';
import Editor from '../components/Editor';
import ResultPanel from '../components/ResultPanel';
import './RoomPage.css';

const RoomPage = () => {
  const { roomCode } = useParams();
  const navigate = useNavigate();
  
  const [userId, setUserId] = useState(localStorage.getItem('userId'));
  const [username, setUsername] = useState(localStorage.getItem('username') || '');
  const [roomId, setRoomId] = useState(null);
  const [problem, setProblem] = useState(null);
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('python');
  const [results, setResults] = useState([]);
  const [participants, setParticipants] = useState([]);
  const [isOwner, setIsOwner] = useState(false);
  const [cursors, setCursors] = useState({});

  useEffect(() => {
    if (!username) {
      const name = prompt('Enter your name:');
      if (name) {
        setUsername(name);
        localStorage.setItem('username', name);
      } else {
        navigate('/');
      }
    }
  }, []);

  useEffect(() => {
    if (username && roomCode) {
      joinRoom();
    }

    return () => {
      socket.disconnect();
    };
  }, [username, roomCode]);

  const joinRoom = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/rooms/join`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomCode, username })
      });

      const data = await response.json();
      
      if (data.success) {
        setRoomId(data.roomId);
        setUserId(data.userId);
        localStorage.setItem('userId', data.userId);
        setProblem(data.problem);
        setIsOwner(data.isOwner);

        socket.connect();
        socket.emit('join-room', {
          roomId: data.roomId,
          userId: data.userId,
          username
        });
      } else {
        alert('Failed to join room');
        navigate('/');
      }
    } catch (error) {
      console.error('Join room error:', error);
    }
  };

  useEffect(() => {
    socket.on('room-participants', setParticipants);
    socket.on('user-joined', ({ participants }) => setParticipants(participants));
    socket.on('user-left', ({ userId }) => {
      setParticipants(prev => prev.filter(p => p.id !== userId));
    });
    socket.on('code-update', ({ code, language, userId: senderId, cursor }) => {
      if (senderId !== userId) {
        setCode(code);
        setLanguage(language);
      }
    });
    socket.on('cursor-update', ({ userId: senderId, username: senderName, cursor }) => {
      setCursors(prev => ({
        ...prev,
        [senderId]: { username: senderName, cursor }
      }));
    });
    socket.on('room-closed', ({ message }) => {
      alert(message);
      navigate('/');
    });
    socket.on('room-expired', ({ message }) => {
      alert(message);
      navigate('/');
    });

    return () => {
      socket.off('room-participants');
      socket.off('user-joined');
      socket.off('user-left');
      socket.off('code-update');
      socket.off('cursor-update');
      socket.off('room-closed');
      socket.off('room-expired');
    };
  }, []);

  const handleCodeChange = (newCode) => {
    setCode(newCode);
    socket.emit('code-change', {
      roomId,
      code: newCode,
      language,
      userId
    });
  };

  const handleCursorMove = (cursor) => {
    socket.emit('cursor-move', { roomId, cursor });
  };

  const handleRun = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/submissions/run`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomId, userId, code, language })
      });

      const data = await response.json();
      setResults(data.results || []);
    } catch (error) {
      console.error('Run error:', error);
    }
  };

  const handleSubmit = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/submissions/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomId, userId, code, language })
      });

      const data = await response.json();
      setResults(data.results || []);
    } catch (error) {
      console.error('Submit error:', error);
    }
  };

  return (
    <div className="room-container">
      <div className="header">
        <div className="room-info">
          Room: {roomCode} | Participants: {participants.length}/5
        </div>
        <div className="participants">
          {participants.map(p => (
            <span key={p.id} className="participant">
              {p.username} {p.id === userId ? '(you)' : ''}
            </span>
          ))}
        </div>
      </div>
      
      <div className="main-content">
        <div className="problem-section">
          <ProblemPanel problem={problem} />
        </div>
        
        <div className="editor-section">
          <Editor
            code={code}
            language={language}
            onChange={handleCodeChange}
            onCursorMove={handleCursorMove}
            onLanguageChange={setLanguage}
            onRun={handleRun}
            onSubmit={handleSubmit}
          />
          <ResultPanel results={results} />
        </div>
      </div>
    </div>
  );
};

export default RoomPage;