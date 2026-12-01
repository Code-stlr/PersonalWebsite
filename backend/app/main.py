"""Minimal FastAPI service exposing GET /api/health without leaking secrets or traces."""

from __future__ import annotations

import os
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse


def _parse_allowed_origins() -> list[str]:
    """Read comma-separated CORS origins from env, defaulting to local Vite dev."""
    raw = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173")
    return [origin.strip() for origin in raw.split(",") if origin.strip()]


app = FastAPI(
    title="Ehsan Bali Portfolio Health API",
    version="0.1.0",
    docs_url=None,
    redoc_url=None,
    openapi_url=None,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=_parse_allowed_origins(),
    allow_methods=["GET"],
    allow_headers=["*"],
)


@app.exception_handler(Exception)
async def unhandled_exception_handler(_request: Request, _exc: Exception) -> JSONResponse:
    """Return a minimal error payload so internal stack traces are never exposed."""
    return JSONResponse(status_code=500, content={"detail": "Internal service error"})


@app.get("/api/health")
async def health_check() -> dict[str, str]:
    """Minimal liveness probe for Caddy and deployment smoke checks."""
    return {"status": "ok", "service": "ehsan-portfolio-api"}
