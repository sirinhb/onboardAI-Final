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

try:
    if len(sys.argv) < 4:
        print("Usage: python rag_rbac_chatbot.py <ROLE> <QUESTION> <file1> [file2 ...]")
        sys.exit(1)

    role = sys.argv[1].upper()
    question = sys.argv[2]
    file_paths = sys.argv[3:]

    # --- Load documents ---
    docs = []
    for file_path in file_paths:
        if os.path.exists(file_path):
            loader = PyPDFLoader(file_path)
            docs.extend(loader.load())
        else:
            if not os.path.exists(file_path):
                print(f"Warning: file {file_path} does not exist.", file=sys.stderr)

    if not docs:
        print(f"I do not have access to any documents for role {role}.")
        sys.exit(0)

    # --- Create Chroma index ---
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)
    docs_texts = [doc.page_content for doc in docs]
    chunks = text_splitter.split_text("\n\n".join(docs_texts))

    device = "cuda" if torch.cuda.is_available() else "cpu"
    embedding_model = HuggingFaceEmbeddings(
        model_name="sentence-transformers/all-MiniLM-L6-v2",
        model_kwargs={"device": device}
    )

    vectorstore = Chroma.from_texts(chunks, embedding_model)

    # --- Retrieve relevant chunks ---
    top_k = 3
    relevant_chunks = vectorstore.similarity_search(question, k=top_k)
    if not relevant_chunks:
        print("I do not have access to information that answers this question.")
        sys.exit(0)

    combined_text = "\n\n".join([chunk.page_content for chunk in relevant_chunks])

    # --- LLaMA 3.2 LLM ---
    HUGGINGFACE_API_TOKEN = os.getenv("HUGGINGFACE_API_TOKEN")
    llm = HuggingFaceEndpoint(
        repo_id="meta-llama/Llama-3.2-3b-Instruct",
        task="text-generation",
        huggingfacehub_api_token=HUGGINGFACE_API_TOKEN
    )
    model = ChatHuggingFace(llm=llm)

    # --- Prompt template ---
    prompt_text = f"""
You are a helpful assistant. Answer the user's question directly and concisely, based ONLY on the context below. 
Do not mention that the information comes from the context. 
If the answer is not present, respond: "I do not have access to this information."

Question: {question}

Context:
{combined_text}

Answer:
"""

    prompt_template = ChatPromptTemplate.from_messages([('system', prompt_text)])

    chain = (
        {'context': lambda x: combined_text}
        | prompt_template
        | model
        | StrOutputParser()
    )

    answer = chain.invoke([None])
    print(answer)

except Exception as e:
    print(f"Python script error: {e}")
    sys.exit(1)