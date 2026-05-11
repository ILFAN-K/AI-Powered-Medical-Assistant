# Medical Rules definition
RULES = [
    {
        "condition": lambda s: s["body_part"] == "head" and s["intensity"] >= 5,
        "disease": "Migraine",
        "risk": "Medium",
        "likelihood": "High",
        "recommendations": ["Rest in a dark room", "Hydration", "Over-the-counter pain relievers"]
    },
    {
        "condition": lambda s: s["body_part"] == "head" and s["intensity"] < 5,
        "disease": "Tension Headache",
        "risk": "Low",
        "likelihood": "High",
        "recommendations": ["Rest", "Hydration", "Reduce screen time"]
    },
    {
        "condition": lambda s: s["body_part"] == "chest" and s["intensity"] >= 7,
        "disease": "Cardiac Risk",
        "risk": "Critical",
        "likelihood": "Medium",
        "recommendations": ["Seek immediate emergency medical care", "Do not drive yourself"]
    },
    {
        "condition": lambda s: s["body_part"] == "chest" and s["intensity"] < 7,
        "disease": "Mild Chest Discomfort / Heartburn",
        "risk": "Medium",
        "likelihood": "Low",
        "recommendations": ["Monitor symptoms", "Consult a doctor if it persists or worsens", "Avoid heavy meals"]
    },
    {
        "condition": lambda s: s["body_part"] == "abdomen" and s["intensity"] >= 6,
        "disease": "Acute Abdominal Pain",
        "risk": "High",
        "likelihood": "Medium",
        "recommendations": ["Consult a doctor", "Do not eat solid foods", "Stay hydrated"]
    },
    {
        "condition": lambda s: s["body_part"] == "abdomen" and s["intensity"] < 6,
        "disease": "Mild Indigestion",
        "risk": "Low",
        "likelihood": "High",
        "recommendations": ["Rest", "Drink water", "Avoid spicy foods"]
    },
    {
        "condition": lambda s: s["body_part"] == "limb" and s["intensity"] >= 7,
        "disease": "Severe Limb Pain / Muscle Strain",
        "risk": "Medium",
        "likelihood": "High",
        "recommendations": ["Rest the limb", "Apply ice", "Consult a physician if no improvement"]
    }
]

EMERGENCY_KEYWORDS = [
    "chest pain", "heart attack", "can't breathe", "shortness of breath", 
    "bleeding profusely", "stroke", "numbness", "suicide", "dying", 
    "severe bleeding", "unconscious"
]
