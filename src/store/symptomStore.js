import { create } from 'zustand';

export const useSymptomStore = create((set) => ({
  selectedBodyParts: [],
  symptoms: [],
  diagnosisResult: null,
  
  toggleBodyPart: (part) => set((state) => {
    const isSelected = state.selectedBodyParts.includes(part);
    if (isSelected) {
      return { selectedBodyParts: state.selectedBodyParts.filter(p => p !== part) };
    }
    return { selectedBodyParts: [...state.selectedBodyParts, part] };
  }),
  
  addSymptom: (symptom) => set((state) => ({
    symptoms: [...state.symptoms, { id: Date.now().toString(), ...symptom }]
  })),
  
  removeSymptom: (id) => set((state) => ({
    symptoms: state.symptoms.filter(s => s.id !== id)
  })),
  
  setDiagnosisResult: (result) => set({ diagnosisResult: result }),
  
  clearSymptoms: () => set({ symptoms: [], selectedBodyParts: [], diagnosisResult: null })
}));
