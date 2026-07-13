import { useState } from "react";

function formatTime(date) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function MessageBubble({ message }) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";

  const copyText = () => {
    navigator.clipboard.writeText(message.text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className={`msg-row ${isUser ? "user-row" : "ai-row"} fade-in`}>
      {!isUser && (
        <div className="avatar ai-avatar" aria-label="AI">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="9" cy="9" r="8" stroke="#6366F1" strokeWidth="1.5"/>
            <path d="M5.5 9.5c1-1.5 6-1.5 7 0" stroke="#6366F1" strokeWidth="1.2" strokeLinecap="round"/>
            <circle cx="6.5" cy="7" r="1" fill="#6366F1"/>
            <circle cx="11.5" cy="7" r="1" fill="#6366F1"/>
          </svg>
        </div>
      )}

      <div className={`bubble ${isUser ? "user-bubble" : "ai-bubble"}`}>
        <div className="bubble-text">
          {message.text.split("\n").map((line, i) => (
            <span key={i}>
              {line}
              {i < message.text.split("\n").length - 1 && <br />}
            </span>
          ))}
        </div>
        <div className="bubble-footer">
          <span className="msg-time">{formatTime(message.ts)}</span>
          {!isUser && (
            <button
              className={`copy-btn ${copied ? "copied" : ""}`}
              onClick={copyText}
              title="Copy response"
              aria-label="Copy response"
            >
              {copied ? (
                <>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Copied
                </>
              ) : (
                <>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <rect x="4" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
                    <path d="M3 8H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v1" stroke="currentColor" strokeWidth="1.2"/>
                  </svg>
                  Copy
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {isUser && (
        <div className="avatar user-avatar" aria-label="You">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="9" cy="6" r="3" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M3 15c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
      )}
    </div>
  );
}
