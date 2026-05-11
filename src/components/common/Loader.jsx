import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/classNames';

export function Loader({ size = 24, className }) {
  return (
    <div className={cn("flex items-center justify-center p-4", className)}>
      <Loader2 size={size} className="animate-spin text-blue-500" />
    </div>
  );
}
