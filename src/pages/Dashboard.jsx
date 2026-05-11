import { useState } from 'react';
import { RiskCard } from '../components/dashboard/RiskCard';
import { Timeline } from '../components/dashboard/Timeline';
import { RecommendationPanel } from '../components/dashboard/RecommendationPanel';
import { useSymptomStore } from '../store/symptomStore';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Activity, Thermometer, Clock, ShieldAlert, Code, ChevronDown, ChevronUp } from 'lucide-react';

export function Dashboard() {
  const { symptoms, diagnosisResult } = useSymptomStore();
  const [showDevMode, setShowDevMode] = useState(false);
  
  if (!diagnosisResult) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <p className="text-slate-500">No diagnosis data available. Please complete a symptom check.</p>
      </div>
    );
  }

  const { risk_level, result } = diagnosisResult;
  const { diseases, recommendations, possible_emergency } = result || {};

  return (
    <div className="space-y-6">
      {/* Emergency Banner */}
      <AnimatePresence>
        {possible_emergency && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-500 text-white p-4 rounded-2xl shadow-lg flex items-center gap-3 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-red-600 animate-pulse opacity-50" />
            <ShieldAlert size={28} className="relative z-10 shrink-0" />
            <div className="relative z-10">
              <h2 className="font-bold text-lg">EMERGENCY ALERT</h2>
              <p className="text-red-50 font-medium">Seek immediate medical attention. Your symptoms indicate a potentially critical condition.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div>
        <h1 className="text-2xl font-bold text-slate-900">Health Overview</h1>
        <p className="text-slate-600 mt-1">Review your AI-generated health summary and recommended actions.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Risk and Symptoms */}
        <div className="lg:col-span-4 space-y-6">
          <RiskCard level={(risk_level || 'low').toLowerCase()} />
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
          >
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <Activity size={18} className="text-indigo-500" />
              Reported Symptoms
            </h3>
            
            <div className="space-y-3">
              {symptoms.map((s, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-100 rounded-xl p-4 hover:border-slate-300 transition-colors">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-slate-800 capitalize">{s.bodyPart || s.body_part} {s.type || s.symptom_type}</span>
                    <span className="text-xs font-medium px-2 py-1 bg-white rounded-md shadow-sm text-slate-600 border border-slate-200">
                      Intensity: {s.intensity}/10
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Clock size={14} />
                    <span>Duration: {s.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Column: Conditions and Recommendations */}
        <div className="lg:col-span-8 space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
          >
            <h3 className="font-semibold text-slate-800 mb-4">AI Analysis</h3>
            
            {diseases && diseases.length > 0 && (
              <div className="mb-8 space-y-4">
                {diseases.map((d, i) => (
                  <div key={i} className="p-5 bg-gradient-to-r from-indigo-50 to-blue-50/30 rounded-xl border border-indigo-100 relative overflow-hidden">
                    <div className="absolute right-0 top-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl -mr-10 -mt-10" />
                    
                    <div className="flex justify-between items-start mb-2 relative z-10">
                      <div className="flex items-center gap-2">
                        <Thermometer className="text-indigo-500" size={20} />
                        <span className="font-bold text-lg text-indigo-950">{d.condition || d}</span>
                      </div>
                      {d.risk && (
                        <span className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase tracking-wide ${
                          d.risk === 'Critical' ? 'bg-red-100 text-red-700' :
                          d.risk === 'High' ? 'bg-orange-100 text-orange-700' :
                          d.risk === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-emerald-100 text-emerald-700'
                        }`}>
                          {d.risk} Risk
                        </span>
                      )}
                    </div>
                    
                    <p className="text-sm text-indigo-900/70 mb-3 relative z-10">
                      Based on your reported symptom pattern, intensity, and duration.
                    </p>

                    {d.likelihood && (
                      <div className="inline-flex items-center gap-1.5 bg-white/60 px-3 py-1.5 rounded-lg border border-indigo-100/50 relative z-10">
                        <span className="text-xs font-medium text-slate-500">Likelihood:</span>
                        <span className="text-sm font-semibold text-indigo-700">{d.likelihood}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
            
            <RecommendationPanel recommendations={recommendations} />
            
            {result?.disclaimer && (
              <div className="mt-6 text-xs text-slate-500 italic p-4 bg-slate-50 rounded-xl border border-slate-100">
                <span className="font-semibold text-slate-700">Medical Disclaimer:</span> {result.disclaimer}
              </div>
            )}
          </motion.div>

          {/* Developer Mode Toggle */}
          <div className="pt-4">
            <button 
              onClick={() => setShowDevMode(!showDevMode)}
              className="flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-slate-600 transition-colors mx-auto"
            >
              <Code size={14} />
              {showDevMode ? 'Hide Developer Data' : 'Show Developer Data'}
              {showDevMode ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
            
            <AnimatePresence>
              {showDevMode && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-inner text-slate-300">
                    <h3 className="font-semibold text-white mb-2">Diagnosis API Response</h3>
                    <p className="text-xs text-slate-500 mb-4">Raw JSON payload from the backend engine.</p>
                    <pre className="text-xs font-mono bg-slate-950 p-4 rounded-xl overflow-x-auto border border-slate-800/50">
                      {JSON.stringify(diagnosisResult, null, 2)}
                    </pre>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
