from sqlalchemy.orm import Session
from fastapi import HTTPException
from app.models.symptom import Symptom
from app.schemas.symptom import SymptomListRequest
from typing import List

def create_symptoms(db: Session, request: SymptomListRequest, user_id: int):
    if not request.symptoms or len(request.symptoms) == 0:
        raise HTTPException(status_code=422, detail="Symptom list cannot be empty")
        
    created_symptoms = []
    for sym_data in request.symptoms:
        # Validate data basic requirements
        if not sym_data.body_part or not sym_data.symptom_type:
            raise HTTPException(status_code=422, detail="Missing required symptom fields")
            
        new_symptom = Symptom(
            user_id=user_id,
            body_part=sym_data.body_part.lower(),
            symptom_type=sym_data.symptom_type.lower(),
            intensity=sym_data.intensity,
            duration=sym_data.duration.lower()
        )
        db.add(new_symptom)
        created_symptoms.append(new_symptom)
        
    db.commit()
    for s in created_symptoms:
        db.refresh(s)
        
    return created_symptoms

def get_user_symptoms(db: Session, user_id: int):
    return db.query(Symptom).filter(Symptom.user_id == user_id).all()
