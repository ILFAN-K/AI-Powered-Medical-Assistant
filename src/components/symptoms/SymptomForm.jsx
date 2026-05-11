import { useState } from 'react';
import { useSymptomStore } from '../../store/symptomStore';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { Plus } from 'lucide-react';

export function SymptomForm() {
  const selectedBodyParts = useSymptomStore(state => state.selectedBodyParts);
  const addSymptom = useSymptomStore(state => state.addSymptom);
  
  const [type, setType] = useState('');
  const [intensity, setIntensity] = useState('5');
  const [duration, setDuration] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedBodyParts.length === 0 || !type || !duration) return;

    selectedBodyParts.forEach(part => {
      addSymptom({
        bodyPart: part,
        type,
        intensity,
        duration
      });
    });

    setType('');
    setIntensity('5');
    setDuration('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-5">
      <h3 className="text-lg font-semibold text-slate-800 border-b border-slate-100 pb-2">Add Symptom Details</h3>
      
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">Selected Body Parts</label>
        <div className="flex flex-wrap gap-2">
          {selectedBodyParts.length > 0 ? selectedBodyParts.map(part => (
            <span key={part} className="px-3 py-1 bg-red-100 text-red-700 text-sm font-medium rounded-full capitalize">
              {part.replace('_', ' ')}
            </span>
          )) : (
            <span className="text-sm text-slate-400 italic">Click on the 3D model to select parts</span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Input 
          label="Symptom Type" 
          placeholder="e.g. Pain, Swelling" 
          value={type}
          onChange={(e) => setType(e.target.value)}
          required
        />
        <Input 
          label="Duration" 
          placeholder="e.g. 2 days" 
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          required
        />
      </div>

      <div>
        <label className="flex justify-between text-sm font-medium text-slate-700 mb-2">
          <span>Intensity</span>
          <span className="text-blue-600 font-bold">{intensity}/10</span>
        </label>
        <input 
          type="range" 
          min="1" 
          max="10" 
          value={intensity}
          onChange={(e) => setIntensity(e.target.value)}
          className="w-full accent-blue-600"
        />
        <div className="flex justify-between text-xs text-slate-400 mt-1">
          <span>Mild</span>
          <span>Severe</span>
        </div>
      </div>

      <Button 
        type="submit" 
        className="w-full" 
        disabled={selectedBodyParts.length === 0 || !type || !duration}
      >
        <Plus size={18} className="mr-2" />
        Add to List
      </Button>
    </form>
  );
}
