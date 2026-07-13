# 📄 RAG Document Assistant

A simple Retrieval-Augmented Generation (RAG) application built with **Flask**, **LangChain**, **FAISS**, and **HuggingFace Embeddings**. Upload a PDF and ask questions about its contents using an LLM.

## 🚀 Features

- Upload PDF documents
- Extract text using PyPDFLoader
- Split documents into semantic chunks
- Generate embeddings with **BAAI/bge-small-en-v1.5**
- Store embeddings in **FAISS**
- Retrieve relevant context using similarity search
- Generate answers using an LLM through **OpenRouter**

## 🛠️ Tech Stack

### Backend
- Flask
- LangChain
- FAISS
- HuggingFace Embeddings
- PyPDFLoader
- OpenRouter API

### Frontend
- React
- JavaScript
- CSS

## 📂 Project Structure

```text
rag/
├── app/
│   ├── routes/
│   ├── uploads/
│   ├── vectordb/
│   ├── function.py
│   ├── llm.py
│   └── __init__.py
├── run.py
├── frontend/
└── README.md
```

## ⚙️ Installation

### Clone the repository

```bash
git clone <your-repository-url>
cd rag
```

### Create a virtual environment

```bash
python -m venv venv
```

### Activate it

**Windows**

```bash
venv\Scripts\activate
```

**Linux/macOS**

```bash
source venv/bin/activate
```

### Create a `.env` file

```env
OPENROUTER_API_KEY=your_api_key
```

### Run the server

```bash
python run.py
```

The backend will start at:

```
http://127.0.0.1:5000
```

## 📌 API Endpoints

### Upload PDF

```
POST /upload
```

**Form Data**

| Key | Type |
|------|------|
| pdf | File |

---

### Ask Question

```
POST /ask
```

**Request**

```json
{
  "pdf_name": "OperatingSystem",
  "question": "What is CPU scheduling?"
}
```

**Response**

```json
{
  "answer": "..."
}
```

## 🔮 Future Improvements

- Multiple PDF support
- Chat history
- Source citations
- Streaming responses
- Hybrid search
- Authentication
- Docker deployment

## 📄 License

This project is for learning and educational purposes.
