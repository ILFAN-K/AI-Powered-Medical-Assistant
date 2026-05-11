import { api } from './api';
import { formatSymptomData } from '../utils/formatSymptomData';

export const symptomService = {
  submitSymptoms: async (symptoms, notes) => {
    const payload = formatSymptomData(symptoms, notes);
    
    // 1. Save symptoms to backend
    await api.post('/symptoms/', payload);
    
    // 2. Generate diagnosis from backend AI
    const response = await api.post('/diagnosis/', payload);
    return response.data;
  }
};
