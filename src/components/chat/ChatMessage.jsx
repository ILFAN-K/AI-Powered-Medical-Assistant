import { Bot, User, AlertTriangle } from 'lucide-react';
import { cn } from '../../utils/classNames';

export function ChatMessage({ message }) {
  const isAI = message.sender === 'ai';
  const isEmergency = message.is_emergency;

  return (
    <div className={cn("flex gap-3", isAI ? "" : "flex-row-reverse")}>
      <div className={cn(
        "w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm",
        isAI 
          ? isEmergency ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-600" 
          : "bg-slate-100 text-slate-600"
      )}>
        {isAI ? (isEmergency ? <AlertTriangle size={18} /> : <Bot size={18} />) : <User size={18} />}
      </div>
      <div className={cn(
        "px-4 py-2.5 rounded-2xl max-w-[80%]",
        isAI 
          ? isEmergency ? "bg-red-50 border border-red-200 text-red-800 shadow-sm rounded-tl-sm font-medium" : "bg-white border border-slate-100 text-slate-700 shadow-sm rounded-tl-sm"
          : "bg-blue-600 text-white shadow-sm rounded-tr-sm"
      )}>
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
      </div>
    </div>
  );
}
