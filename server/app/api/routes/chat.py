from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from app.services.nlp_service import generate_chat_response

router = APIRouter(prefix="/chat", tags=["Chat"])

class ChatMessage(BaseModel):
    sender: str
    text: str

class ChatRequest(BaseModel):
    text: str
    history: Optional[List[ChatMessage]] = []

class ChatResponse(BaseModel):
    text: str
    is_emergency: bool
    extracted: dict

@router.post("/", response_model=ChatResponse)
def send_message(request: ChatRequest):
    try:
        # Pass text and simplified history to NLP service
        history_dicts = [{"sender": m.sender, "text": m.text} for m in request.history]
        result = generate_chat_response(request.text, history_dicts)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
