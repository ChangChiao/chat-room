import api from '@/lib/axios';
import { ChatRoom, CreateRoomDto, Message, MessagePage, SendMessageDto } from '@/types';

export const chatApi = {
  getRooms: () => 
    api.get<ChatRoom[]>('/chat/rooms'),
  
  getRoom: (roomId: string) => 
    api.get<ChatRoom>(`/chat/rooms/${roomId}`),
  
  createRoom: (data: CreateRoomDto) => 
    api.post<ChatRoom>('/chat/rooms', data),
  
  deleteRoom: (roomId: string) => 
    api.delete(`/chat/rooms/${roomId}`),
  
  joinRoom: (roomId: string) => 
    api.post(`/chat/rooms/${roomId}/join`),
  
  leaveRoom: (roomId: string) => 
    api.post(`/chat/rooms/${roomId}/leave`),
  
  getMessages: (roomId: string, limit = 50, page = 1) => 
    api.get<MessagePage>(`/chat/rooms/${roomId}/messages`, {
      params: { limit, page }
    }),
  
  sendMessage: (data: SendMessageDto) => 
    api.post<Message>('/chat/messages', data),
  
  markAsRead: (roomId: string, messageId: string) => 
    api.post(`/chat/rooms/${roomId}/read`, { messageId }),
};