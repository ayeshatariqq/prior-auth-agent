from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from ..database import get_db
from ..models.request import PARequest
from ..schemas.request import PARequestResponse

router = APIRouter(prefix="/api/requests", tags=["requests"])


@router.get("/", response_model=List[PARequestResponse])
def list_requests(
    status: Optional[str] = Query(None),
    skip: int = 0,
    limit: int = 50,
    db: Session = Depends(get_db),
):
    q = db.query(PARequest)
    if status:
        q = q.filter(PARequest.status == status)
    return q.order_by(PARequest.created_at.desc()).offset(skip).limit(limit).all()


@router.get("/{request_id}", response_model=PARequestResponse)
def get_request(request_id: int, db: Session = Depends(get_db)):
    req = db.query(PARequest).filter(PARequest.id == request_id).first()
    if not req:
        raise HTTPException(status_code=404, detail="Not found")
    return req


@router.patch("/{request_id}/status")
def update_status(request_id: int, status: str, db: Session = Depends(get_db)):
    req = db.query(PARequest).filter(PARequest.id == request_id).first()
    if not req:
        raise HTTPException(status_code=404, detail="Not found")
    req.status = status
    db.commit()
    return {"ok": True}
