import { Activity, ShieldCheck, AlertCircle, AlertTriangle, HeartPulse } from 'lucide-react';
import { cn } from '../../utils/classNames';
import { motion } from 'framer-motion';

export function RiskCard({ level = 'low' }) {
  const levels = {
    low: { 
      label: 'Low Risk', 
      color: 'text-emerald-600', 
      bg: 'bg-emerald-50', 
      border: 'border-emerald-200',
      icon: ShieldCheck,
      message: 'Monitor symptoms at home. No immediate medical attention required.'
    },
    medium: { 
      label: 'Medium Risk', 
      color: 'text-yellow-600', 
      bg: 'bg-yellow-50', 
      border: 'border-yellow-200',
      icon: AlertCircle,
      message: 'Consult a healthcare provider if symptoms persist or worsen.'
    },
    high: { 
      label: 'High Risk', 
      color: 'text-orange-600', 
      bg: 'bg-orange-50', 
      border: 'border-orange-200',
      icon: AlertTriangle,
      message: 'Please consult a doctor or visit an urgent care center soon.'
    },
    critical: { 
      label: 'Critical Risk', 
      color: 'text-red-600', 
      bg: 'bg-red-50', 
      border: 'border-red-200',
      icon: HeartPulse,
      message: 'Seek immediate emergency medical care. Do not drive yourself.'
    }
  };

  const current = levels[level] || levels.low;
  const Icon = current.icon;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={cn("p-6 rounded-2xl border shadow-sm", current.bg, current.border)}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className={cn("p-2 rounded-xl bg-white/50 backdrop-blur-sm shadow-sm", current.color)}>
          <Icon size={28} strokeWidth={2.5} />
        </div>
        <h3 className={cn("font-bold text-xl", current.color)}>{current.label}</h3>
      </div>
      <p className="text-slate-700 leading-relaxed">
        {current.message}
      </p>
    </motion.div>
  );
}
