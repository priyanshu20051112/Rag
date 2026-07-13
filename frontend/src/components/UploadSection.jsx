import { useState, useRef, useCallback } from "react";

function formatBytes(bytes) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(2) + " MB";
}

export default function UploadSection({ uploadState, onUpload, onReset }) {
  const [dragOver, setDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleFile = useCallback(
    (file) => {
      if (!file) return;
      if (file.type !== "application/pdf") {
        alert("Only PDF files are accepted.");
        return;
      }
      setSelectedFile(file);
      onUpload(file);
    },
    [onUpload]
  );

  const onDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  const onDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const onDragLeave = () => setDragOver(false);

  const onInputChange = (e) => {
    handleFile(e.target.files[0]);
    e.target.value = "";
  };

  const { status, progress, filename, error } = uploadState;
  const isUploading = status === "uploading";
  const isSuccess = status === "success";

  return (
    <div className="upload-wrapper">
      {/* Drop Zone */}
      {!isSuccess && (
        <div
          className={`drop-zone ${dragOver ? "drag-over" : ""} ${isUploading ? "uploading" : ""}`}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onClick={() => !isUploading && fileInputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && !isUploading && fileInputRef.current?.click()}
          aria-label="Upload PDF"
        >
          {/* Animated pulse rings */}
          <div className={`pulse-ring r1 ${dragOver ? "active" : ""}`} />
          <div className={`pulse-ring r2 ${dragOver ? "active" : ""}`} />

          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf"
            onChange={onInputChange}
            style={{ display: "none" }}
          />

          {isUploading ? (
            <div className="upload-progress-inner">
              <div className="spinner large" />
              <p className="stage-label">{progress.label}</p>
              <div className="progress-bar-track">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${progress.pct}%` }}
                />
              </div>
              <span className="progress-pct">{progress.pct}%</span>
            </div>
          ) : (
            <div className="drop-content">
              <div className="pdf-icon-wrap">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <rect width="48" height="48" rx="12" fill="#6366F1" fillOpacity="0.15" />
                  <path d="M14 10h14l10 10v24H14V10z" stroke="#6366F1" strokeWidth="2" fill="none" strokeLinejoin="round"/>
                  <path d="M28 10v10h10" stroke="#6366F1" strokeWidth="2" strokeLinejoin="round"/>
                  <text x="17" y="38" fontSize="9" fontWeight="700" fill="#6366F1" fontFamily="monospace">PDF</text>
                </svg>
              </div>
              <h3 className="drop-title">
                {dragOver ? "Release to upload" : "Drop your PDF here"}
              </h3>
              <p className="drop-sub">or click to browse</p>
              <button
                className="browse-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
              >
                Browse File
              </button>
              <p className="drop-hint">PDF files only · Max 50 MB</p>
            </div>
          )}
        </div>
      )}

      {/* Error */}
      {status === "error" && (
        <div className="upload-error-box fade-in">
          <span className="error-icon">⚠</span>
          <p>{error}</p>
          <button className="retry-btn" onClick={onReset}>Try Again</button>
        </div>
      )}

      {/* Success */}
      {isSuccess && (
        <div className="upload-success-box fade-in">
          <div className="success-check">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="15" stroke="#22c55e" strokeWidth="2"/>
              <path d="M9 16.5l5 5 9-9" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="success-info">
            <p className="success-title">PDF Uploaded Successfully</p>
            <p className="success-filename">{filename}</p>
            <span className="doc-ready-badge">Document Ready</span>
          </div>
          <button className="upload-another-btn" onClick={onReset} title="Upload another PDF">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 8a6 6 0 1 0 12 0A6 6 0 0 0 2 8zm6-3v6m-3-3h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            New PDF
          </button>
        </div>
      )}
    </div>
  );
}
