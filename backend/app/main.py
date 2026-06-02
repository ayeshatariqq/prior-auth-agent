from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .config import settings
from .database import Base, engine
from .routers import agent
from .routers import requests as requests_router

# Auto-create tables on startup
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Prior Auth Agent API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_url],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(agent.router)
app.include_router(requests_router.router)


@app.get("/health")
def health():
    return {"status": "ok"}
