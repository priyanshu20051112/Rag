import { useState, useRef, useEffect } from "react";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";

const MAX_CHARS = 1000;

export default function ChatWindow({ messages, isThinking, error, onSend, isReady }) {
  const [input, setInput] = useState("");
  const endRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll on new messages
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  // Focus input when chat becomes ready
  useEffect(() => {
    if (isReady) inputRef.current?.focus();
  }, [isReady]);

  const handleSend = () => {
    if (!input.trim() || isThinking || !isReady) return;
    onSend(input);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const charsLeft = MAX_CHARS - input.length;

  return (
    <div className="chat-window">
      {/* Messages area */}
      <div className="messages-area">
        {messages.length === 0 && !isThinking && (
          <div className="chat-empty fade-in">
            {isReady ? (
              <>
                <div className="empty-icon">
                  <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
                    <circle cx="26" cy="26" r="25" stroke="#6366F1" strokeWidth="1.5" strokeDasharray="4 4"/>
                    <path d="M16 26h20M26 16v20" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
                  </svg>
                </div>
                <h3>Document ready — start asking</h3>
                <p>Your AI will answer based solely on the uploaded PDF.</p>
                <div className="suggestion-chips">
                  {["Summarize this document", "What are the key topics?", "Explain the main concepts"].map((s) => (
                    <button key={s} className="chip" onClick={() => { setInput(s); inputRef.current?.focus(); }}>
                      {s}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="empty-icon locked">
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                    <rect x="8" y="18" width="24" height="17" rx="3" stroke="#4B5563" strokeWidth="1.5"/>
                    <path d="M13 18v-5a7 7 0 0 1 14 0v5" stroke="#4B5563" strokeWidth="1.5" strokeLinecap="round"/>
                    <circle cx="20" cy="26.5" r="2" fill="#4B5563"/>
                  </svg>
                </div>
                <h3 className="muted">Upload a PDF to unlock chat</h3>
                <p className="muted">Your conversation will appear here once a document is loaded.</p>
              </>
            )}
          </div>
        )}

        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}

        {isThinking && <TypingIndicator />}

        {error && (
          <div className="chat-error fade-in">
            <span>⚠ {error}</span>
          </div>
        )}

        <div ref={endRef} />
      </div>

      {/* Input bar */}
      <div className={`input-bar ${!isReady ? "disabled" : ""}`}>
        <div className="input-wrap">
          <textarea
            ref={inputRef}
            className="chat-input"
            placeholder={isReady ? "Ask anything about your document…" : "Upload a PDF first to start chatting"}
            value={input}
            onChange={(e) => setInput(e.target.value.slice(0, MAX_CHARS))}
            onKeyDown={handleKeyDown}
            disabled={!isReady || isThinking}
            rows={1}
            aria-label="Chat input"
          />
          <div className="input-meta">
            <span className={`char-count ${charsLeft < 100 ? "warn" : ""}`}>
              {charsLeft < MAX_CHARS ? `${charsLeft} left` : ""}
            </span>
            <button
              className={`send-btn ${!input.trim() || isThinking || !isReady ? "inactive" : ""}`}
              onClick={handleSend}
              disabled={!input.trim() || isThinking || !isReady}
              aria-label="Send message"
            >
              {isThinking ? (
                <span className="spinner small" />
              ) : (
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M16 9L2 2l4 7-4 7 14-7z" fill="currentColor"/>
                </svg>
              )}
            </button>
          </div>
        </div>
        <p className="input-hint">Enter to send · Shift+Enter for new line</p>
      </div>
    </div>
  );
}
