/**
 * Converts internal UI symptom state to the required JSON output schema.
 * 
 * Required schema:
 * {
 *   "symptoms": [
 *     {
 *       "body_part": "abdomen",
 *       "symptom_type": "burning",
 *       "intensity": 7,
 *       "duration": "2 days"
 *     }
 *   ],
 *   "notes": "optional text",
 *   "timestamp": "auto-generated"
 * }
 */
export function formatSymptomData(symptoms, additionalNotes = "") {
  return {
    symptoms: symptoms.map(s => ({
      body_part: s.bodyPart || "unknown",
      symptom_type: s.type || "unknown",
      intensity: parseInt(s.intensity, 10) || 0,
      duration: s.duration || "unknown"
    })),
    notes: additionalNotes,
    timestamp: new Date().toISOString()
  };
}
