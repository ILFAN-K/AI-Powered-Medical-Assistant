import { Suspense, lazy } from 'react';
import { SymptomForm } from '../components/symptoms/SymptomForm';
import { SymptomList } from '../components/symptoms/SymptomList';
import { ChatWindow } from '../components/chat/ChatWindow';
import { Loader } from '../components/common/Loader';
import { useSymptomStore } from '../store/symptomStore';
import { Button } from '../components/common/Button';
import { symptomService } from '../services/symptomService';
import { useNavigate } from 'react-router-dom';

const BodyModel = lazy(() => import('../components/3d/BodyModel'));

export function Diagnose() {
  const symptoms = useSymptomStore(state => state.symptoms);
  const setDiagnosisResult = useSymptomStore(state => state.setDiagnosisResult);
  const navigate = useNavigate();

  const handleComplete = async () => {
    try {
      const result = await symptomService.submitSymptoms(symptoms, "");
      setDiagnosisResult(result);
      navigate('/dashboard');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Symptom Input</h1>
        <p className="text-slate-600 mt-1">Select affected body parts and describe your symptoms using the form, chat, or voice.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <h3 className="font-semibold text-slate-800 mb-3 px-1 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs">1</span>
              Interactive Body Model
            </h3>
            <Suspense fallback={<div className="h-[500px] bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-center"><Loader size={32} /></div>}>
              <BodyModel />
            </Suspense>
          </div>
          
          <div>
            <h3 className="font-semibold text-slate-800 mb-3 px-1 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs">2</span>
              Chat Assistant
            </h3>
            <ChatWindow />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <SymptomForm />
          <SymptomList />
          
          {symptoms.length > 0 && (
            <div className="pt-4 border-t border-slate-200 flex justify-end">
              <Button size="lg" onClick={handleComplete}>
                Complete Diagnosis & View Results
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
