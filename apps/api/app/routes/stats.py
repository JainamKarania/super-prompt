from fastapi import APIRouter

from app.db import repository
from app.db.session import SessionDep
from app.owner import OwnerDep
from app.services.stats import Stats, compute_stats

router = APIRouter()

# Stats are computed from the most recent analyses of one browser.
MAX_ROWS = 500


@router.get("/stats", response_model=Stats)
async def get_stats(session: SessionDep, owner_id: OwnerDep) -> Stats:
    records = await repository.list_recent(session, owner_id, limit=MAX_ROWS)
    return compute_stats(records)
