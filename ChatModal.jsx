import React, { useState } from "react";
import Modal from "./Modal";

const ChatModal = ({ onClose }) => {
  const [chatMessage, setChatMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, sender: 'Support', text: 'Hello! How can I help you today?' },
    { id: 2, sender: 'You', text: 'I have a question about my tax filing.' },
  ]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    setMessages([...messages, { id: messages.length + 1, sender: 'You', text: chatMessage.trim() }]);
    setChatMessage('');

    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        sender: 'Support',
        text: 'Thank you for your query. We will get back to you shortly.'
      }]);
    }, 1200);
  };

  return (
    <Modal title="Chat Support" onClose={onClose}>
      <div className="h-64 overflow-y-auto border border-gray-300 rounded-md p-4 mb-4 bg-gray-50 space-y-2">
        {messages.map(msg => (
          <div key={msg.id} className={`text-sm ${msg.sender === 'You' ? 'text-right' : 'text-left'}`}>
            <span className={`inline-block px-3 py-2 rounded-lg ${msg.sender === 'You' ? 'bg-indigo-500 text-white' : 'bg-gray-200 text-gray-700'}`}>
              {msg.text}
            </span>
          </div>
        ))}
      </div>
      <form onSubmit={handleSendMessage} className="flex gap-2">
        <input
          type="text"
          value={chatMessage}
          onChange={(e) => setChatMessage(e.target.value)}
          placeholder="Type a message..."
          className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-indigo-400"
        />
        <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">Send</button>
      </form>
    </Modal>
  );
};

export default ChatModal;
