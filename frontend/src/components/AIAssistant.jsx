import React, { useEffect, useRef, useState } from "react";

// Backend API URL
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! Welcome to CAIRS AI Assistant. I can help you with emergency preparedness, accident alerts, safety guidance and general emergency-related questions. How can I help you today?",
    },
  ]);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Automatically scroll to the latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading, isOpen]);

  // Focus input when chatbot opens
  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  // Send message to Nugen AI through backend
  const sendMessage = async (e) => {
    e?.preventDefault();

    const userMessage = message.trim();

    if (!userMessage || loading) return;

    // Display user message immediately
    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: userMessage,
      },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/ai/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to get AI response.");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply || "No response received from AI.",
        },
      ]);
    } catch (error) {
      console.error("CAIRS AI Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "error",
          text: "Sorry, I couldn't connect to the AI service. Please check your internet connection and try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(e);
    }
  };

  return (
    <>
      <style>{`
                .cairs-ai-button {
                    position: fixed;
                    bottom: 25px;
                    right: 25px;
                    width: 62px;
                    height: 62px;
                    border-radius: 50%;
                    border: none;
                    background: linear-gradient(135deg, #087cf0, #0754c7);
                    color: white;
                    font-size: 27px;
                    cursor: pointer;
                    box-shadow: 0 5px 20px rgba(0, 90, 200, 0.35);
                    z-index: 9998;
                    transition: transform 0.2s, box-shadow 0.2s;
                }

                .cairs-ai-button:hover {
                    transform: scale(1.08);
                    box-shadow: 0 8px 25px rgba(0, 90, 200, 0.45);
                }

                .cairs-ai-window {
                    position: fixed;
                    bottom: 100px;
                    right: 25px;
                    width: 370px;
                    height: 510px;
                    max-height: calc(100vh - 130px);
                    background: #ffffff;
                    border-radius: 18px;
                    box-shadow: 0 8px 35px rgba(0, 0, 0, 0.18);
                    display: flex;
                    flex-direction: column;
                    overflow: hidden;
                    z-index: 9999;
                    font-family: Arial, sans-serif;
                    border: 1px solid #e5eaf2;
                }

                .cairs-ai-header {
                    background: linear-gradient(135deg, #087cf0, #0754c7);
                    color: white;
                    padding: 17px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                }

                .cairs-ai-header-info {
                    display: flex;
                    align-items: center;
                    gap: 11px;
                }

                .cairs-ai-avatar {
                    width: 42px;
                    height: 42px;
                    background: rgba(255,255,255,0.2);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 22px;
                }

                .cairs-ai-title {
                    font-size: 16px;
                    font-weight: bold;
                    margin: 0;
                }

                .cairs-ai-status {
                    font-size: 11px;
                    margin-top: 5px;
                    opacity: 0.9;
                }

                .cairs-ai-close {
                    border: none;
                    background: transparent;
                    color: white;
                    font-size: 25px;
                    cursor: pointer;
                }

                .cairs-ai-messages {
                    flex: 1;
                    padding: 16px;
                    overflow-y: auto;
                    background: #f5f8fc;
                    display: flex;
                    flex-direction: column;
                    gap: 13px;
                }

                .cairs-ai-message {
                    max-width: 85%;
                    padding: 11px 13px;
                    border-radius: 13px;
                    font-size: 13px;
                    line-height: 1.6;
                    white-space: pre-wrap;
                    overflow-wrap: anywhere;
                }

                .cairs-ai-message.assistant {
                    align-self: flex-start;
                    background: white;
                    color: #263445;
                    border: 1px solid #e6ebf2;
                    border-bottom-left-radius: 3px;
                }

                .cairs-ai-message.user {
                    align-self: flex-end;
                    background: #087cf0;
                    color: white;
                    border-bottom-right-radius: 3px;
                }

                .cairs-ai-message.error {
                    align-self: flex-start;
                    background: #fff0f0;
                    color: #b42318;
                    border: 1px solid #ffd5d5;
                }

                .cairs-ai-typing {
                    align-self: flex-start;
                    background: white;
                    color: #65758b;
                    padding: 11px 14px;
                    border-radius: 12px;
                    font-size: 12px;
                }

                .cairs-ai-footer {
                    padding: 13px;
                    background: white;
                    border-top: 1px solid #e8edf3;
                }

                .cairs-ai-form {
                    display: flex;
                    gap: 8px;
                }

                .cairs-ai-input {
                    flex: 1;
                    min-width: 0;
                    padding: 12px;
                    border: 1px solid #dce3ec;
                    border-radius: 10px;
                    outline: none;
                    font-size: 13px;
                }

                .cairs-ai-input:focus {
                    border-color: #087cf0;
                }

                .cairs-ai-send {
                    width: 44px;
                    border: none;
                    border-radius: 10px;
                    background: #087cf0;
                    color: white;
                    font-size: 19px;
                    cursor: pointer;
                }

                .cairs-ai-send:disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                }

                .cairs-ai-note {
                    text-align: center;
                    font-size: 10px;
                    color: #8a96a5;
                    margin-top: 9px;
                }

                @media (max-width: 480px) {
                    .cairs-ai-window {
                        width: calc(100vw - 24px);
                        right: 12px;
                        bottom: 85px;
                        height: min(510px, calc(100dvh - 110px));
                    }

                    .cairs-ai-button {
                        right: 16px;
                        bottom: 16px;
                    }
                }
            `}</style>

      {/* Floating Chat Button */}
      <button
        className="cairs-ai-button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close AI Assistant" : "Open AI Assistant"}
        title="CAIRS AI Assistant"
      >
        {isOpen ? "✕" : "🤖"}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div
          className="cairs-ai-window"
          role="dialog"
          aria-label="CAIRS AI Assistant"
        >
          {/* Header */}
          <div className="cairs-ai-header">
            <div className="cairs-ai-header-info">
              <div className="cairs-ai-avatar">🤖</div>

              <div>
                <p className="cairs-ai-title">CAIRS AI Assistant</p>

                <div className="cairs-ai-status">● AI Assistant</div>
              </div>
            </div>

            <button
              className="cairs-ai-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div className="cairs-ai-messages">
            {messages.map((item, index) => (
              <div key={index} className={`cairs-ai-message ${item.role}`}>
                {item.text}
              </div>
            ))}

            {loading && (
              <div className="cairs-ai-typing">CAIRS AI is typing...</div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="cairs-ai-footer">
            <form className="cairs-ai-form" onSubmit={sendMessage}>
              <input
                ref={inputRef}
                className="cairs-ai-input"
                type="text"
                placeholder="Ask me anything..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={loading}
                aria-label="Type your message"
              />

              <button
                className="cairs-ai-send"
                type="submit"
                disabled={!message.trim() || loading}
                aria-label="Send message"
              >
                ➤
              </button>
            </form>

            <div className="cairs-ai-note">Powered by Nugen AI | CAIRS</div>
          </div>
        </div>
      )}
    </>
  );
}
