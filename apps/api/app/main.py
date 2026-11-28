from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.routes import analyses, analyze, stats

app = FastAPI(title="Super Prompt API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    expose_headers=["Retry-After"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(analyze.router, prefix="/api")
app.include_router(analyses.router, prefix="/api")
app.include_router(stats.router, prefix="/api")


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
