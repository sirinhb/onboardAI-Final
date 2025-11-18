# Hugging Face & LLaMA 3.2 Setup Guide

This will help you set up a **Hugging Face** account, request access to the Meta LLaMA 3.2 model, configure access using a **write-access token**, and install the necessary project dependencies.

---

## 1. Create a Hugging Face Account

1.  Go to the **Hugging Face sign-up page**: [https://huggingface.co/join](https://huggingface.co/join)
2.  Sign up using your **email**, **Google**, or **GitHub** account.
3.  **Verify your email** if needed.

---

## 2. Request Access to Meta LLaMA 3.2

Access to this model is **gated**, meaning it requires approval from Meta. It shouldn't actually take too long to receive access.

1.  Visit the model page: **`meta-llama/Llama-3.2-3b-Instruct`**
    * [https://huggingface.co/meta-llama/Llama-3.2-3b-Instruct](https://huggingface.co/meta-llama/Llama-3.2-3b-Instruct)
2.  Click the **"Request Access"** button.
3.  Fill out the required form and **submit** your request.
4.  **Wait for approval**. You will receive an email once your access is granted.
    > **Important:** You cannot use the model until your access is officially approved.

---

## 3. Generate a Write-Access Hugging Face Token

A write-access token is required for certain operations.

1.  Go to your **Hugging Face Settings** for tokens: [https://huggingface.co/settings/tokens](https://huggingface.co/settings/tokens)
2.  Click **"New token"**.
3.  **Name** the token (e.g., `onboardAI-write-token`).
4.  Set the **Role** to **`Write`**.
5.  Click **Generate** and **copy the generated token**.

---

## 4. Set Hugging Face Token as Environment Variable

Set the copied write-access token as an environment variable named **`HUGGINGFACE_API_TOKEN`**.

| Operating System | Command |
| :--- | :--- |
| **Mac/Linux** | `export HUGGINGFACE_API_TOKEN="your_write_token_here"` |
| **Windows (PowerShell)** | `setx HUGGINGFACE_API_TOKEN "your_write_token_here"` |

### **Verification**

Run the appropriate command below to ensure the variable is set correctly.

| Operating System | Command |
| :--- | :--- |
| **Mac/Linux** | `echo $HUGGINGFACE_API_TOKEN` |
| **Windows** | `echo $Env:HUGGINGFACE_API_TOKEN` |

---

## 5. Install Python Requirements

### **Navigate to the Project Directory**

```bash
cd path/to/onboardAI-Final/onboardai-backend/rag_pipeline
```

Next we setup our venv.
```bash
python -m venv .venv
```
Navigate to the rag_pipeline folder
```bash
From \onboardAI-Final -> cd onboardai-backend -> cd rag_pipeline

Final path should be onboardAI-Final\onboardai-backend\rag_pipeline
```
Install packages/libraries from requirements file
```bash
pip install -r requirements.txt
```