import { CheckCircle2, AlertCircle, FileText, Info } from 'lucide-react';
import { motion } from 'framer-motion';

export function RecommendationPanel({ recommendations = [] }) {
  if (recommendations.length === 0) {
    return <div className="text-sm text-slate-500 italic p-4 bg-slate-50 rounded-xl">Awaiting AI analysis for recommendations...</div>;
  }

  // Define default doctor warnings based on standard healthcare apps
  const doctorWarnings = [
    "Symptoms persist for more than 48 hours",
    "Pain intensity suddenly increases",
    "You develop a high fever or shortness of breath"
  ];

  return (
    <div className="space-y-6">
      {/* Actionable Checklist */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">General Care Action Plan</h4>
        {recommendations.map((rec, idx) => (
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.1 }}
            key={idx} 
            className="flex items-start gap-3 p-4 bg-white rounded-xl border border-slate-100 shadow-sm hover:border-indigo-200 hover:shadow-md transition-all cursor-default"
          >
            <CheckCircle2 className="text-indigo-500 shrink-0 mt-0.5" size={20} />
            <span className="text-slate-700 font-medium">{typeof rec === 'string' ? rec : rec.description}</span>
          </motion.div>
        ))}
      </div>

      {/* When to see a doctor */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: recommendations.length * 0.1 }}
        className="bg-blue-50/50 rounded-xl p-5 border border-blue-100"
      >
        <div className="flex items-center gap-2 mb-3 text-blue-800 font-semibold">
          <Info size={18} />
          <h4>When to Consult a Doctor</h4>
        </div>
        <ul className="space-y-2">
          {doctorWarnings.map((warning, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-blue-900/80">
              <span className="text-blue-400 mt-1">•</span>
              {warning}
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}
