import React, { useState, useRef, useEffect } from 'react';
import { FaCommentDots, FaTimes, FaPaperPlane, FaRobot } from 'react-icons/fa';
import './Chatbot.css';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: 'Hi there! I am your AI Assistant. How can I help you find your dream home today?',
      options: ['Check EMIs', 'Schedule Tour', 'Find Properties near me']
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = (text) => {
    if (!text.trim()) return;

    const newMsgs = [
      ...messages,
      { id: Date.now(), type: 'user', text }
    ];
    setMessages(newMsgs);
    setInputValue('');

    // Simulate AI thinking and replying
    setTimeout(() => {
      let replyText = "I'm sorry, I'm just a prototype! I'll be fully connected to ChatGPT soon.";
      let newOptions = [];

      const query = text.toLowerCase();
      if (query.includes('emi')) {
        replyText = "Our integrated EMI calculator is located at the bottom of the sidebar on any property details page! Need help finding it?";
        newOptions = ['Yes, guide me', 'No, thanks'];
      } else if (query.includes('tour')) {
        replyText = "Great! You can schedule a tour by clicking 'Send Message' on a property listing or by logging into your account to book directly.";
      } else if (query.includes('near')) {
        replyText = "Make sure your location permissions are enabled, and hit the 'Map' tab on our Properties page to see what's nearby!";
      } else if (query.includes('hello') || query.includes('hi')) {
        replyText = "Hello! Are you looking to buy or rent today?";
        newOptions = ['Buy', 'Rent'];
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          type: 'bot',
          text: replyText,
          options: newOptions
        }
      ]);
    }, 800);
  };

  return (
    <div className="chatbot-container">
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <h3><FaRobot /> RealEstate AI</h3>
            <button className="chatbot-close" onClick={() => setIsOpen(false)}>
              <FaTimes />
            </button>
          </div>
          
          <div className="chatbot-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`chat-message ${msg.type}`}>
                <div className="chat-text">{msg.text}</div>
                {msg.options && msg.options.length > 0 && (
                  <div className="chat-options">
                    {msg.options.map((opt, idx) => (
                      <button 
                        key={idx} 
                        className="chat-option-btn"
                        onClick={() => handleSend(opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="chatbot-input">
            <input 
              type="text" 
              placeholder="Ask me anything..." 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend(inputValue)}
            />
            <button className="chatbot-send" onClick={() => handleSend(inputValue)}>
              <FaPaperPlane />
            </button>
          </div>
        </div>
      )}

      {!isOpen && (
        <button className="chatbot-fab" onClick={() => setIsOpen(true)}>
          <FaCommentDots />
        </button>
      )}
    </div>
  );
}
