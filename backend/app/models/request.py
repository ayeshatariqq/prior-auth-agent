from sqlalchemy import Column, Integer, String, Text, DateTime, JSON
from sqlalchemy.sql import func
from ..database import Base


class PARequest(Base):
    __tablename__ = "pa_requests"

    id           = Column(Integer, primary_key=True, index=True)
    patient_name = Column(String, nullable=False)
    insurance    = Column(String, nullable=False)
    medication   = Column(String, nullable=False)
    diagnosis    = Column(String, nullable=False)
    notes        = Column(Text, nullable=True)

    # AI agent output
    decision        = Column(String, nullable=True)
    confidence      = Column(String, nullable=True)
    summary         = Column(Text, nullable=True)
    criteria        = Column(JSON, nullable=True)
    rationale       = Column(Text, nullable=True)
    escalation_note = Column(Text, nullable=True)
    next_step       = Column(Text, nullable=True)

    status     = Column(String, default="pending")
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
