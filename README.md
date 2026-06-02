# Prior Authorization Agent

An AI-powered triage agent for insurance prior authorization requests.
Built with React + FastAPI + PostgreSQL + Claude API.

## Stack

| Layer | Tech |
|---|---|
| Frontend | React + Vite + TailwindCSS |
| Backend | FastAPI (Python) |
| Database | PostgreSQL + SQLAlchemy |
| AI | Anthropic Claude API |
| Deployment | Vercel (frontend) + Railway (backend) |

---

## Local Setup

### Prerequisites
- Python 3.11+
- Node.js 18+
- Docker (for local Postgres)
- An [Anthropic API key](https://console.anthropic.com)

---

### 1. Clone and start Postgres

```bash
git clone https://github.com/YOUR_USERNAME/prior-auth-agent.git
cd prior-auth-agent

# Start Postgres in the background
docker-compose up -d
```

---

### 2. Backend

```bash
cd backend

# Create and activate virtual environment
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set up environment variables
cp .env.example .env
# Open .env and add your ANTHROPIC_API_KEY

# Run the server
uvicorn app.main:app --reload --port 8000
```

Visit http://localhost:8000/docs to see the interactive API docs.

---

### 3. Frontend

```bash
cd frontend

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Default VITE_API_URL=http://localhost:8000 is fine for local dev

# Run the dev server
npm run dev
```

Visit http://localhost:5173

---

## Project Structure

```
prior-auth-agent/
├── backend/
│   ├── app/
│   │   ├── main.py           # FastAPI entry point, CORS, routes
│   │   ├── config.py         # Reads .env into typed settings
│   │   ├── database.py       # SQLAlchemy engine + session
│   │   ├── models/           # Database table definitions
│   │   ├── schemas/          # API request/response shapes (Pydantic)
│   │   ├── routers/          # Route handlers (agent.py, requests.py)
│   │   └── services/         # Business logic (Claude API calls)
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   └── src/
│       ├── api/client.js     # Axios API calls
│       ├── hooks/useAgent.js # React Query hooks
│       ├── components/       # IntakeForm, ResultCard, Queue, StatsBar
│       └── pages/            # Dashboard, RequestDetail, CaseStudy
├── docker-compose.yml        # Local Postgres
└── .gitignore
```

---

## Deployment

### Backend → Railway
1. Create account at [railway.app](https://railway.app)
2. New project → Deploy from GitHub → select `prior-auth-agent`
3. Set root directory to `/backend`
4. Add a Postgres plugin (Railway sets DATABASE_URL automatically)
5. Add env var: `ANTHROPIC_API_KEY`
6. Add env var: `FRONTEND_URL` = your Vercel URL

### Frontend → Vercel
1. Create account at [vercel.com](https://vercel.com)
2. Import your GitHub repo
3. Set root directory to `/frontend`
4. Add env var: `VITE_API_URL` = your Railway backend URL

---

## API Endpoints

| Method | Path | Description |
|---|---|---|
| POST | /api/agent/run | Submit a PA request, run AI triage |
| GET | /api/requests/ | List all requests (filter by status) |
| GET | /api/requests/{id} | Get a single request |
| PATCH | /api/requests/{id}/status | Update request status |
| GET | /health | Health check |

---

## Git Workflow

```bash
# After making changes:
git add .
git commit -m "feat: description of what you added"
git push

# Good commit prefixes:
# feat:  new feature
# fix:   bug fix
# chore: setup, config, dependencies
# docs:  documentation
# style: formatting, no logic change
```
