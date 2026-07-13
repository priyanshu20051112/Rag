import UploadSection from "../components/UploadSection";

export default function Home({ uploadState, onUpload, onReset }) {
  return (
    <div className="home-page">
      <div className="home-hero">
        <div className="hero-badge fade-in">
          <span className="badge-dot" />
          Powered by LangChain + FAISS
        </div>
        <h1 className="hero-title fade-in-delay-1">
          RAG Document<br />
          <span className="gradient-text">Assistant</span>
        </h1>
        <p className="hero-sub fade-in-delay-2">
          Upload a PDF and have an intelligent conversation<br />
          with your documents using AI.
        </p>

        <div className="fade-in-delay-3">
          <UploadSection
            uploadState={uploadState}
            onUpload={onUpload}
            onReset={onReset}
          />
        </div>

        {uploadState.status === "success" && (
          <p className="ready-prompt fade-in">
            ✓ Your document is indexed — switch to the{" "}
            <strong>Chat</strong> tab to start asking questions.
          </p>
        )}
      </div>

      <footer className="home-footer">
        <p>RAG Assistant · Flask backend · Vanilla React frontend</p>
      </footer>
    </div>
  );
}
