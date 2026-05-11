from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.core.dependencies import get_db, get_current_user
from app.schemas.symptom import SymptomListRequest, SymptomResponse
from app.services import symptom_service
from app.models.user import User

router = APIRouter(prefix="/symptoms", tags=["symptoms"])

@router.post("/", response_model=List[SymptomResponse])
def create_symptom(request: SymptomListRequest, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return symptom_service.create_symptoms(db=db, request=request, user_id=current_user.id)

@router.get("/", response_model=List[SymptomResponse])
def get_symptoms(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return symptom_service.get_user_symptoms(db=db, user_id=current_user.id)
