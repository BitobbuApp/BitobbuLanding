import { ReactNode } from 'react';
import { Info } from 'lucide-react';

interface TooltipProps {
  text: string;
  icon?: boolean;
  children?: ReactNode;
}

export default function Tooltip({ text, icon = true, children }: TooltipProps) {
  return (
    <span className="group relative inline-flex items-center">
      {children}
      {icon && <Info size={14} className="text-slate-400 hover:text-primary cursor-help inline ml-2" />}
      <span className="opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity absolute z-50 w-48 p-2 mt-1 left-1/2 -translate-x-1/2 bottom-full mb-2 text-xs text-white bg-[#111111] dark:bg-[#111111] rounded-lg shadow-[0_20px_50px_rgba(1,45,97,0.08)] text-center pointer-events-none">
        {text}
        <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#111111] dark:border-t-[#111111]"></span>
      </span>
    </span>
  );
}
