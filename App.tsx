
import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  Clock, 
  Terminal, 
  Cpu, 
  Settings,
  Bell,
  MessageSquareCode,
  Zap,
  Plus,
  Search,
  Globe,
  Cloud,
  Github,
  HardDrive,
  LayoutGrid,
  ShieldCheck,
  Radar,
  Camera,
  Layers
} from 'lucide-react';
import { SystemStatus, SystemLink, OperationLog, PortalLink } from './types';
import SystemCard from './components/SystemCard';
import GeminiAssistant from './components/GeminiAssistant';
import SystemMonitor from './components/SystemMonitor';
import PhotoSalesCenter from './components/PhotoSalesCenter';
import Logo from './components/Logo';

const INITIAL_SYSTEMS: SystemLink[] = [
  {
    id: 'nas',
    name: 'DS920+ Storage',
    jpName: '核心儲存主機',
    url: 'https://nas.alogstudio.com',
    description: '核心儲存節點。目前運行 DSM 7.2，負責所有影音資產與數據備份。',
    icon: 'Database',
    status: SystemStatus.ONLINE,
    metrics: [
      { label: '磁碟溫度', value: '38°C' },
      { label: '容量', value: '14.2TB' }
    ]
  },
  {
    id: 'photo',
    name: 'PIXTA Sales Node',
    jpName: '商業攝影評選',
    url: 'https://photo.alogstudio.com',
    description: '視覺資產商業化節點。由 AI 銷售總裁與攝影大師進行自動化評核與 PIXTA 上傳。',
    icon: 'Camera',
    status: SystemStatus.ONLINE,
    metrics: [
      { label: '待處理', value: '12' },
      { label: '已售出', value: '158' }
    ]
  },
  {
    id: 'cloudflare',
    name: 'Cloudflare Edge',
    jpName: '雲端邊緣網關',
    url: 'https://dash.cloudflare.com',
    description: '全球分發網絡中心。負責 WAF 防護與 www.alogstudio.com 的加速。',
    icon: 'Globe',
    status: SystemStatus.ONLINE,
    metrics: [
      { label: '防護請求', value: '14.5k' },
      { label: '緩存命中', value: '98%' }
    ]
  }
];

const PORTAL_LINKS: PortalLink[] = [
  { name: 'DSM', url: 'https://nas.alogstudio.com', icon: 'HardDrive', color: 'bg-blue-600' },
  { name: 'PIXTA', url: 'https://www.pixta.jp', icon: 'Camera', color: 'bg-yellow-500' },
  { name: 'Cloudflare', url: 'https://dash.cloudflare.com', icon: 'Globe', color: 'bg-orange-600' },
  { name: 'GitHub', url: 'https://github.com', icon: 'Github', color: 'bg-slate-700' },
  { name: 'n8n Logic', url: 'https://n8n.alogstudio.com', icon: 'Zap', color: 'bg-emerald-600' }
];

