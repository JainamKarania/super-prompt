import hashlib
import uuid
from typing import Any

from sqlalchemy import delete, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.models import AnalysisRecord


def prompt_hash(prompt: str, task: str) -> str:
    normalized = " ".join(prompt.split()).lower()
    return hashlib.sha256(f"{task}|{normalized}".encode()).hexdigest()


async def create(
    session: AsyncSession,
    *,
    owner_id: str,
    original: str,
    improved: str,
    task: str,
    overall: float,
    dimensions: list[dict[str, Any]],
    changes: list[str],
    techniques: list[dict[str, str]],
) -> AnalysisRecord:
    record = AnalysisRecord(
        owner_id=owner_id,
        original=original,
        improved=improved,
        task=task,
        overall=overall,
        dimensions=dimensions,
        changes=changes,
        techniques=techniques,
        prompt_hash=prompt_hash(original, task),
    )
    session.add(record)
    await session.commit()
    await session.refresh(record)
    return record


async def get(
    session: AsyncSession, analysis_id: uuid.UUID, owner_id: str
) -> AnalysisRecord | None:
    return await session.scalar(
        select(AnalysisRecord).where(
            AnalysisRecord.id == analysis_id,
            AnalysisRecord.owner_id == owner_id,
        )
    )


async def list_recent(
    session: AsyncSession, owner_id: str, limit: int = 50
) -> list[AnalysisRecord]:
    result = await session.scalars(
        select(AnalysisRecord)
        .where(AnalysisRecord.owner_id == owner_id)
        .order_by(AnalysisRecord.created_at.desc())
        .limit(limit)
    )
    return list(result)


async def remove(session: AsyncSession, analysis_id: uuid.UUID, owner_id: str) -> bool:
    deleted = await session.scalar(
        delete(AnalysisRecord)
        .where(
            AnalysisRecord.id == analysis_id,
            AnalysisRecord.owner_id == owner_id,
        )
        .returning(AnalysisRecord.id)
    )
    await session.commit()
    return deleted is not None
