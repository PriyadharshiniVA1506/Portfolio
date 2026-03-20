import React, { useState, useRef, useEffect } from 'react';
import './Chatbot.css';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      text: "Hello! I'm your portfolio assistant. How can I help you today?",
      sender: 'bot'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;

    const userMessage = {
      text: inputValue,
      sender: 'user'
    };

    setMessages([...messages, userMessage]);
    setInputValue('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse = getBotResponse(inputValue);
      setMessages(prev => [...prev, { text: botResponse, sender: 'bot' }]);
    }, 500);
  };

  const getBotResponse = (userInput) => {
    const input = userInput.toLowerCase();

    if (input.includes('hello') || input.includes('hi') || input.includes('hey')) {
      return "Hello! Nice to meet you. Feel free to ask me about Priyadharshini's skills, projects, or experience!";
    } else if (input.includes('skill') || input.includes('technology')) {
      return "Priyadharshini has expertise in Python, Flask, Machine Learning, C, C++, HTML, CSS, JavaScript, and various web technologies. Check out the Skills section for more details!";
    } else if (input.includes('project')) {
      return "Some notable projects include Healthcare Insurance Cost Prediction System, Hospital Management System, and Personal Portfolio Website. Visit the Projects section to learn more!";
    } else if (input.includes('education') || input.includes('degree')) {
      return "Priyadharshini is currently pursuing B.E. Computer Science and Engineering (2024-2028) at Sri Eshwar College of Engineering.";
    } else if (input.includes('contact') || input.includes('email') || input.includes('phone')) {
      return "You can reach out via email at priyadharshini.va2024cse@sece.ac.in or phone at +91 63818 11743. Check the Contact section for more details!";
    } else if (input.includes('resume') || input.includes('cv')) {
      return "You can view or download the resume from the Resume section on this website.";
    } else if (input.includes('experience')) {
      return "Priyadharshini has solved 850+ problems on Skillrack and has built several innovative projects. Check out the Projects and Skills sections for more information!";
    } else if (input.includes('thank') || input.includes('thanks')) {
      return "You're welcome! Feel free to ask if you have any more questions.";
    } else {
      return "I'm here to help! You can ask me about skills, projects, education, contact information, or experience. How can I assist you?";
    }
  };

  return (
    <>
      <div className={`chatbot-container ${isOpen ? 'open' : ''}`}>
        <div className="chatbot-header">
          <div className="chatbot-header-content">
            <div className="chatbot-avatar">🤖</div>
            <div>
              <h3>Portfolio Assistant</h3>
              <p>Online</p>
            </div>
          </div>
          <button className="chatbot-close" onClick={() => setIsOpen(false)}>
            ✕
          </button>
        </div>
        <div className="chatbot-messages">
          {messages.map((message, index) => (
            <div key={index} className={`message ${message.sender}`}>
              <div className="message-content">
                {message.text}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
        <form className="chatbot-input-form" onSubmit={handleSend}>
          <input
            type="text"
            className="chatbot-input"
            placeholder="Type your message..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="submit" className="chatbot-send-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </button>
        </form>
      </div>
      <button className="chatbot-toggle" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? '✕' : '💬'}
      </button>
    </>
  );
};

export default Chatbot;

