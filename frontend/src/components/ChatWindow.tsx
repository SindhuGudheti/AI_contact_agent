import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { MessageItem } from './MessageItem';

interface MessageState {
  role: 'user' | 'assistant';
  content: string;
}

export const ChatWindow: React.FC = () => {
  const [messages, setMessages] = useState<MessageState[]>([
    { role: 'assistant', content: "Hello! I am your CRM Assistant. You can tell me to create a contact naturally (e.g., 'Create a contact for John Doe with email john@gmail.com')." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll mechanism to keep the latest messages in view
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    setInput('');
    
    // 1. Append user's text to state instantly
    const updatedMessages = [...messages, { role: 'user' as const, content: userText }];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      // 2. Format historic messages matching OpenAI payload signature for continuity
      const historyPayload = updatedMessages.map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      // 3. Post data payload to your backend service port
      const response = await axios.post('http://localhost:5002/api/chat/message', {
        message: userText,
        history: historyPayload.slice(0, -1) // pass history excluding the very last prompt
      });

      // 4. Update state with the Agent's response payload
      setMessages(prev => [...prev, { role: 'assistant', content: response.data.message }]);
    } catch (error: any) {
      console.error("Network Error reaching Agent Backend:", error);
      setMessages(prev => [
        ...prev, 
        { role: 'assistant', content: "❌ Failed to connect to the assistant server. Please check if your backend is running." }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        🤖 CRM AI Agent
      </div>

      <div className="chat-messages">
        {messages.map((msg, index) => (
          <MessageItem key={index} role={msg.role} content={msg.content} />
        ))}
        {isLoading && (
          <div className="typing-indicator">Agent is processing data...</div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSend} className="chat-input-area">
        <input
          type="text"
          className="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message to create a contact..."
          disabled={isLoading}
        />
        <button type="submit" className="send-btn" disabled={isLoading || !input.trim()}>
          Send
        </button>
      </form>
    </div>
  );
};