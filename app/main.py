from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .core.database import Base, engine
from .routers import auth, users

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Auth API",
    version="1.0.0",
    description="API REST con FastAPI para autenticación y gestión de usuarios",
)

# Orígenes permitidos para frontend local (CRA y Vite)
ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(users.router)


@app.get("/health")
def health_check():
    return {"status": "ok"}