import { useState, useRef, useEffect } from 'react';
import { useChatStore } from '../../store/chatStore';
import { chatService } from '../../services/chatService';
import { ChatMessage } from './ChatMessage';
import { VoiceInput } from './VoiceInput';
import { Send, Loader2 } from 'lucide-react';

export function ChatWindow() {
  const messages = useChatStore(state => state.messages);
  const addMessage = useChatStore(state => state.addMessage);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (text) => {
    if (!text.trim()) return;

    addMessage({ sender: 'user', text });
    setInput('');
    setIsTyping(true);

    try {
      // Pass the current messages as history (excluding the one just added locally)
      const response = await chatService.sendMessage(text, messages);
      addMessage(response);
      
      // If the NLP extracted a new body part or symptom, we could optionally dispatch it to symptomStore here
      // e.g. if (response.extracted?.body_parts) addBodyPart(...)
    } catch (error) {
      addMessage({ sender: 'ai', text: 'Sorry, I encountered an error connecting to my AI brain. Please try again.' });
    } finally {
      setIsTyping(false);
    }
  };

  const quickReplies = [
    "I have a headache",
    "My stomach hurts",
    "I'm feeling dizzy",
    "I have a fever"
  ];

  return (
    <div className="flex flex-col h-[500px] bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="bg-white p-4 border-b border-slate-200 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
          <img src="https://api.dicebear.com/7.x/bottts/svg?seed=doctor&backgroundColor=e0f2fe" alt="AI" className="w-full h-full rounded-full" />
        </div>
        <div>
          <h3 className="font-semibold text-slate-800 leading-tight">AI Doctor Assistant</h3>
          <p className="text-xs text-green-500 font-medium flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block"></span>
            Online
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map(msg => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        
        {messages.length === 1 && !isTyping && (
          <div className="flex flex-wrap gap-2 mt-4 animate-in fade-in slide-in-from-bottom-2">
            {quickReplies.map(reply => (
              <button 
                key={reply}
                onClick={() => handleSend(reply)}
                className="px-3 py-1.5 bg-blue-50 text-blue-600 text-sm rounded-full border border-blue-100 hover:bg-blue-100 transition-colors"
              >
                {reply}
              </button>
            ))}
          </div>
        )}

        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
              <Loader2 size={16} className="text-blue-600 animate-spin" />
            </div>
            <div className="bg-white border border-slate-100 px-4 py-2.5 rounded-2xl rounded-tl-sm text-sm text-slate-500 flex items-center gap-1">
              <span className="animate-bounce">.</span>
              <span className="animate-bounce" style={{ animationDelay: "0.2s" }}>.</span>
              <span className="animate-bounce" style={{ animationDelay: "0.4s" }}>.</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-3 bg-white border-t border-slate-200 flex gap-2 items-center">
        <VoiceInput onTranscript={(text) => handleSend(text)} />
        <div className="flex-1 relative">
          <input 
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
            placeholder="Type your message..."
            className="w-full h-12 bg-slate-100 rounded-xl px-4 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
          />
          <button 
            onClick={() => handleSend(input)}
            disabled={!input.trim()}
            className="absolute right-2 top-2 p-2 text-blue-600 hover:bg-blue-100 rounded-lg disabled:opacity-50 disabled:hover:bg-transparent transition-colors"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
