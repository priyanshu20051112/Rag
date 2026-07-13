from flask import Blueprint, request, jsonify

from app.routes.retriever import retrieve_chunks
from app.llm import generate_answer

ask_bp = Blueprint("ask", __name__)

@ask_bp.route("/ask", methods=["POST"])
def ask():
    data = request.get_json()
    if not data:
        return jsonify({
            "error": "Invalid JSON"
            }), 400
    
    pdf_name = data["pdf_name"]
    question = data["question"]
    if not pdf_name or not question:
        return jsonify({
            "error": "Both 'pdf_name' and 'question' are required."
        }), 400
    documents = retrieve_chunks(question, pdf_name)
    answer = generate_answer(question, documents)

    return jsonify({
        "answer": answer
    })