export default function Sidebar({ uploadState, onReset, onClearChat, messageCount }) {
  const { filename, vectorstore, status } = uploadState;
  const isReady = status === "success";

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-mark">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <rect width="22" height="22" rx="6" fill="#6366F1"/>
            <path d="M5 11h12M11 5v12" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
        <span className="logo-text">RAG Assistant</span>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-label">Current Document</p>
        {isReady ? (
          <div className="doc-card">
            <div className="doc-icon">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M5 3h8l4 4v12H5V3z" stroke="#6366F1" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
                <path d="M13 3v4h4" stroke="#6366F1" strokeWidth="1.5" strokeLinejoin="round"/>
                <text x="6.5" y="16" fontSize="4.5" fontWeight="700" fill="#6366F1" fontFamily="monospace">PDF</text>
              </svg>
            </div>
            <div className="doc-meta">
              <p className="doc-filename" title={filename}>{filename}</p>
              <span className="doc-status-badge">
                <span className="status-dot" />
                Active
              </span>
            </div>
          </div>
        ) : (
          <div className="no-doc-card">
            <p className="no-doc-text">No document loaded</p>
          </div>
        )}
      </div>

      <div className="sidebar-actions">
        <button
          className="sidebar-btn primary-btn"
          onClick={onReset}
          title="Upload a new PDF"
        >
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
            <path d="M7.5 1v7M4 4.5 7.5 1 11 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 10v3h11v-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Upload PDF
        </button>

        {messageCount > 0 && (
          <button
            className="sidebar-btn ghost-btn"
            onClick={onClearChat}
            title="Clear chat history"
          >
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path d="M3 3h9l-1 9H4L3 3z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
              <path d="M1.5 3h12M6 3V1.5h3V3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
            </svg>
            Clear Chat
          </button>
        )}
      </div>

      <div className="sidebar-footer">
        <p className="sidebar-hint">
          {isReady
            ? `Ask questions about "${filename?.replace(".pdf", "")}"`
            : "Upload a PDF to start chatting"}
        </p>
      </div>
    </aside>
  );
}
