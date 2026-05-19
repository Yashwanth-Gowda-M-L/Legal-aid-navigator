# Legal Aid Navigator for Common Citizens

A complete MERN full-stack project for common citizens to understand legal rights, find legal help, use basic legal document formats, chat with an AI legal assistant, and access emergency contacts.

## Tech Stack

- Frontend: React.js, Tailwind CSS, Vite
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose
- Authentication: JWT and bcrypt
- API: REST API

## Project Structure

```txt
legal-aid-navigator/
  client/
  server/
  README.md
```

## Main Features

- Modern dark blue, teal, and white legal-tech UI
- Home, login, signup, dashboard, AI assistant, legal help, rights, documents, emergency, and contact pages
- Multi-language UI selector with JSON translation files
- Protected dashboard route
- JWT authentication with hashed passwords
- MongoDB models for users, contact messages, AI chats, saved issues, and document downloads
- Provider-flexible LLM legal assistant at `POST /api/ai/chat` using OpenAI, local Ollama, Hugging Face, or OpenAI-compatible servers
- AI-generated legal categories with details pages
- Optional Python analyst hook using Hugging Face `transformers` tokenization and pipelines when Python is installed
- Document templates and downloadable text formats

## Setup

## No-install Local Preview

If npm package download is blocked, run the built-in preview server:

```bash
node offline-preview-server.js
```

Open:

```text
http://localhost:5173
```

This preview uses only Node.js built-in modules and mirrors the main legal-help UI and API shape. The full React, Express, MongoDB app still uses the setup below.

### 1. Install MongoDB

Use a local MongoDB server or MongoDB Atlas.

Local example:

```bash
mongodb://127.0.0.1:27017/legal_aid_navigator
```

### 2. Backend environment

Copy the example file:

```bash
cd server
copy .env.example .env
```

Set values in `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/legal_aid_navigator
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173

AI_PROVIDER=auto
LLM_PROVIDER_ORDER=ollama,huggingface,openai
LLM_TIMEOUT_MS=20000

AI_API_KEY=
OPENAI_API_KEY=
OPENAI_BASE_URL=
OPENAI_MODEL=gpt-4o-mini
OPENAI_CATEGORY_MODEL=gpt-4o-mini

OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama3.2:3b
OLLAMA_CATEGORY_MODEL=llama3.2:3b

HF_API_KEY=
HF_MODEL=mistralai/Mistral-7B-Instruct-v0.3
HF_CATEGORY_MODEL=mistralai/Mistral-7B-Instruct-v0.3

AI_TEMPERATURE_CHAT=0.4
AI_TEMPERATURE_CATEGORIES=0.55
AI_TEMPERATURE_CATEGORY_DETAIL=0.35
AI_TEMPERATURE_TEST=0

ENABLE_PYTHON_ANALYST=true
PYTHON_ANALYST_BIN=python,python3,py
LEGAL_ANALYST_MODEL=facebook/bart-large-mnli
TRANSFORMERS_LOCAL_ONLY=false
```

The assistant uses `AI_PROVIDER` to choose an LLM. Set `AI_PROVIDER=ollama` for a local open-source model, `AI_PROVIDER=huggingface` for hosted open-source models, `AI_PROVIDER=openai` for OpenAI, or provide a fallback list such as `ollama,huggingface,openai`. Legal chat responses and legal categories are generated at request time through the selected LLM provider.

Local open-source Ollama example:

```bash
ollama pull llama3.2:3b
ollama serve
```

Then set:

```env
AI_PROVIDER=ollama
OLLAMA_MODEL=llama3.2:3b
```

Optional Python analyst setup:

```bash
cd server
pip install -r requirements-analyst.txt
```

When Python and `transformers` are available, the backend adds local tokenizer/pipeline analysis as weak context for the LLM prompt. If Python is not installed, the Node API still runs without that local analyst context.

### 3. Frontend environment

Copy the example file:

```bash
cd client
copy .env.example .env
```

Set:

```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Install dependencies

From the project root:

```bash
npm install
```

On Windows PowerShell, if script execution blocks `npm`, use:

```bash
npm.cmd install
```

### 5. Run the full app

From the project root:

```bash
npm run dev
```

On Windows PowerShell:

```bash
npm.cmd run dev
```

Frontend: `http://localhost:5173`

Backend: `http://localhost:5000`

Health check: `http://localhost:5000/api/health`

## API Routes

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/forgot-password`
- `POST /api/auth/change-password`
- `GET /api/user/profile`
- `POST /api/contact`
- `GET /api/ai/key-test`
- `GET /api/ai/provider-test`
- `POST /api/ai/chat`
- `GET /api/legal/categories`
- `GET /api/legal/categories/:slug`
- `GET /api/documents`
- `POST /api/documents/:slug/download`
- `GET /api/documents/downloads/me`
- `GET /api/saved-issues`
- `POST /api/saved-issues`

## Deployment Notes

- Deploy the backend to Render, Railway, Fly.io, or any Node host.
- Deploy the frontend to Vercel, Netlify, or static hosting.
- Set `CLIENT_URL` on the backend to the deployed frontend URL.
- Set `VITE_API_URL` on the frontend to the deployed backend API URL.
- Use MongoDB Atlas for production.
- Use a strong `JWT_SECRET`.

## Disclaimer

This platform provides basic legal information, not professional legal advice. Please consult a qualified lawyer for serious cases.
