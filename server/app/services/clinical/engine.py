from typing import List
from app.schemas.symptom import SymptomCreate
from .analyzer import SymptomAnalyzer
from .rules import RULES, EMERGENCY_KEYWORDS

class ClinicalDecisionEngine:
    def __init__(self):
        self.analyzer = SymptomAnalyzer()
        self.risk_hierarchy = {"Low": 1, "Medium": 2, "High": 3, "Critical": 4}

    def _check_emergency(self, symptoms: List[SymptomCreate]) -> bool:
        for s in symptoms:
            text = f"{s.body_part} {s.symptom_type}".lower()
            for kw in EMERGENCY_KEYWORDS:
                if kw in text:
                    return True
        return False

    def evaluate(self, symptoms: List[SymptomCreate]) -> dict:
        detected_diseases = []
        highest_risk = "Low"
        all_recommendations = set()
        
        possible_emergency = self._check_emergency(symptoms)
        if possible_emergency:
            highest_risk = "Critical"

        for raw_symptom in symptoms:
            s = self.analyzer.normalize(raw_symptom)
            matched = False
            for rule in RULES:
                try:
                    if rule["condition"](s):
                        detected_diseases.append({
                            "condition": rule["disease"],
                            "likelihood": rule["likelihood"],
                            "risk": rule["risk"]
                        })
                        for rec in rule["recommendations"]:
                            all_recommendations.add(rec)
                        
                        if self.risk_hierarchy[rule["risk"]] > self.risk_hierarchy[highest_risk]:
                            highest_risk = rule["risk"]
                            
                        matched = True
                except Exception:
                    continue
                    
            if not matched:
                detected_diseases.append({
                    "condition": "Unspecified Symptom Match",
                    "likelihood": "Unknown",
                    "risk": "Low"
                })
                all_recommendations.add("Monitor the symptom carefully")
                
        # Deduplicate diseases based on condition name
        unique_diseases = {d['condition']: d for d in detected_diseases}.values()

        return {
            "diseases": list(unique_diseases),
            "risk_level": highest_risk,
            "possible_emergency": possible_emergency,
            "recommendations": list(all_recommendations),
            "disclaimer": "This is an AI analysis and not a confirmed medical diagnosis. Please consult a doctor."
        }
