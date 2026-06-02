from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models.request import PARequest
from ..schemas.request import PARequestCreate, PARequestResponse
from ..services.agent import run_pa_agent

router = APIRouter(prefix="/api/agent", tags=["agent"])


@router.post("/run", response_model=PARequestResponse)
async def run_agent(payload: PARequestCreate, db: Session = Depends(get_db)):
    # 1. Run the AI agent
    try:
        result = await run_pa_agent(payload)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Agent error: {str(e)}")

    # 2. Save to database
    db_request = PARequest(
        **payload.model_dump(),
        decision=result.decision,
        confidence=result.confidence,
        summary=result.summary,
        criteria=[c.model_dump() for c in result.criteria],
        rationale=result.rationale,
        escalation_note=result.escalation_note,
        next_step=result.next_step,
        status="processed",
    )
    db.add(db_request)
    db.commit()
    db.refresh(db_request)
    return db_request
