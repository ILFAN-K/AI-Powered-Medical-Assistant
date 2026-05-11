from pydantic import BaseModel
from datetime import datetime
from typing import List

class SymptomCreate(BaseModel):
    body_part: str
    symptom_type: str
    intensity: int
    duration: str

class SymptomListRequest(BaseModel):
    symptoms: List[SymptomCreate]

class SymptomResponse(SymptomCreate):
    id: int
    user_id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
