import { useSymptomStore } from '../../store/symptomStore';
import { SymptomCard } from './SymptomCard';
import { AnimatePresence } from 'framer-motion';

export function SymptomList() {
  const symptoms = useSymptomStore(state => state.symptoms);
  const removeSymptom = useSymptomStore(state => state.removeSymptom);

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-slate-800 px-1">Added Symptoms ({symptoms.length})</h3>
      
      {symptoms.length === 0 ? (
        <div className="p-8 text-center border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50 text-slate-500 text-sm">
          No symptoms added yet. Select a body part and fill out the details above.
        </div>
      ) : (
        <div className="space-y-3">
          <AnimatePresence>
            {symptoms.map(symptom => (
              <SymptomCard 
                key={symptom.id} 
                symptom={symptom} 
                onRemove={removeSymptom} 
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
