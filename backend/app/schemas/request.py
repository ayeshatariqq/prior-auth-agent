from pydantic import BaseModel
from typing import Optional, List, Any
from datetime import datetime


class PARequestCreate(BaseModel):
    patient_name: str
    insurance: str
    medication: str
    diagnosis: str
    notes: Optional[str] = None


class CriterionResult(BaseModel):
    label: str
    status: str  # met | unmet | indeterminate
    note: str


class AgentResult(BaseModel):
    decision: str
    confidence: str
    summary: str
    criteria: List[CriterionResult]
    rationale: str
    escalation_note: Optional[str] = ""
    next_step: str


class PARequestResponse(BaseModel):
    id: int
    patient_name: str
    insurance: str
    medication: str
    diagnosis: str
    notes: Optional[str]
    decision: Optional[str]
    confidence: Optional[str]
    summary: Optional[str]
    criteria: Optional[List[Any]]
    rationale: Optional[str]
    escalation_note: Optional[str]
    next_step: Optional[str]
    status: str
    created_at: datetime

    class Config:
        from_attributes = True
