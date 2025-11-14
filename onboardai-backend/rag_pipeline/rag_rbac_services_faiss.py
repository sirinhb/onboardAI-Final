import os
import sys
from langchain_community.document_loaders import PyPDFLoader
from langchain_huggingface import HuggingFaceEndpoint, ChatHuggingFace
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_community.vectorstores import FAISS
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter

# --- Configuration ---
role_docs_map = {
    "NEW_HIRE": ["rag_pipeline/data/testdoc1.pdf"],
    "MANAGER": ["rag_pipeline/data/testdoc1.pdf", "rag_pipeline/data/testdoc2.pdf"],
    "PRODUCT_OWNER": ["rag_pipeline/data/testdoc1.pdf", "rag_pipeline/data/testdoc2.pdf"],
    "PROJECT_LEAD": ["rag_pipeline/data/testdoc1.pdf", "rag_pipeline/data/testdoc2.pdf"]
}

def load_documents_for_role(role):
    paths = role_docs_map.get(role, [])
    docs = []
    for p in paths:
        if os.path.exists(p):
            loader = PyPDFLoader(p)
            docs.extend(loader.load())
    return docs

def create_faiss_index(docs):
    # Split text into chunks for better retrieval
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)
    docs_texts = [doc.page_content for doc in docs]
    chunks = text_splitter.split_text("\n\n".join(docs_texts))

    # Use HuggingFace embeddings
    embedding_model = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")
    vectorstore = FAISS.from_texts(chunks, embedding_model)
    return vectorstore

# --- LLaMA 3.2 LLM ---
HUGGINGFACE_API_TOKEN = os.getenv("HUGGINGFACE_API_TOKEN")
llm = HuggingFaceEndpoint(
    repo_id="meta-llama/Llama-3.2-3b-Instruct",
    task="text-generation",
    huggingfacehub_api_token=HUGGINGFACE_API_TOKEN
)
model = ChatHuggingFace(llm=llm)

# --- Summarization ---
def summarize_for_role(role, top_k=3):
    docs = load_documents_for_role(role)
    if not docs:
        return f"No documents available for role {role}."

    # Build FAISS index and get relevant chunks
    vectorstore = create_faiss_index(docs)
    query_text = f"Summarize for {role}"
    relevant_chunks = vectorstore.similarity_search(query_text, k=top_k)
    combined_text = "\n\n".join([chunk.page_content for chunk in relevant_chunks])

    # Prompt formatting
    format_guide = """
Use this consistent summary format:

Project Overview:
- Brief, 2–3 sentence summary of the project and its purpose.

Key Sections:
[Section Title] (relevant to your role)
- Bullet 1
- Bullet 2
- Bullet 3

Insights:
- Main takeaways or role-specific notes (2–4 bullet points)

Keep structure clear, with consistent section headers and bullet formatting.
"""

    role_prompts = {
        "NEW_HIRE": f"Summarize for NEW_HIRE with focus on technical details.\n{format_guide}",
        "MANAGER": f"Summarize for MANAGER with focus on high-level overview.\n{format_guide}",
        "PRODUCT_OWNER": f"Summarize for PRODUCT_OWNER with focus on strategic/business impact.\n{format_guide}",
        "PROJECT_LEAD": f"Summarize for PROJECT_LEAD with technical + strategic insights.\n{format_guide}"
    }

    prompt_text = role_prompts.get(role, f"Summarize documents for role {role}.\n{format_guide}")

    # Build prompt template
    prompt_template = ChatPromptTemplate.from_messages([
        ('system', f'{prompt_text}\n\n{{context}}')
    ])

    # Build chain
    chain = (
        {'context': lambda x: combined_text}
        | prompt_template
        | model
        | StrOutputParser()
    )

    return chain.invoke([None])  # docs are not used here because we pass context manually

# --- Entry point for CLI testing ---
if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Error: role argument is required")
        sys.exit(1)

    user_role = sys.argv[1].upper()
    summary = summarize_for_role(user_role)
    print(summary)
