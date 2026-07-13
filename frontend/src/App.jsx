import { useState, useEffect } from "react";
import Home from "./pages/Home";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import { useUpload, useChat } from "./hooks/useRAG";

export default function App() {
  const [page, setPage] = useState("home"); // "home" | "chat"
  const [darkMode, setDarkMode] = useState(true);
  const { uploadState, upload, reset } = useUpload();
  const { messages, isThinking, error, sendMessage, clearChat } = useChat(
    uploadState.vectorstore
  );

  const isReady = uploadState.status === "success";

  // Apply dark/light class to root
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // Auto-switch to chat after successful upload
  useEffect(() => {
    if (isReady) {
      const t = setTimeout(() => setPage("chat"), 1200);
      return () => clearTimeout(t);
    }
  }, [isReady]);

  const handleReset = () => {
    reset();
    clearChat();
    setPage("home");
  };

  return (
    <div className={`app-root ${darkMode ? "dark" : "light"}`}>
      {/* ── Navbar ── */}
      <nav className="navbar">
        <button className="nav-logo" onClick={() => setPage("home")} aria-label="Home">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <rect width="20" height="20" rx="5" fill="#6366F1"/>
            <path d="M5 10h10M10 5v10" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
          <span>RAG Assistant</span>
        </button>

        <div className="nav-tabs">
          <button
            className={`nav-tab ${page === "home" ? "active" : ""}`}
            onClick={() => setPage("home")}
          >
            Upload
          </button>
          <button
            className={`nav-tab ${page === "chat" ? "active" : ""} ${!isReady ? "nav-tab-disabled" : ""}`}
            onClick={() => isReady && setPage("chat")}
            title={!isReady ? "Upload a PDF first" : undefined}
          >
            Chat
            {isReady && <span className="tab-dot" />}
          </button>
        </div>

        <button
          className="theme-toggle"
          onClick={() => setDarkMode((d) => !d)}
          aria-label="Toggle dark mode"
          title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
        >
          {darkMode ? (
            // Sun icon
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="9" r="3.5" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M9 1v2M9 15v2M1 9h2M15 9h2M3.22 3.22l1.41 1.41M13.37 13.37l1.41 1.41M3.22 14.78l1.41-1.41M13.37 4.63l1.41-1.41" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          ) : (
            // Moon icon
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M15 10.5A6.5 6.5 0 0 1 7.5 3c0-.5.06-1 .17-1.48A7.5 7.5 0 1 0 16.48 10.83 6.56 6.56 0 0 1 15 10.5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </button>
      </nav>

      {/* ── Main ── */}
      <main className="main-content">
        {page === "home" ? (
          <Home uploadState={uploadState} onUpload={upload} onReset={handleReset} />
        ) : (
          <div className="chat-layout">
            <Sidebar
              uploadState={uploadState}
              onReset={handleReset}
              onClearChat={clearChat}
              messageCount={messages.length}
            />
            <ChatWindow
              messages={messages}
              isThinking={isThinking}
              error={error}
              onSend={sendMessage}
              isReady={isReady}
            />
          </div>
        )}
      </main>
    </div>
  );
}
