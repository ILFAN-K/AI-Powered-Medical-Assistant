import { Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

export function SymptomCard({ symptom, onRemove }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-start justify-between"
    >
      <div>
        <h4 className="font-semibold text-slate-800 capitalize">{symptom.bodyPart.replace('_', ' ')} - {symptom.type}</h4>
        <div className="flex gap-3 mt-1 text-sm text-slate-500">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-orange-400"></span>
            Intensity: {symptom.intensity}/10
          </span>
          <span>•</span>
          <span>Duration: {symptom.duration}</span>
        </div>
      </div>
      <button 
        onClick={() => onRemove(symptom.id)}
        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
      >
        <Trash2 size={18} />
      </button>
    </motion.div>
  );
}
