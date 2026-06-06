import { TrendingUp, TrendingDown, Info } from 'lucide-react';
import { motion } from 'motion/react';

interface KPICardProps {
  label: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  tooltip?: string;
}

export default function KPICard({ label, value, change, isPositive, tooltip }: KPICardProps) {
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="bg-white  p-6 rounded-2xl border border-slate-100  shadow-[0_10px_30px_rgba(1,45,97,0.04)] relative group"
    >
      <div className="flex items-center gap-1.5 mb-2">
        <p className="text-sm font-medium text-text-secondary dark:text-slate-400">{label}</p>
        {tooltip && (
          <div className="relative group/tooltip">
            <Info size={14} className="text-slate-300 dark:text-slate-500 cursor-help hover:text-primary transition-colors duration-300 ease-in-out" />
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-[#111111] dark:bg-[#111111] text-white text-[10px] rounded-lg opacity-0 invisible group-hover/tooltip:opacity-100 group-hover/tooltip:visible transition-all duration-300 ease-in-out z-50 shadow-[0_25px_60px_rgba(1,45,97,0.1)] pointer-events-none">
              {tooltip}
              <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#111111] dark:border-t-[#111111]" />
            </div>
          </div>
        )}
      </div>
      <div className="flex items-end justify-between">
        <h3 className="text-2xl font-bold text-dark-contrast dark:text-white">{value}</h3>
        {change && (
          <div className={`flex items-center gap-1 text-xs font-bold ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
            {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            <span>{change}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
