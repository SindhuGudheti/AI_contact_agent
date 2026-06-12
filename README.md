# AI Contact Agent

A conversational AI assistant that creates CRM contacts through natural language chat.

---

## Clone the Repository

```bash
git clone https://github.com/Sindhu-Interakt/ai-contact-agent.git
cd ai-contact-agent
```

---

## Environment Setup

Create a `.env` file inside the `backend/` folder:

```bash
cd backend
cp .env.example .env   # or create it manually
```

Add the following variables to `backend/.env`:

```env
PORT=5002
OPENAI_API_KEY=your_openrouter_api_key_here
BAY_API_TOKEN=your_backatyou_api_token_here
```

---

## Run the Backend

```bash
cd backend
npm install
npm run dev
```

Server runs at: `http://localhost:5002`

---

## Run the Frontend

Open a new terminal tab:

```bash
cd frontend
npm install
npm run dev
```

UI runs at: `http://localhost:5173`

---

## Folder Structure

```
ai-contact-agent/
│
├── backend/
│   └── src/
│       ├── config/
│       │   └── environment.ts          # Loads and validates .env variables
│       ├── core/
│       │   ├── entities/
│       │   │   └── contact.entity.ts   # Contact data model
│       │   └── interfaces/
│       │       ├── ai-agent.interface.ts
│       │       └── contact-service.interface.ts
│       ├── infrastructure/
│       │   ├── ai/
│       │   │   ├── openai.agent.ts             # AI agent logic (OpenRouter / DeepSeek)
│       │   │   └── schemas/
│       │   │       └── create-contact.schema.ts # Tool-call schema sent to the LLM
│       │   └── api/
│       │       └── bay-public.service.ts       # Back At You CRM API integration
│       ├── presentation/
│       │   ├── controllers/
│       │   │   └── chat.controller.ts          # Handles incoming HTTP requests
│       │   └── routes/
│       │       └── chat.routes.ts              # Route: POST /api/chat/message
│       ├── app.ts                              # Express app (CORS, middleware, routes)
│       └── index.ts                            # Server entry point
│
└── frontend/
    └── src/
        ├── components/
        │   ├── ChatWindow.tsx   # Chat UI — input box, message list, loading state
        │   └── MessageItem.tsx  # Single message bubble (user or assistant)
        ├── App.tsx              # Root component
        └── main.tsx             # React entry point
```
