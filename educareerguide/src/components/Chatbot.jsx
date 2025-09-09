import React, { useState, useRef, useEffect } from "react";
import "./Chatbot.css";

function Chatbot() {
  const [messages, setMessages] = useState([
    { id: 0, sender: "bot", text: "Hello! I'm your career assistant. How can I help you today?" },
  ]);
  const [input, setInput] = useState("");
  const messageEndRef = useRef(null);

  // Scroll to bottom on new message
  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg = { id: messages.length, sender: "user", text: input.trim() };
    setMessages((msgs) => [...msgs, userMsg]);
    setInput("");

    // Fake bot response (for demo)
    setTimeout(() => {
      const botMsg = {
        id: messages.length + 1,
        sender: "bot",
        text:
          "Thanks for your question! For now, I’m a demo bot. In future, I’ll provide smart career advice.",
      };
      setMessages((msgs) => [...msgs, botMsg]);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-header">Career Chatbot</div>
      <div className="chatbot-messages">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`chatbot-message ${msg.sender === "bot" ? "bot" : "user"}`}
          >
            {msg.text}
          </div>
        ))}
        <div ref={messageEndRef} />
      </div>
      <div className="chatbot-input-area">
        <input
          type="text"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          aria-label="Type your message"
        />
        <button onClick={sendMessage} aria-label="Send message">
          Send
        </button>
      </div>
    </div>
  );
}

export default Chatbot;
