import { useState } from 'react';
import './ChatBot.css';
import apiService from '../services/api.js';

const ChatBot = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async () => {
    if (inputValue.trim() && !loading) {
      const userMessage = { text: inputValue, sender: 'user' };
      setMessages(prev => [...prev, userMessage]);
      setInputValue('');
      setLoading(true);

      try {
        const response = await apiService.sendChatMessage(inputValue);
        const botMessage = { text: response.answer || response.message, sender: 'bot' };
        setMessages(prev => [...prev, botMessage]);
      } catch (error) {
        const errorMessage = { text: 'Sorry, I encountered an error. Please try again.', sender: 'bot' };
        setMessages(prev => [...prev, errorMessage]);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="chatbot-overlay">
      <div className="chatbot-container">
        <div className="chatbot-header">
          <h3>OnboardAI Assistant</h3>
          <button onClick={onClose} className="close-btn">×</button>
        </div>
        
        <div className="chatbot-messages">
          {messages.length === 0 ? (
            <div className="welcome-message">
              Hello! I can help you with questions about your uploaded documents. What would you like to know?
            </div>
          ) : (
            messages.map((message, index) => (
              <div key={index} className={`message ${message.sender}`}>
                {message.text}
              </div>
            ))
          )}
          {loading && (
            <div className="message bot">
              <div className="typing-indicator">Thinking...</div>
            </div>
          )}
        </div>
        
        <div className="chatbot-input">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me about your documents..."
            className="message-input"
            disabled={loading}
          />
          <button onClick={handleSendMessage} className="send-btn" disabled={loading}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;