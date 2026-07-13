export default function TypingIndicator() {
  return (
    <div className="msg-row ai-row fade-in">
      <div className="avatar ai-avatar" aria-label="AI thinking">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <circle cx="9" cy="9" r="8" stroke="#6366F1" strokeWidth="1.5"/>
          <path d="M5.5 9.5c1-1.5 6-1.5 7 0" stroke="#6366F1" strokeWidth="1.2" strokeLinecap="round"/>
          <circle cx="6.5" cy="7" r="1" fill="#6366F1"/>
          <circle cx="11.5" cy="7" r="1" fill="#6366F1"/>
        </svg>
      </div>
      <div className="bubble ai-bubble typing-bubble">
        <div className="typing-dots">
          <span className="dot" />
          <span className="dot" />
          <span className="dot" />
        </div>
        <span className="thinking-label">Thinking</span>
      </div>
    </div>
  );
}
