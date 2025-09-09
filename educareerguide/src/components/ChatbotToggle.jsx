import React, { useState, useEffect, useRef } from "react";
import Chatbot from "./Chatbot";
import "./ChatbotToggle.css";

function ChatbotToggle() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  // Close chat if clicking outside of chatbot when open
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    // Cleanup on unmount
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef}>
      {isOpen ? (
        <Chatbot />
      ) : null}
      {!isOpen && (
        <button
          className="chatbot-toggle-btn"
          onClick={() => setIsOpen(true)}
          aria-label="Open chatbot"
          type="button"
        >
          <span role="img" aria-hidden="true" style={{ fontSize: 24 }}>
            💬
          </span>
        </button>
      )}
    </div>
  );
}

export default ChatbotToggle;
