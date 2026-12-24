import { useEffect, useCallback } from 'react';
import { initSocket, getSocket, disconnectSocket } from '@/lib/socket';
import { useAuthStore } from '@/lib/auth-store';

export const useSocket = () => {
  const { token, isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated && token) {
      initSocket(token);
      
      return () => disconnectSocket();
    }
  }, [isAuthenticated, token]);

  const emit = useCallback((event: string, data?: unknown) => {
    const socket = getSocket();
    if (socket && socket.connected) {
      socket.emit(event, data);
    }
  }, []);

  const on = useCallback(<T,>(event: string, handler: (data: T) => void) => {
    const socket = getSocket();
    if (socket) {
      socket.on(event, handler);
      
      return () => {
        socket.off(event, handler);
      };
    }
  }, []);

  const off = useCallback(<T,>(event: string, handler?: (data: T) => void) => {
    const socket = getSocket();
    if (socket) {
      if (handler) {
        socket.off(event, handler);
      } else {
        socket.off(event);
      }
    }
  }, []);

  const joinRoom = useCallback((roomId: string) => {
    emit('join-room', { roomId });
  }, [emit]);

  const leaveRoom = useCallback((roomId: string) => {
    emit('leave-room', { roomId });
  }, [emit]);

  const sendTyping = useCallback((roomId: string, isTyping: boolean) => {
    emit('typing', { roomId, isTyping });
  }, [emit]);

  return {
    emit,
    on,
    off,
    joinRoom,
    leaveRoom,
    sendTyping,
  };
};