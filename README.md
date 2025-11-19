# Necessary Steps for Deployment:
## To deploy our system, you must follow these steps:
### Note: Check to see if you have x64 or x86, and download the respective versions for each one
#### 1. Download and install Node.js version 18 or higher (https://nodejs.org/en/download/current)
#### 2. Download and install PostgreSQL version 14 or higher (https://www.postgresql.org)
#### 3. During installation, make sure to document your PostgreSQL password
#### 4. Download and install Python version 3.8 or higher (https://www.python.org/downloads/), preferably Python version 3.11
#### 5. Ideally, install pgAdmin as well since it gives you a way to look at what is inside your database (https://www.pgadmin.org/download/)
#### 6. Settings to add for pgadmin: Connect to server by clicking Object -> Register -> Server and using these details, hit save when done:
Name: OnboardAI Local

Host: localhost

Port: 5432

Username: onboardai_user

Password: your_secure_password (The password you used for PostgreSQL)

Database: onboardai_db
#### 7. Now download or clone the repository on GitHub from the main branch (https://github.com/sirinhb/onboardAI-Final)
#### 8. Extract the files if they're downloaded as a ZIP into a known location.
#### 9. Open the files in a respective IDE (ex., Visual Studio Code https://code.visualstudio.com/)
#### 10. Create your own .env file following the template below:

  #Server configuration
  
  PORT=8080
  
  NODE_ENV=development

  #Database configuration
  
  DATABASE_URL="postgresql://onboardai_user:your_secure_password@localhost:5432/onboardai_db"


  #JWT configuration
  
  JWT_SECRET= generate in terminal using node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
  
  JWT_EXPIRES_IN=7d 

  #File Upload Configuration
  
  MAX_FILE_SIZE=734003200
  
  UPLOAD_PATH=./uploads

  #API KeyConfiguration - generate a write token
  
  HUGGINGFACE_API_KEY = [Get from https://huggingface.co/settings/tokens]

To generate a HuggingFace token, go to https://huggingface.co/settings/tokens and create a new “write” token. Be sure to save this token in a secure location (such as your .env file). Once you close out of it on the website, you will not be able to access it again.
(It is completely free to delete and generate new tokens in case you lose access to your token)
ADDITIONAL NOTE
To access the model we used (meta-llama/Llama-3.2-3b-Instruct), you must request access and receive approval for its usage. This can be done at the following page:
https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct
You are welcome to replace this model with any other gated or non-gated model by replacing the following line:
repo_id="meta-llama/Llama-3.2-3b-Instruct"
In both of the following files:
onboardai-backend\rag_pipeline\rag_rbac_services_chroma.py
onboardai-backend\rag_pipeline\rag_rbac_chatbot.py
(Replace meta-llama/Llama-3.2-3b-Instruct with any HuggingFace model you have access to)

#### 11. Create a new terminal and run the following commands for the back end: 

cd onboardai-backend

_Install dependencies_: npm install

_Generate Prisma client_: npm run generate

_Run database migrations_: npm run migrate

_Seed the database_: npm run seed

_Start development server_: npm run dev

#### 12. Run the following commands for the RAG Pipeline: 

_Navigate to the folder that has the requirements.txt_: cd onboardai-backend/rag_pipeline

_Create a virtual environment_: python -m venv .venv

_Activate virtual environment_: source .\.venv\Scripts\activate (Windows) or source .venv/bin/activate (macOS/Linux)

_Install dependencies_: pip install -r requirements.txt

#### 13. Open a second terminal and run the following commands to start up the front end: 

_Navigate to the location of package.json_: cd onboardAI-Frontend/onboardAI

_Install dependencies_: npm install

_Start development server_: npm run dev

