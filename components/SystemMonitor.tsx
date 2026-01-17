
import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const SystemMonitor: React.FC = () => {
  const data = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      name: i,
      load: 15 + Math.random() * 20,
      memory: 30 + Math.random() * 10,
    }));
  }, []);

  return (
    <div className="h-48 w-full mt-2">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f97316" stopOpacity={0.2}/>
              <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorMem" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.2}/>
              <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(14, 165, 233, 0.05)" />
          <XAxis hide dataKey="name" />
          <YAxis hide domain={[0, 100]} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#ffffff', border: '1px solid rgba(14, 165, 233, 0.1)', borderRadius: '16px', boxShadow: '0 20px 40px -10px rgb(0 0 0 / 0.1)' }}
            itemStyle={{ fontSize: '10px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '0.1em' }}
            labelStyle={{ display: 'none' }}
          />
          <Area 
            type="monotone" 
            dataKey="load" 
            stroke="#f97316" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorLoad)" 
            isAnimationActive={false}
          />
          <Area 
            type="monotone" 
            dataKey="memory" 
            stroke="#0ea5e9" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorMem)" 
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
      <div className="flex justify-between mt-8 text-[9px] font-mono tracking-[0.2em] text-slate-400 font-black uppercase">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 bg-orange-500 rounded-full shadow-lg shadow-orange-500/30" /> NODE_ENGAGEMENT (22%)
        </div>
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 bg-sky-500 rounded-full shadow-lg shadow-sky-500/30" /> NEURAL_LOAD (3.4GB)
        </div>
      </div>
    </div>
  );
};

export default SystemMonitor;
