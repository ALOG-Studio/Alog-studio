
import React from 'react';
import { 
  Database, 
  Workflow, 
  Image as ImageIcon, 
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { SystemLink, SystemStatus } from '../types';

const iconMap: Record<string, any> = {
  Database,
  Workflow,
  ImageIcon
};

interface SystemCardProps {
  system: SystemLink;
  active?: boolean;
}

const SystemCard: React.FC<SystemCardProps> = ({ system, active }) => {
  const Icon = iconMap[system.icon] || Database;
  
  return (
    <div className={`group glass-morphism p-8 rounded-[2.5rem] transition-all duration-700 hover:-translate-y-2 relative overflow-hidden border shadow-sm ${
      active 
        ? 'ring-2 ring-orange-500 border-orange-500/30 bg-orange-50/30 shadow-orange-500/10' 
        : 'hover:border-sky-500/20 hover:shadow-2xl hover:shadow-sky-500/10 bg-white/50 border-white'
    }`}>
      {/* Background Decor */}
      <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-[0.12] group-hover:scale-110 transition-all duration-700 pointer-events-none transform translate-x-4 -translate-y-4">
        <Icon size={160} className={active ? 'text-orange-600' : 'text-sky-600'} />
      </div>

      <div className="flex justify-between items-start mb-8">
        <div className={`p-4 rounded-3xl border transition-all duration-700 ${
          active 
            ? 'bg-gradient-to-br from-orange-500 to-sky-500 border-transparent shadow-xl shadow-sky-500/30' 
            : 'bg-white border-sky-100 group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-sky-500 group-hover:border-transparent group-hover:shadow-2xl group-hover:shadow-sky-500/30'
        }`}>
          <Icon className={`transition-colors size-7 ${
            active ? 'text-white' : 'text-sky-500 group-hover:text-white'
          }`} />
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-[9px] font-black px-4 py-1.5 rounded-full border tracking-[0.2em] shadow-sm ${
            system.status === SystemStatus.ONLINE 
              ? 'text-emerald-600 bg-emerald-50/50 border-emerald-500/10' 
              : 'text-orange-600 bg-orange-50/50 border-orange-500/10'
          }`}>
            {system.status}
          </span>
        </div>
      </div>

      <div className="mb-8 relative z-10">
        <h3 className={`text-xl font-black transition-colors tracking-tight mb-1 ${
          active ? 'text-orange-600' : 'text-slate-800 group-hover:text-sky-600'
        }`}>{system.name}</h3>
        <p className="text-[11px] text-orange-500/60 font-black tracking-[0.3em] mb-4 uppercase">{system.jpName}</p>
        <p className="text-sm text-slate-500 leading-relaxed line-clamp-2 h-10 font-medium">{system.description}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8 relative z-10">
        {system.metrics.map((metric, i) => (
          <div key={i} className={`p-3.5 rounded-2xl border backdrop-blur-sm transition-colors ${
            active ? 'bg-white/80 border-orange-200' : 'bg-sky-500/5 border-sky-500/10 group-hover:bg-white/40'
          }`}>
            <div className="text-[8px] text-slate-400 uppercase tracking-[0.3em] mb-1.5 font-black">{metric.label}</div>
            <div className="text-[12px] font-mono text-slate-700 font-black tracking-tight">{metric.value}</div>
          </div>
        ))}
      </div>

      <a 
        href={system.url} 
        target="_blank" 
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className={`flex items-center justify-between w-full py-4 px-6 transition-all duration-500 rounded-2xl text-[11px] font-black text-white shadow-xl active:scale-[0.96] ${
          active ? 'bg-orange-600 shadow-orange-600/20' : 'bg-slate-900 group-hover:bg-sky-600 shadow-slate-900/10 group-hover:shadow-sky-600/20'
        }`}
      >
        <span className="tracking-[0.3em] uppercase">Initialize Node</span>
        <div className="flex items-center">
          <ExternalLink size={16} className="opacity-40 mr-2" />
          <ChevronRight size={18} className="transform translate-x-0 group-hover:translate-x-1.5 transition-transform" />
        </div>
      </a>
    </div>
  );
};

export default SystemCard;
