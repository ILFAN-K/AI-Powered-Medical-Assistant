from sqlalchemy.orm import Session
from app.models.diagnosis import Diagnosis
from app.schemas.symptom import SymptomCreate
from typing import List
from app.services.clinical import engine

def generate_diagnosis(db: Session, symptoms: List[SymptomCreate], user_id: int):
    # Evaluate symptoms using the new Clinical Decision Engine
    result_data = engine.evaluate(symptoms)
    
    # Store diagnosis result in DB
    new_diagnosis = Diagnosis(
        user_id=user_id,
        result=result_data,
        risk_level=result_data["risk_level"]
    )
    db.add(new_diagnosis)
    db.commit()
    db.refresh(new_diagnosis)
    
    return new_diagnosis
