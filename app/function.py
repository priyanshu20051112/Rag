from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import FAISS
from langchain_huggingface import HuggingFaceEmbeddings
import os
embedding_model=HuggingFaceEmbeddings(
    model_name="BAAI/bge-small-en-v1.5"
)

def process_pdf(path):
    loader=PyPDFLoader(path)
    document=loader.load()
    splitter=RecursiveCharacterTextSplitter(
        chunk_size=500,
        chunk_overlap=100
    )
    chunks = splitter.split_documents(document)
    vectorstorage=FAISS.from_documents(
        documents=chunks,
        embedding=embedding_model
    )
    pdf_name = os.path.splitext(os.path.basename(path))[0]

    save_path = os.path.join("app","vectordb", pdf_name)

    vectorstorage.save_local(save_path)
    
    