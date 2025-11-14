import os
import sys
import torch
from langchain_community.document_loaders import PyPDFLoader
from langchain_huggingface import HuggingFaceEndpoint, ChatHuggingFace
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import Chroma
from langchain_huggingface import HuggingFaceEmbeddings
import json

# --- Read input from argv ---
if len(sys.argv) < 3:
    print("Error: role and document paths JSON argument are required")
    sys.exit(1)

role = sys.argv[1].upper()
try:
    # Expect JSON array of file paths from Node.js
    doc_paths = json.loads(sys.argv[2])
    if not isinstance(doc_paths, list) or not doc_paths:
        raise ValueError("doc_paths must be a non-empty list")
except Exception as e:
    print(f"Error parsing document paths: {e}")
    sys.exit(1)

# --- Load documents dynamically ---
def load_documents(paths):
    docs = []
    for p in paths:
        if os.path.exists(p):
            loader = PyPDFLoader(p)
            docs.extend(loader.load())
        else:
            print(f"Warning: file not found: {p}")
    return docs

documents = load_documents(doc_paths)
if not documents:
    print(f"No documents available for role {role}")
    sys.exit(0)

# --- Build Chroma vector store ---
def create_chroma_index(docs, persist_directory=None):
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)
    docs_texts = [doc.page_content for doc in docs]
    chunks = text_splitter.split_text("\n\n".join(docs_texts))

    device = "cuda" if torch.cuda.is_available() else "cpu"
    embedding_model = HuggingFaceEmbeddings(
        model_name="sentence-transformers/all-MiniLM-L6-v2",
        model_kwargs={"device": device}
    )

    vectorstore = Chroma.from_texts(chunks, embedding_model, persist_directory=persist_directory)
    return vectorstore

vectorstore = create_chroma_index(documents)

# --- Format guide for all roles ---
format_guide = """
Write a short (3-5 sentences) summary in paragraph form.
Include only information relevant to the user's role.
Avoid bullet points or headers.
Keep it clear, professional, and concise.
"""

# --- Role-specific prompts ---
role_prompts = {
    "NEW_HIRE": f"Summarize this document **only for a NEW_HIRE**. Include only information they need to understand and get started. Include information about frameworks, technologies, and systems used.\n{format_guide}",
    "MANAGER": f"Summarize this document **only for a MANAGER**, focusing on KPIs, high-level decisions, and strategic insights.\n{format_guide}",
    "PRODUCT_OWNER": f"Summarize this document **only for a PRODUCT_OWNER**, focusing on business impact, strategic decisions, and priorities.\n{format_guide}",
    "PROJECT_LEAD": f"Summarize this document **only for a PROJECT_LEAD**, combining technical and managerial insights relevant to project execution.\n{format_guide}"
}

prompt_text = role_prompts.get(role, f"Summarize documents for role {role}.\n{format_guide}")

# --- Retrieve top-k relevant chunks ---
query_text = f"Summarize for {role}"
relevant_chunks = vectorstore.similarity_search(query_text, k=3)
combined_text = "\n\n".join([chunk.page_content for chunk in relevant_chunks])

# --- LLaMA 3.2 ---
HUGGINGFACE_API_TOKEN = os.getenv("HUGGINGFACE_API_TOKEN")
llm = HuggingFaceEndpoint(
    repo_id="meta-llama/Llama-3.2-3b-Instruct",
    task="text-generation",
    huggingfacehub_api_token=HUGGINGFACE_API_TOKEN
)
model = ChatHuggingFace(llm=llm)

# --- Build prompt template ---
prompt_template = ChatPromptTemplate.from_messages([
    ('system', f'{prompt_text}\n\n{{context}}')
])

chain = (
    {'context': lambda x: combined_text}
    | prompt_template
    | model
    | StrOutputParser()
)

# --- Generate and print summary ---
summary = chain.invoke([None])
print(summary)
