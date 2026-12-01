"""Tests for the FastAPI health service."""

from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_returns_minimal_ok_payload() -> None:
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok", "service": "ehsan-portfolio-api"}


def test_unknown_route_returns_404_without_trace() -> None:
    response = client.get("/api/nonexistent")
    assert response.status_code == 404
    body = response.json()
    assert list(body.keys()) == ["detail"]


def test_openapi_docs_disabled_in_public_api() -> None:
    assert client.get("/docs").status_code == 404
    assert client.get("/openapi.json").status_code == 404
