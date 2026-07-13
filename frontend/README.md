# RAG Document Assistant — Frontend

Modern React frontend for your Flask RAG backend.

## Stack
- React 18 (functional components + hooks)
- Vite (dev server + bundler)
- Vanilla CSS (no UI library)
- Native fetch API

---

## Quick Start

### 1. Install dependencies
```bash
cd rag-frontend
npm install
```

### 2. Start Flask backend
Make sure your Flask server is running on `http://localhost:5000`.

```bash
# In your Flask project directory:
python app.py
```

### 3. Start the frontend
```bash
npm run dev
```

Opens at **http://localhost:3000**

The Vite dev server proxies `/upload` and `/ask` to `localhost:5000` automatically — no CORS issues.

---

## Production Build

```bash
npm run build
# Outputs to dist/
```

Serve `dist/` with any static host (Nginx, Vercel, Netlify).

For production, set the correct `BASE_URL` in `src/services/api.js`:
```js
const BASE_URL = "https://your-flask-api.com";
```

---

## Project Structure

```
rag-frontend/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx              # React entry point
    ├── App.jsx               # Root component, routing, dark mode
    ├── App.css               # All styles (tokens, components, animations)
    ├── services/
    │   └── api.js            # uploadPDF() + askQuestion()
    ├── hooks/
    │   └── useRAG.js         # useUpload() + useChat()
    ├── components/
    │   ├── UploadSection.jsx # Drag-drop PDF uploader
    │   ├── ChatWindow.jsx    # Main chat UI + input bar
    │   ├── MessageBubble.jsx # User/AI message with copy + timestamp
    │   ├── TypingIndicator.jsx
    │   └── Sidebar.jsx       # Doc info + navigation
    └── pages/
        └── Home.jsx          # Landing page
```

---

## Features

- Drag-and-drop or browse PDF upload
- Animated upload progress (4 stages)
- Auto-switches to chat after successful upload
- Chat history with timestamps
- Copy AI response button
- Dark / light mode toggle
- Typing indicator while AI thinks
- Suggestion chips to quick-start conversation
- Responsive (desktop, tablet, mobile)
- Keyboard shortcut: Enter to send, Shift+Enter for newline

---

## Connecting to Flask

The frontend expects two endpoints on your Flask server:

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/upload` | POST multipart/form-data (field: `pdf`) | Upload & index PDF |
| `/ask` | POST JSON `{ pdf_name, question }` | Query the document |

If your Flask server runs on a different port or host, update `BASE_URL` in `src/services/api.js`.

If Flask needs CORS headers (for direct connections without the proxy):
```python
from flask_cors import CORS
CORS(app)
```
