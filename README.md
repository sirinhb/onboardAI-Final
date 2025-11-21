# Necessary Steps for Deployment

In order to deploy our system, you must follow these steps:

**Note:** Check to see if you have x64 or x86 and download the respective versions for each one.

---

## 1. Install Required Software

1. Download and install Node.js version 18 or higher  
   https://nodejs.org/en/download/current

2. Download and install PostgreSQL version 14 or higher  
   https://www.postgresql.org

3. During installation, make sure to document your PostgreSQL password.

4. Download and install Python version 3.8 or higher (preferably Python 3.11)  
   https://www.python.org/downloads/

5. Ideally, install pgAdmin as well since it provides a GUI for your database  
   https://www.pgadmin.org/download/

---

## 2. Configure pgAdmin

To connect to your database in pgAdmin:

1. Click **Object → Register → Server**
2. Enter the following details:

```
Name: OnboardAI Local
Host: localhost
Port: 5432
Username: onboardai_user
Password: your_secure_password
Database: onboardai_db
```

---

## 3. Download the Repository

7. Download or clone the repository on GitHub (main branch):  
   https://github.com/sirinhb/onboardAI-Final

8. Extract the files if downloaded as a ZIP.

9. Open the project in an IDE such as Visual Studio Code:  
   https://code.visualstudio.com/

---

## 4. Create Your .env File

Create a `.env` file in the backend directory using the following template:

```
# Server configuration
PORT=8080
NODE_ENV=development

# Database configuration
DATABASE_URL="postgresql://onboardai_user:your_secure_password@localhost:5432/onboardai_db"

# JWT configuration
JWT_SECRET= generate in terminal using node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
JWT_EXPIRES_IN=7d

# File Upload Configuration
MAX_FILE_SIZE=734003200
UPLOAD_PATH=./uploads

# API Key Configuration - generate a write token
HUGGINGFACE_API_KEY=[Get from https://huggingface.co/settings/tokens]
```

To generate a HuggingFace token, go to:  
https://huggingface.co/settings/tokens  
Create a new **write** token and save it in your `.env`.  
Once you close the page, you cannot view the token again.  
(You can delete and regenerate tokens anytime.)

---

## 5. Model Access Requirements

To access the model used in this project:

meta-llama/Llama-3.2-3b-Instruct

Request access here:  
https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct

You may replace the model with any gated or non-gated HuggingFace model by replacing this line:

```
repo_id="meta-llama/Llama-3.2-3b-Instruct"
```

This line appears in:

- `onboardai-backend/rag_pipeline/rag_rbac_services_chroma.py`
- `onboardai-backend/rag_pipeline/rag_rbac_chatbot.py`

---

## 6. Backend Setup

Open a terminal and run:

```bash
cd onboardai-backend

# Install dependencies
npm install

# Generate Prisma client
npm run generate

# Run database migrations
npm run migrate

# Seed the database
npm run seed

# Start development server
npm run dev
```

---

## 7. RAG Pipeline Setup

```bash
# Navigate to the folder that has requirements.txt
cd onboardai-backend/rag_pipeline

# Create virtual environment
python -m venv .venv

# Activate virtual environment
# Windows:
source .\.venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

---

## 8. Frontend Setup

Open a second terminal and run:

```bash
# Navigate to the location of package.json
cd onboardAI-Frontend/onboardAI

# Install dependencies
npm install

# Start development server
npm run dev
```
