from flask import request,Flask,Blueprint,jsonify
import os
from app.function import process_pdf
pdf_bp=Blueprint('pdf',__name__)
@pdf_bp.route('/upload',methods=['POST'])
def get_pdf():
    if 'pdf' not in request.files:
        return jsonify({
            'error':'no PDF uploaded'
        }),400
    pdf=request.files['pdf']
    if pdf.filename=="":
        return jsonify({
            'error': 'no file selected'
        }),400
    if not pdf.filename.lower().endswith('.pdf'):
        return jsonify({
            'error':'only pdf files are allowed'
        }),400
    path=os.path.join('app','uploads',pdf.filename)
    pdf.save(path)
    try:
        process_pdf(path)
    except Exception as e:
        return jsonify({
            'error':str(e)
        }),500
    return jsonify({
    "status": "success",
    "filename": pdf.filename,
    "vectorstore": pdf.filename.split(".")[0]
    }), 200