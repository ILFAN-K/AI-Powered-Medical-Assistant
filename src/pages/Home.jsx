import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { Activity, ArrowRight, Clock, ShieldAlert } from 'lucide-react';

export function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-3xl flex items-center justify-center mb-4 shadow-sm border border-blue-200">
        <Activity size={40} strokeWidth={2} />
      </div>
      
      <h1 className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight leading-tight">
        Smart Symptom Analysis <br className="hidden md:block"/> & Guidance
      </h1>
      
      <p className="text-lg md:text-xl text-slate-600 max-w-2xl leading-relaxed">
        Interact with our advanced AI via 3D models, voice, or chat to get immediate clinical insights and risk assessments.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-8">
        <Link to="/diagnose" className="w-full sm:w-auto">
          <Button size="lg" className="w-full shadow-lg shadow-blue-500/20">
            Start Diagnosis <ArrowRight size={20} className="ml-2" />
          </Button>
        </Link>
        <Link to="/dashboard" className="w-full sm:w-auto">
          <Button variant="secondary" size="lg" className="w-full">
            View History <Clock size={20} className="ml-2" />
          </Button>
        </Link>
      </div>

      <div className="mt-12 p-5 bg-orange-50 border border-orange-200 rounded-2xl flex items-start gap-4 max-w-md text-left shadow-sm">
        <ShieldAlert className="text-orange-500 shrink-0 mt-0.5" size={24} />
        <p className="text-sm text-orange-800 leading-relaxed">
          <strong className="block mb-1">Not for emergencies.</strong> 
          If you are experiencing a life-threatening medical emergency, call your local emergency services immediately.
        </p>
      </div>
    </div>
  );
}
