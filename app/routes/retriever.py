from langchain_community.vectorstores import FAISS
from app.function import embedding_model
import os
def retrieve_chunks(question,pdf_name):
    vector_path=os.path.join('app','vectordb',pdf_name)
    vectorstorage= FAISS.load_local(
        vector_path,
        embedding_model,
        allow_dangerous_deserialization=True
    )
    result=vectorstorage.similarity_search(
        question,
        k=3
    )

    return result

