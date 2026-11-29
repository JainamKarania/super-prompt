import uuid

from httpx import AsyncClient

OTHER_OWNER = "22222222-2222-4222-8222-222222222222"
BODY = {"prompt": "write a blog about coffee", "task": "writing"}


async def test_analysis_includes_its_task(client: AsyncClient) -> None:
    created = await client.post("/api/analyze", json=BODY)

    assert created.json()["task"] == "writing"


async def test_owner_can_delete_their_analysis(client: AsyncClient) -> None:
    analysis_id = (await client.post("/api/analyze", json=BODY)).json()["id"]

    deleted = await client.delete(f"/api/analyses/{analysis_id}")
    fetched = await client.get(f"/api/analyses/{analysis_id}")
    listed = await client.get("/api/analyses")

    assert deleted.status_code == 204
    assert fetched.status_code == 404
    assert listed.json() == []


async def test_other_owner_cannot_delete_it(client: AsyncClient) -> None:
    analysis_id = (await client.post("/api/analyze", json=BODY)).json()["id"]

    attempt = await client.delete(
        f"/api/analyses/{analysis_id}", headers={"X-Owner-Id": OTHER_OWNER}
    )
    still_there = await client.get(f"/api/analyses/{analysis_id}")

    assert attempt.status_code == 404
    assert still_there.status_code == 200


async def test_deleting_an_unknown_id_is_a_404(client: AsyncClient) -> None:
    response = await client.delete(f"/api/analyses/{uuid.uuid4()}")

    assert response.status_code == 404


async def test_deleting_a_malformed_id_is_a_422(client: AsyncClient) -> None:
    response = await client.delete("/api/analyses/not-a-uuid")

    assert response.status_code == 422
