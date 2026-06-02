import anthropic
import json
from ..config import settings
from ..schemas.request import PARequestCreate, AgentResult

client = anthropic.Anthropic(api_key=settings.anthropic_api_key)

SYSTEM_PROMPT = """You are a Prior Authorization Triage Agent for a medical clinic.
Evaluate insurance prior authorization requests against clinical criteria.

Respond ONLY with a valid JSON object — no markdown, no backticks, no explanation.
Structure:
{
  "decision": "APPROVE" | "ESCALATE" | "DENY",
  "confidence": "high" | "medium" | "low",
  "summary": "One sentence summary",
  "criteria": [
    { "label": "criterion name", "status": "met" | "unmet" | "indeterminate", "note": "brief explanation" }
  ],
  "rationale": "2-3 sentence clinical rationale",
  "escalation_note": "If ESCALATE: specific action needed. Otherwise empty string.",
  "next_step": "Concrete next action for staff"
}

Decision rules:
- APPROVE: all key criteria clearly met from notes provided
- ESCALATE: ambiguous, missing info, or requires physician judgment
- DENY: criteria clearly not met (step therapy incomplete, wrong indication, etc.)"""


async def run_pa_agent(request: PARequestCreate) -> AgentResult:
    user_message = f"""Prior Authorization Request:
- Patient: {request.patient_name}
- Payer: {request.insurance}
- Medication/Procedure: {request.medication}
- Diagnosis (ICD-10): {request.diagnosis}
- Clinical Notes: {request.notes or 'Not provided'}

Evaluate against standard {request.insurance} criteria for {request.medication}.
Check: diagnosis match, step therapy, clinical necessity, documentation completeness."""

    response = client.messages.create(
        model="claude-opus-4-5",
        max_tokens=1024,
        system=SYSTEM_PROMPT,
        messages=[{"role": "user", "content": user_message}]
    )

    raw = response.content[0].text.strip()

    # Defensive: strip markdown fences if model adds them
    if "```" in raw:
        raw = raw.split("```")[1]
        if raw.startswith("json"):
            raw = raw[4:]

    data = json.loads(raw.strip())
    return AgentResult(**data)
