# RAG RBAC Pipeline

This repository contains a **Role-Based Access Control (RBAC) RAG pipeline** that lets users securely query company documents using a language model. The key idea is that users can only access documents relevant to their role, so sensitive information stays protected while still getting useful answers.

---

## Overview

The RAG RBAC pipeline has two main components:

1. **`rag_rbac_services.py`** – Generates summaries of documents tailored to a user’s role.  
2. **`rag_rbac_chatbot.py`** – A chatbot that answers user questions using only the documents the user has access to.  

The system uses:

- **Python** with LangChain, Chroma, and HuggingFace embeddings.  
- **PostgreSQL** or **Express.js + Prisma** for managing documents and role information.  
- **LLaMA 3.2** via HuggingFace for generating answers.

---

## Features

- Role-based access control for `NEW_HIRE`, `MANAGER`, `PRODUCT_OWNER`, and `PROJECT_LEAD`.  
- Smart document retrieval with embeddings and Chroma vectorstore.  
- Summaries and Q&A that are tailored to the user’s role.  
- Secure handling of sensitive info—users won’t see documents they shouldn’t.  

---

## File Descriptions

### `rag_rbac_services.py`

This script is responsible for generating concise summaries of a document depending on the user’s role.

- **Input:** Document ID or path, user role.  
- **Output:** A role-appropriate summary.  
- **Behavior:**
  - Loads the document from the database or file system.
  - Produces a short, clear summary relevant to the user’s role.
  - Excludes info the user shouldn’t see.

**Example:**

```python
from services.rag_rbac_services import generateSummary

summary = generateSummary("NEW_HIRE", "/path/to/testdoc1.pdf")
print(summary)