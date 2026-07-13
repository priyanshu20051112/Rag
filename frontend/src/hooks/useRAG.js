import { useState, useCallback } from "react";
import { uploadPDF as apiUpload, askQuestion as apiAsk } from "../services/api";

// ─── Upload Hook ──────────────────────────────────────────────────────────────
export function useUpload() {
  const [uploadState, setUploadState] = useState({
    status: "idle", // idle | uploading | success | error
    progress: { label: "", pct: 0 },
    filename: null,
    vectorstore: null,
    error: null,
  });

  const upload = useCallback(async (file) => {
    if (!file || file.type !== "application/pdf") {
      setUploadState((s) => ({
        ...s,
        status: "error",
        error: "Please upload a valid PDF file.",
      }));
      return;
    }

    setUploadState({
      status: "uploading",
      progress: { label: "Uploading...", pct: 5 },
      filename: null,
      vectorstore: null,
      error: null,
    });

    try {
      const data = await apiUpload(file, (progress) => {
        setUploadState((s) => ({ ...s, progress }));
      });

      setUploadState({
        status: "success",
        progress: { label: "Done", pct: 100 },
        filename: data.filename,
        vectorstore: data.vectorstore,
        error: null,
      });
    } catch (err) {
      setUploadState({
        status: "error",
        progress: { label: "", pct: 0 },
        filename: null,
        vectorstore: null,
        error: err.message || "Upload failed. Is the server running?",
      });
    }
  }, []);

  const reset = useCallback(() => {
    setUploadState({
      status: "idle",
      progress: { label: "", pct: 0 },
      filename: null,
      vectorstore: null,
      error: null,
    });
  }, []);

  return { uploadState, upload, reset };
}

// ─── Chat Hook ────────────────────────────────────────────────────────────────
export function useChat(vectorstore) {
  const [messages, setMessages] = useState([]);
  const [isThinking, setIsThinking] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = useCallback(
    async (question) => {
      if (!question.trim() || !vectorstore) return;

      const userMsg = {
        id: Date.now(),
        role: "user",
        text: question.trim(),
        ts: new Date(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setIsThinking(true);
      setError(null);

      try {
        const { answer } = await apiAsk(vectorstore, question.trim());

        const aiMsg = {
          id: Date.now() + 1,
          role: "assistant",
          text: answer,
          ts: new Date(),
        };

        setMessages((prev) => [...prev, aiMsg]);
      } catch (err) {
        setError(err.message || "Failed to get answer. Please try again.");
      } finally {
        setIsThinking(false);
      }
    },
    [vectorstore]
  );

  const clearChat = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return { messages, isThinking, error, sendMessage, clearChat };
}
