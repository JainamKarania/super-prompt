from collections import Counter, defaultdict
from collections.abc import Sequence
from datetime import datetime
from typing import Any, Protocol

from pydantic import BaseModel, ConfigDict
from pydantic.alias_generators import to_camel

TREND_DAYS = 14
TOP_TECHNIQUES = 5


class StatsRow(Protocol):
    """The fields of an analysis that the dashboard needs."""

    @property
    def overall(self) -> float: ...

    @property
    def created_at(self) -> datetime: ...

    @property
    def task(self) -> str: ...

    @property
    def dimensions(self) -> list[dict[str, Any]]: ...

    @property
    def techniques(self) -> list[dict[str, str]]: ...


class CamelModel(BaseModel):
    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True)


class TrendPoint(CamelModel):
    date: str
    average: float
    count: int


class DimensionAverage(CamelModel):
    name: str
    average: float


class TechniqueCount(CamelModel):
    title: str
    source: str
    count: int


class TaskCount(CamelModel):
    task: str
    count: int


class Stats(CamelModel):
    total: int
    average_score: float | None
    best_score: float | None
    trend: list[TrendPoint]
    dimensions: list[DimensionAverage]
    techniques: list[TechniqueCount]
    tasks: list[TaskCount]


def _mean(values: Sequence[float]) -> float:
    return round(sum(values) / len(values), 1)


def compute_stats(rows: Sequence[StatsRow]) -> Stats:
    if not rows:
        return Stats(
            total=0,
            average_score=None,
            best_score=None,
            trend=[],
            dimensions=[],
            techniques=[],
            tasks=[],
        )

    scores = [r.overall for r in rows]

    by_day: dict[str, list[float]] = defaultdict(list)
    for r in rows:
        by_day[r.created_at.date().isoformat()].append(r.overall)
    trend = [
        TrendPoint(date=day, average=_mean(values), count=len(values))
        for day, values in sorted(by_day.items())
    ][-TREND_DAYS:]

    dimension_scores: dict[str, list[float]] = defaultdict(list)
    for r in rows:
        for d in r.dimensions:
            dimension_scores[str(d["name"])].append(float(d["score"]))
    dimensions = sorted(
        (DimensionAverage(name=n, average=_mean(v)) for n, v in dimension_scores.items()),
        key=lambda d: d.average,
    )

    technique_counts: Counter[tuple[str, str]] = Counter()
    for r in rows:
        for t in r.techniques:
            technique_counts[(t["title"], t["source"])] += 1
    techniques = [
        TechniqueCount(title=title, source=source, count=count)
        for (title, source), count in technique_counts.most_common(TOP_TECHNIQUES)
    ]

    tasks = [TaskCount(task=t, count=c) for t, c in Counter(r.task for r in rows).most_common()]

    return Stats(
        total=len(rows),
        average_score=_mean(scores),
        best_score=round(max(scores), 1),
        trend=trend,
        dimensions=dimensions,
        techniques=techniques,
        tasks=tasks,
    )
