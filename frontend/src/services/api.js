// API Service — connects to Flask backend at localhost:5000
const BASE_URL = "http://localhost:5000";

/**
 * Upload a PDF file to the backend.
 * Returns { status, filename, vectorstore }
 */
export async function uploadPDF(file, onProgress) {
  const formData = new FormData();
  formData.append("pdf", file);

  // Simulate staged progress since fetch doesn't expose upload events
  const stages = [
    { label: "Uploading...", pct: 20 },
    { label: "Processing PDF...", pct: 45 },
    { label: "Creating Embeddings...", pct: 70 },
    { label: "Indexing...", pct: 90 },
  ];

  let stageIdx = 0;
  const ticker = setInterval(() => {
    if (stageIdx < stages.length) {
      onProgress?.(stages[stageIdx]);
      stageIdx++;
    }
  }, 900);

  try {
    const res = await fetch(`${BASE_URL}/upload`, {
      method: "POST",
      body: formData,
    });

    clearInterval(ticker);

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || `Upload failed (${res.status})`);
    }

    const data = await res.json();
    onProgress?.({ label: "Done", pct: 100 });
    return data; // { status, filename, vectorstore }
  } catch (err) {
    clearInterval(ticker);
    throw err;
  }
}

/**
 * Ask a question about an uploaded PDF.
 * Returns { answer }
 */
export async function askQuestion(pdfName, question) {
  const res = await fetch(`${BASE_URL}/ask`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ pdf_name: pdfName, question }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `Request failed (${res.status})`);
  }

  return await res.json(); // { answer }
}
