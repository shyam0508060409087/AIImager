from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import restore

app = FastAPI(title="RestorAI", description="The AI Art Restoration Engine API")

# Configure CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(restore.router, prefix="/api")

@app.get("/api/health")
def health_check():
    return {"status": "ok"}
