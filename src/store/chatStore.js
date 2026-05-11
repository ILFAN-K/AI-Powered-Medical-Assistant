import { create } from 'zustand';

export const useChatStore = create((set) => ({
  messages: [{ id: '1', sender: 'ai', text: 'Hello, I am your AI Doctor. How can I help you today? Please tell me about your symptoms.' }],
  isListening: false,
  
  addMessage: (message) => set((state) => ({
    messages: [...state.messages, { id: Date.now().toString(), ...message }]
  })),
  
  setListening: (status) => set({ isListening: status }),
}));
