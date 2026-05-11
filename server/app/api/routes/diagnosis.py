from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.dependencies import get_db, get_current_user
from app.schemas.symptom import SymptomListRequest
from app.schemas.diagnosis import DiagnosisResponse
from app.services import ai_service
from app.models.user import User

router = APIRouter(prefix="/diagnosis", tags=["diagnosis"])

@router.post("/", response_model=DiagnosisResponse)
def create_diagnosis(request: SymptomListRequest, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return ai_service.generate_diagnosis(db=db, symptoms=request.symptoms, user_id=current_user.id)
