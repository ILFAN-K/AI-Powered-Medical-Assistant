import { api } from './api';

export const chatService = {
  sendMessage: async (text, history = []) => {
    try {
      const response = await api.post('/chat/', { text, history });
      return {
        id: Date.now().toString(),
        sender: 'ai',
        text: response.data.text,
        is_emergency: response.data.is_emergency,
        extracted: response.data.extracted
      };
    } catch (error) {
      console.error("Chat API Error:", error);
      throw error;
    }
  }
};