const App: React.FC = () => {
  const [systems] = useState<SystemLink[]>(INITIAL_SYSTEMS);
  const [logs, setLogs] = useState<OperationLog[]>([]);
  const [time, setTime] = useState(new Date());
  const [activeSystem, setActiveSystem] = useState<SystemLink | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [geo, setGeo] = useState<{lat: number, lng: number} | null>(null);
  const [isBriefingComplete, setIsBriefingComplete] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    navigator.geolocation.getCurrentPosition(
      (pos) => setGeo({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      (err) => console.warn('Geolocation blocked')
    );
    setTimeout(() => setIsBriefingComplete(true), 1500);

    const logTimer = setInterval(() => {
      const messages = ['PIXTA Node 正在掃描新資產', 'DS920+ 索引同步中', 'AI 參謀已完成商業趨勢分析'];
      const newLog: OperationLog = {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: new Date().toLocaleTimeString(),
        level: 'INFO',
        system: 'SYSTEM',
        message: messages[Math.floor(Math.random() * messages.length)]
      };
      setLogs(prev => [newLog, ...prev].slice(0, 10));
    }, 15000);

    return () => { clearInterval(timer); clearInterval(logTimer); };
  }, []);

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 relative overflow-hidden flex flex-col scanlines">
      <div className="fixed inset-0 pointer-events-none seigaiha-pattern opacity-10" />
      
      {/* Startup HUD */}
      {!isBriefingComplete && (
        <div className="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center">
          <Logo className="w-24 h-24 animate-pulse mb-8" />
          <div className="w-64 h-1 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-sky-500 animate-[loading_2s_ease-in-out_infinite]" style={{ width: '100%' }} />
          </div>
          <p className="mt-4 font-mono text-[10px] tracking-[0.5em] text-sky-500 uppercase">ALOG_Tactical_Portal_V3</p>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-50 glass-morphism border-b border-sky-500/20 px-8 py-4 flex justify-between items-center bg-slate-900/60 shadow-2xl">
        <div className="flex items-center gap-6">
          <Logo className="w-14 h-14" />
          <div className="hidden lg:flex flex-col">
            <h1 className="text-2xl font-black tracking-tighter text-white">ALOG <span className="text-sky-400 text-glow">STUDIO</span></h1>
            <div className="flex items-center gap-3">
              <span className="text-[8px] bg-sky-500/10 text-sky-400 px-2 py-0.5 rounded border border-sky-500/20 font-black">NODE: {activeSystem?.name || 'GLOBAL'}</span>
            </div>
          </div>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); window.open(`https://www.google.com/search?q=${searchTerm}`); }} className="flex-1 max-w-2xl mx-12 relative">
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="下達戰術指令或搜尋資產..." 
            className="w-full bg-slate-800/80 border border-sky-500/20 rounded-2xl py-3 px-12 focus:ring-2 focus:ring-sky-500 transition-all text-sm font-bold text-white shadow-inner" 
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-sky-500/40" size={18} />
        </form>

        <div className="flex items-center gap-8">
          <div className="hidden xl:flex flex-col items-end">
            <div className="text-white font-mono text-2xl font-black">{time.toLocaleTimeString('en-US', { hour12: false })}</div>
            <div className="text-[9px] text-sky-500 font-black tracking-widest uppercase flex items-center gap-2">
              <Radar size={12} className="animate-pulse" />
              {geo ? `${geo.lat.toFixed(4)} N` : 'SCANNING...'}
            </div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-sky-600 flex items-center justify-center text-white shadow-lg border border-sky-300/30">
            <LayoutGrid size={24} />
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1800px] w-full mx-auto p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 pb-32">
        <div className="lg:col-span-8 space-y-8">
          {activeSystem?.id === 'photo' ? (
            <PhotoSalesCenter onBack={() => setActiveSystem(null)} />
          ) : (
            <>
              <section>
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-sm uppercase tracking-[0.4em] text-white font-black flex items-center gap-3">
                    <ShieldCheck size={20} className="text-sky-500" />
                    戰區節點狀態
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {systems.map(sys => (
                    <div key={sys.id} onClick={() => setActiveSystem(sys)} className="cursor-pointer">
                      <SystemCard system={sys} active={activeSystem?.id === sys.id} />
                    </div>
                  ))}
                </div>
              </section>
              <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="hud-border glass-morphism p-8 rounded-[2.5rem]">
                  <h3 className="text-xs uppercase tracking-[0.2em] text-sky-400 mb-8 flex items-center gap-3 font-black"><Cpu size={18} /> 全域計算負載</h3>
                  <SystemMonitor />
                </div>
                <div className="hud-border glass-morphism p-8 rounded-[2.5rem]">
                  <h3 className="text-xs uppercase tracking-[0.2em] text-sky-400 mb-8 flex items-center gap-3 font-black"><Terminal size={18} /> 戰術日誌</h3>
                  <div className="space-y-4 font-mono text-[10px] h-[220px] overflow-y-auto custom-scrollbar">
                    {logs.map(log => (
                      <div key={log.id} className="flex gap-4 border-l-2 border-sky-500/20 pl-4 py-1">
                        <span className="text-sky-500/60 font-bold">{log.timestamp}</span>
                        <span className="text-slate-400">{log.message}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </>
          )}
        </div>

        <div className="lg:col-span-4 h-full">
          <div className="hud-border glass-morphism h-full min-h-[800px] flex flex-col rounded-[2.5rem] overflow-hidden sticky top-28 shadow-2xl">
            <div className="p-6 border-b border-sky-500/20 bg-slate-900/40 flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-sky-500 rounded-2xl shadow-lg"><MessageSquareCode size={24} className="text-white" /></div>
                <div>
                  <div className="text-base font-black tracking-tight text-white uppercase">ALOG AI 參謀</div>
                  <div className="text-[9px] text-sky-400 font-black uppercase tracking-[0.2em]">Sales & Photo Expert</div>
                </div>
              </div>
            </div>
            <GeminiAssistant currentSystem={activeSystem} userCoords={geo} />
          </div>
        </div>
      </main>

      {/* Dock */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 px-8 py-4 glass-morphism rounded-3xl border border-sky-500/30 shadow-2xl">
        {PORTAL_LINKS.map((link, i) => {
          const IconComp = { HardDrive, Globe, Zap, Github, Cloud, Camera }[link.icon] || Globe;
          return (
            <a key={i} href={link.url} target="_blank" className="group relative">
              <div className={`w-14 h-14 ${link.color} rounded-2xl flex items-center justify-center text-white shadow-2xl group-hover:-translate-y-4 transition-all duration-300 border border-white/10`}>
                <IconComp size={28} />
              </div>
            </a>
          )
        })}
      </div>
    </div>
  );
};

export default App;
