import spacy
import google.generativeai as genai
from app.config import settings
import logging

logger = logging.getLogger(__name__)

# Load spaCy model for NER and structured extraction
try:
    nlp = spacy.load("en_core_web_sm")
except Exception as e:
    logger.warning(f"Failed to load spaCy model: {e}. Downloading now may be required.")
    nlp = None

# Configure Gemini
if settings.GEMINI_API_KEY:
    genai.configure(api_key=settings.GEMINI_API_KEY)
    # Using gemini-2.5-flash as it is supported by the current API
    model = genai.GenerativeModel('gemini-2.5-flash')
else:
    model = None

# Emergency Keywords list
EMERGENCY_KEYWORDS = [
    "chest pain", "heart attack", "can't breathe", "shortness of breath", 
    "bleeding profusely", "stroke", "numbness", "suicide", "dying", 
    "severe bleeding", "unconscious"
]

def check_emergency(text: str) -> bool:
    """Checks if the user's message contains life-threatening keywords."""
    text_lower = text.lower()
    for kw in EMERGENCY_KEYWORDS:
        if kw in text_lower:
            return True
    return False

def extract_symptoms(text: str) -> dict:
    """Uses spaCy to extract structured medical entities from text."""
    if not nlp:
        return {"body_parts": [], "conditions": []}
    
    doc = nlp(text)
    body_parts = []
    conditions = []
    
    # Very basic heuristics for demo purposes
    for token in doc:
        # e.g., "head", "stomach", "arm"
        if token.pos_ == "NOUN" and token.dep_ in ["nsubj", "dobj", "pobj"]:
            if token.text.lower() in ["head", "stomach", "arm", "leg", "chest", "back", "throat"]:
                body_parts.append(token.text.lower())
        
        # e.g., "pain", "ache", "fever"
        if token.text.lower() in ["pain", "ache", "fever", "cough", "nausea", "dizzy"]:
            conditions.append(token.text.lower())

    return {
        "body_parts": list(set(body_parts)),
        "conditions": list(set(conditions))
    }

def generate_chat_response(text: str, history: list) -> dict:
    """
    Main pipeline:
    1. Emergency check
    2. NLP Extraction
    3. LLM Response Generation
    """
    # 1. Emergency Detection
    if check_emergency(text):
        return {
            "text": "CRITICAL ALERT: Your symptoms suggest a medical emergency. Please dial 911 or visit the nearest emergency room immediately.",
            "is_emergency": True,
            "extracted": {}
        }

    # 2. Structured Extraction
    extracted_data = extract_symptoms(text)

    # 3. LLM Generation
    response_text = ""
    if model:
        try:
            # Build prompt with context
            prompt = "You are a professional, empathetic AI Doctor assistant for a healthcare application. "
            prompt += "The user has reported the following. "
            if extracted_data['body_parts'] or extracted_data['conditions']:
                prompt += f"I have detected body parts: {', '.join(extracted_data['body_parts'])} and conditions: {', '.join(extracted_data['conditions'])}. "
            
            if history:
                prompt += "\n--- CONVERSATION HISTORY ---\n"
                for msg in history:
                    # History expects dicts with 'sender' and 'text'
                    role = "AI Doctor" if msg.get('sender') == 'ai' else "Patient"
                    prompt += f"{role}: {msg.get('text')}\n"
                prompt += "--- END HISTORY ---\n\n"

            prompt += f"Latest Patient message: '{text}'.\n\n"
            prompt += "CRITICAL RULES:\n"
            prompt += "1. Review the CONVERSATION HISTORY to track all previously mentioned symptoms, duration, and severity.\n"
            prompt += "2. AVOID repetitive robotic empathy (do NOT repeatedly say 'I'm sorry to hear that' or 'I understand'). Be professional, efficient, and natural.\n"
            prompt += "3. When asking for more information, briefly summarize the symptoms you have already collected (e.g., 'You reported a 7/10 headache for 5 days...').\n"
            prompt += "4. Combine related medical questions into a single fluid sentence (e.g., 'Have you noticed blurred vision, weakness, or difficulty speaking?').\n"
            prompt += "5. Do NOT ask for symptoms or details the user has already provided.\n"
            prompt += "6. Assess emergency risk: if symptoms sound critical, advise them to seek immediate care. Otherwise, give 1 piece of general advice.\n"
            prompt += "7. Never prescribe medication."
            
            response = model.generate_content(prompt)
            response_text = response.text
        except Exception as e:
            logger.error(f"Gemini API Error: {e}")
            error_str = str(e)
            if "429" in error_str or "ResourceExhausted" in error_str or "quota" in error_str.lower():
                response_text = "My API quota has been exceeded or I'm being rate limited. Please wait a minute and try again, or check your Google Gemini API limits."
            elif "404" in error_str or "not found" in error_str.lower():
                response_text = "The configured Gemini model is not found. Please ensure the model name is correct."
            else:
                response_text = "I'm having trouble connecting to my AI brain. Can you tell me more about how severe the symptoms are?"
    else:
        # Fallback if no API key
        response_text = "I am a mock AI Doctor because the Gemini API key is missing. Please tell me more about the severity and duration of your symptoms."

    return {
        "text": response_text,
        "is_emergency": False,
        "extracted": extracted_data
    }
