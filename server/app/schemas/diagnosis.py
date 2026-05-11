from pydantic import BaseModel
from datetime import datetime
from typing import List, Dict, Any

class DiagnosisResponse(BaseModel):
    id: int
    user_id: int
    result: Dict[str, Any]
    risk_level: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
