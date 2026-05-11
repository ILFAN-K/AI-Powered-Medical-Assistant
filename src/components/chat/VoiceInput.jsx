import { Mic, Square } from 'lucide-react';
import { useVoiceRecognition } from '../../hooks/useVoiceRecognition';
import { cn } from '../../utils/classNames';
import { useEffect } from 'react';

export function VoiceInput({ onTranscript }) {
  const { isListening, transcript, startListening, stopListening, resetTranscript } = useVoiceRecognition();

  useEffect(() => {
    if (transcript && !isListening) {
      onTranscript(transcript);
      resetTranscript();
    }
  }, [transcript, isListening, onTranscript, resetTranscript]);

  return (
    <button
      type="button"
      onClick={isListening ? stopListening : startListening}
      className={cn(
        "p-3 rounded-xl transition-all duration-300 flex items-center justify-center shrink-0 shadow-sm",
        isListening 
          ? "bg-red-500 hover:bg-red-600 text-white animate-pulse" 
          : "bg-brand-blue text-blue-600 hover:bg-blue-200"
      )}
      title="Voice Input"
    >
      {isListening ? <Square size={20} /> : <Mic size={20} />}
    </button>
  );
}
