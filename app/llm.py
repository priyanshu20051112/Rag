import os

from dotenv import load_dotenv
from langchain_openrouter import ChatOpenRouter
from langchain_core.prompts import ChatPromptTemplate

load_dotenv()

llm = ChatOpenRouter(
    api_key=os.getenv("OPENROUTER_API_KEY"),
    model="google/gemma-4-26b-a4b-it:free",
    temperature=0.7
)


def generate_answer(question, documents):

    context = "\n\n".join(
        [doc.page_content for doc in documents]
    )

    prompt = ChatPromptTemplate.from_template(
        """
    You are a helpful AI assistant.

    Answer the user's question ONLY using the provided context.
    If the answer is not present in the context, reply:
    "I couldn't find the answer in the uploaded document."
    Context:
    {context}

    Question:
    {question}

    Answer:
    """
    )
    chain = prompt | llm
    response = chain.invoke(
        {
            "context": context,
            "question": question
        }
    )
    return response.content