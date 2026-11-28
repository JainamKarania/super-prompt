from dataclasses import dataclass, field
from datetime import UTC, datetime
from typing import Any

from httpx import AsyncClient

from app.services.stats import compute_stats

BODY = {"prompt": "write a blog about coffee", "task": "writing"}
OTHER_OWNER = "22222222-2222-4222-8222-222222222222"


@dataclass(frozen=True)
class Row:
    overall: float
    created_at: datetime
    task: str = "writing"
    dimensions: list[dict[str, Any]] = field(default_factory=list)
    techniques: list[dict[str, str]] = field(default_factory=list)


def day(n: int) -> datetime:
    return datetime(2026, 11, n, 10, 0, tzinfo=UTC)


def test_no_analyses_gives_empty_stats() -> None:
    stats = compute_stats([])

    assert stats.total == 0
    assert stats.average_score is None
    assert stats.best_score is None
    assert stats.trend == []
    assert stats.dimensions == []


def test_totals_average_and_best() -> None:
    stats = compute_stats([Row(4.0, day(1)), Row(7.0, day(2)), Row(9.0, day(3))])

    assert stats.total == 3
    assert stats.average_score == 6.7
    assert stats.best_score == 9.0


def test_trend_groups_by_day_in_order() -> None:
    stats = compute_stats([Row(8.0, day(2)), Row(4.0, day(1)), Row(6.0, day(1))])

    assert [(p.date, p.average, p.count) for p in stats.trend] == [
        ("2026-11-01", 5.0, 2),
        ("2026-11-02", 8.0, 1),
    ]


def test_trend_keeps_only_the_latest_days() -> None:
    rows = [Row(5.0, day(n)) for n in range(1, 21)]

    stats = compute_stats(rows)

    assert len(stats.trend) == 14
    assert stats.trend[0].date == "2026-11-07"
    assert stats.trend[-1].date == "2026-11-20"


def test_dimensions_are_averaged_weakest_first() -> None:
    rows = [
        Row(
            5.0,
            day(1),
            dimensions=[
                {"name": "clarity", "score": 8, "feedback": ""},
                {"name": "context", "score": 2, "feedback": ""},
            ],
        ),
        Row(
            5.0,
            day(2),
            dimensions=[
                {"name": "clarity", "score": 6, "feedback": ""},
                {"name": "context", "score": 4, "feedback": ""},
            ],
        ),
    ]

    stats = compute_stats(rows)

    assert [(d.name, d.average) for d in stats.dimensions] == [
        ("context", 3.0),
        ("clarity", 7.0),
    ]


def test_techniques_are_counted_most_common_first() -> None:
    role = {"title": "Assign a role", "source": "https://example.com/role"}
    fmt = {"title": "Specify the output format", "source": "https://example.com/format"}
    rows = [
        Row(5.0, day(1), techniques=[fmt]),
        Row(5.0, day(2), techniques=[role, fmt]),
        Row(5.0, day(3), techniques=[fmt]),
    ]

    stats = compute_stats(rows)

    assert [(t.title, t.count) for t in stats.techniques] == [
        ("Specify the output format", 3),
        ("Assign a role", 1),
    ]


def test_tasks_are_counted() -> None:
    rows = [Row(5.0, day(1), task="coding"), Row(5.0, day(2)), Row(5.0, day(3))]

    stats = compute_stats(rows)

    assert [(t.task, t.count) for t in stats.tasks] == [("writing", 2), ("coding", 1)]


async def test_stats_endpoint_counts_only_my_analyses(client: AsyncClient) -> None:
    await client.post("/api/analyze", json=BODY)
    await client.post("/api/analyze", json=BODY)

    mine = (await client.get("/api/stats")).json()
    theirs = (await client.get("/api/stats", headers={"X-Owner-Id": OTHER_OWNER})).json()

    assert mine["total"] == 2
    assert mine["trend"][0]["count"] == 2
    assert mine["techniques"][0]["count"] == 2
    assert "averageScore" in mine
    assert theirs["total"] == 0
    assert theirs["averageScore"] is None
