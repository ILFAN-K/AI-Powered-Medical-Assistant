class SymptomAnalyzer:
    def __init__(self):
        self.body_part_map = {
            "headache": "head",
            "tummy": "abdomen",
            "stomach": "abdomen",
            "belly": "abdomen",
            "chest": "chest",
            "arm": "limb",
            "leg": "limb"
        }

    def normalize(self, symptom):
        """Normalize symptom input for the rule engine."""
        normalized_part = self.body_part_map.get(symptom.body_part.lower(), symptom.body_part.lower())
        
        return {
            "body_part": normalized_part,
            "symptom_type": symptom.symptom_type.lower(),
            "intensity": symptom.intensity,
            "duration": symptom.duration
        }
