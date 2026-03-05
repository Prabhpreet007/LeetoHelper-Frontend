import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3001';

function useSocket(user, roomCode) {
  const [connected, setConnected] = useState(false);
  const socketRef = useRef(null);
  
  useEffect(() => {
    // Create socket connection
    const socket = io(SOCKET_URL, {
      transports: ['websocket'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
      query: {
        userId: user.id,
        userName: user.name
      }
    });
    
    socketRef.current = socket;
    
    // Connection events
    socket.on('connect', () => {
      console.log('Socket connected');
      setConnected(true);
    });
    
    socket.on('disconnect', () => {
      console.log('Socket disconnected');
      setConnected(false);
    });
    
    socket.on('connect_error', (err) => {
      console.error('Socket connection error:', err);
      setConnected(false);
    });
    
    // Cleanup
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    };
  }, [user.id, user.name]);
  
  return {
    socket: socketRef.current,
    connected
  };
}

export default useSocket;