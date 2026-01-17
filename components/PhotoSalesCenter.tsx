
import React, { useState, useEffect, useRef } from 'react';
import { 
  Camera, 
  Upload, 
  CheckCircle2, 
  AlertCircle, 
  Trash2, 
  ArrowLeft,
  ChevronRight,
  TrendingUp,
  History,
  Tag,
  Share2,
  FileImage,
  Loader2,
  Star,
  CloudCheck,
  Database,
  ShieldCheck,
  FileEdit,
  Sparkles,
  Download
} from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";
import { PhotoAsset } from '../types';

interface PhotoSalesCenterProps {
  onBack: () => void;
}

const PhotoSalesCenter: React.FC<PhotoSalesCenterProps> = ({ onBack }) => {
  const [assets, setAssets] = useState<PhotoAsset[]>([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('alog_photo_assets');
    if (saved) setAssets(JSON.parse(saved));
  }, []);

  const saveAssets = (newAssets: PhotoAsset[]) => {
    setAssets(newAssets);
    localStorage.setItem('alog_photo_assets', JSON.stringify(newAssets));
  };

  const exportData = () => {
    if (assets.length === 0) return;
    const blob = new Blob([JSON.stringify(assets, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `alog_pixta_report_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  };

  const clearHistory = () => {
    if (window.confirm("確定要清除所有戰術紀錄嗎？此動作無法撤回。")) {
      saveAssets([]);
    }
  };

  const compressImage = (file: File): Promise<{ base64: string; preview: string }> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 1200;
          const scale = Math.min(MAX_WIDTH / img.width, 1);
          canvas.width = img.width * scale;
          canvas.height = img.height * scale;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve({
            base64: canvas.toDataURL('image/jpeg', 0.8).split(',')[1],
            preview: canvas.toDataURL('image/jpeg', 0.9)
          });
        };
        img.src = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    });
  };

  const handleFileUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setAnalyzing(true);

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    for (const file of Array.from(files)) {
      const isDuplicate = assets.some(a => a.fileName === file.name && a.fileSize === file.size);
      if (isDuplicate) continue;

      const { base64, preview } = await compressImage(file);

      try {
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: [{
            role: "user",
            parts: [
              { text: `你是 ALOG Studio 的視覺資產銷售總裁與國際攝影評審。
              請針對此影像產出符合 PIXTA 銷售標準的元數據。
              
              要求：
              1. 標題：吸睛、商用、15字內。
              2. 關鍵字：15個精準商用標籤。
              3. 評論：100字內，針對商用價值與藝術構圖點評。
              4. 分數：1-10 分。` 
              },
              { inlineData: { data: base64, mimeType: 'image/jpeg' } }
            ]
          }],
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
                comment: { type: Type.STRING },
                score: { type: Type.NUMBER }
              },
              required: ["title", "keywords", "comment", "score"]
            }
          }
        });

        const result = JSON.parse(response.text);
        const newAsset: PhotoAsset = {
          id: Math.random().toString(36).substr(2, 9),
          fileName: file.name,
          fileSize: file.size,
          previewUrl: preview,
          title: result.title,
          keywords: result.keywords,
          comment: result.comment,
          score: result.score,
          status: result.score > 5 ? 'READY' : 'PENDING',
          timestamp: Date.now()
        };

        setAssets(prev => {
          const updated = [newAsset, ...prev];
          localStorage.setItem('alog_photo_assets', JSON.stringify(updated));
          return updated;
        });
      } catch (e) {
        console.error("Neural Analysis Failed", e);
      }
    }
    setAnalyzing(false);
  };

  const handleUploadToPixta = (id: string) => {
    const updated = assets.map(a => 
      a.id === id ? { ...a, status: 'UPLOADED' as const } : a
    );
    saveAssets(updated);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-32">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-3 bg-slate-800/50 hover:bg-sky-500/20 rounded-2xl text-sky-400 border border-sky-500/20 transition-all group shadow-lg">
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          </button>
          <div>
            <h2 className="text-2xl font-black text-white flex items-center gap-3">
              <Camera className="text-orange-500 animate-pulse" size={28} /> PIXTA <span className="text-sky-400">SALES NODE</span>
            </h2>
            <p className="text-[10px] font-black tracking-[0.3em] text-slate-500 uppercase">拾光機戰術評估單元</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={exportData}
            disabled={assets.length === 0}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-[10px] font-black uppercase tracking-widest border border-white/5 transition-all disabled:opacity-30"
          >
            <Download size={14} /> Export Report
          </button>
          <button 
            onClick={clearHistory}
            disabled={assets.length === 0}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-red-500/20 text-slate-400 hover:text-red-400 rounded-xl text-[10px] font-black uppercase tracking-widest border border-white/5 transition-all disabled:opacity-30"
          >
            <Trash2 size={14} /> Clear History
          </button>
        </div>
      </div>

      {/* Drop Zone */}
      <div 
        onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => { e.preventDefault(); setDragActive(false); handleFileUpload(e.dataTransfer.files); }}
        onClick={() => !analyzing && fileInputRef.current?.click()}
        className={`hud-border glass-morphism p-16 rounded-[3rem] border-dashed border-2 flex flex-col items-center justify-center cursor-pointer transition-all duration-700 group relative overflow-hidden ${
          dragActive ? 'border-sky-400 bg-sky-500/10 scale-[0.98]' : 'border-sky-500/10 hover:border-sky-500/30'
        } ${analyzing ? 'cursor-wait opacity-80' : ''}`}
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
        <input type="file" ref={fileInputRef} className="hidden" multiple accept="image/*" onChange={(e) => handleFileUpload(e.target.files)} />
        
        {analyzing ? (
          <div className="relative z-10 text-center">
            <div className="relative mb-8">
              <Loader2 size={72} className="text-sky-500 animate-spin mx-auto opacity-80" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles size={28} className="text-sky-300 animate-pulse" />
              </div>
            </div>
            <p className="text-xl font-black text-white tracking-[0.2em] uppercase">總裁審核中...</p>
            <p className="text-[10px] text-sky-400/60 mt-2 font-mono uppercase tracking-[0.3em]">AI analyzing commercial value...</p>
          </div>
        ) : (
          <div className="relative z-10 text-center">
            <div className="w-24 h-24 bg-sky-500/5 rounded-[2.5rem] flex items-center justify-center text-sky-500 mb-8 mx-auto group-hover:scale-110 group-hover:bg-sky-500/20 transition-all shadow-inner border border-sky-500/10">
              <Upload size={40} />
            </div>
            <p className="text-2xl font-black text-white mb-2 tracking-tight">部署視覺資產</p>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-[0.2em]">
              拖放或點擊進行戰術審核
            </p>
          </div>
        )}
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: '資產總計', value: assets.length, icon: FileImage, color: 'text-sky-500' },
          { label: '平均戰力', value: assets.length ? (assets.reduce((a, b) => a + b.score, 0) / assets.length).toFixed(1) : '0.0', icon: TrendingUp, color: 'text-orange-500' },
          { label: '戰術就緒', value: assets.filter(a => a.score > 5).length, icon: ShieldCheck, color: 'text-emerald-500' },
          { label: '已部署雲端', value: assets.filter(a => a.status === 'UPLOADED').length, icon: Share2, color: 'text-sky-300' }
        ].map((stat, i) => (
          <div key={i} className="hud-border glass-morphism p-6 rounded-3xl border border-white/5 flex flex-col gap-2">
            <div className={`w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center ${stat.color} mb-2`}>
              <stat.icon size={20} />
            </div>
            <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest">{stat.label}</div>
            <div className="text-2xl font-black text-white">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* List */}
      <div className="space-y-6">
        <div className="flex items-center gap-3 border-b border-sky-500/10 pb-4">
          <History className="text-sky-500" size={18} />
          <h3 className="text-xs font-black uppercase tracking-[0.4em] text-white">決策歷史 (LOCAL_DB)</h3>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {assets.map((asset) => (
            <div key={asset.id} className="hud-border glass-morphism p-6 rounded-[2.5rem] flex flex-col md:flex-row gap-8 hover:border-sky-500/30 transition-all duration-500 group relative shadow-xl">
              <div className="w-full md:w-72 h-56 shrink-0 relative overflow-hidden rounded-[1.5rem] border border-white/5 shadow-2xl">
                <img src={asset.previewUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt={asset.title} />
                
                <div className="absolute top-4 left-4 bg-slate-950/80 px-3 py-1.5 rounded-xl border border-white/20 flex items-center gap-2 backdrop-blur-md">
                  <Star size={12} className={asset.score >= 7 ? "text-yellow-400 fill-yellow-400" : "text-slate-400"} />
                  <span className="text-[11px] font-black text-white">{asset.score} / 10</span>
                </div>

                {asset.status === 'UPLOADED' && (
                  <div className="absolute top-4 right-4 bg-emerald-500 p-2 rounded-lg shadow-2xl border border-white/20">
                    <CloudCheck size={20} className="text-white" />
                  </div>
                )}

                {asset.score > 5 && (
                  <div className="absolute bottom-4 left-4 right-4 bg-sky-600/90 backdrop-blur-md px-4 py-2 rounded-xl border border-sky-300/30 flex items-center justify-between shadow-lg">
                    <div className="flex items-center gap-2">
                      <FileEdit size={12} className="text-white" />
                      <span className="text-[8px] font-black text-white uppercase tracking-[0.2em]">Metadata Loaded</span>
                    </div>
                    <CheckCircle2 size={14} className="text-white" />
                  </div>
                )}
              </div>

              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-xl font-black text-white tracking-tight group-hover:text-sky-400 transition-colors">{asset.title}</h4>
                      <p className="text-[9px] font-mono text-slate-500 uppercase mt-1 flex items-center gap-2">
                        <Database size={10} /> {asset.fileName} <span className="opacity-20">|</span> {Math.round(asset.fileSize / 1024)} KB
                      </p>
                    </div>
                    <button 
                      onClick={() => saveAssets(assets.filter(a => a.id !== asset.id))}
                      className="p-3 bg-slate-800/40 hover:bg-red-500/20 text-slate-600 hover:text-red-500 rounded-xl transition-all border border-transparent hover:border-red-500/10"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="bg-slate-900/60 p-5 rounded-2xl border border-white/5 mb-6 relative shadow-inner">
                    <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-1 h-8 bg-orange-500 rounded-full shadow-[0_0_10px_rgba(249,115,22,0.5)]" />
                    <p className="text-xs text-slate-400 leading-relaxed font-bold italic">
                      "{asset.comment}"
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {asset.keywords.map((kw, i) => (
                      <span key={i} className="text-[9px] bg-sky-500/5 text-sky-400/70 px-3 py-1.5 rounded-lg border border-sky-500/10 font-black flex items-center gap-2 group-hover:border-sky-500/30 transition-all">
                        <Tag size={10} className="opacity-30" /> {kw}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-sky-500/10 flex items-center justify-between mt-6">
                  <div className="text-[8px] font-black text-slate-600 uppercase tracking-widest">
                    SYNC_TIME: {new Date(asset.timestamp).toLocaleString()}
                  </div>
                  {asset.status !== 'UPLOADED' && (
                    <button 
                      onClick={() => handleUploadToPixta(asset.id)}
                      disabled={asset.status === 'PENDING'}
                      className={`flex items-center gap-3 px-8 py-3.5 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] transition-all shadow-2xl ${
                        asset.status === 'READY' 
                          ? 'bg-gradient-to-r from-orange-600 to-orange-500 text-white hover:shadow-orange-500/30 hover:-translate-y-1 active:scale-95' 
                          : 'bg-slate-800 text-slate-600 cursor-not-allowed border border-white/5'
                      }`}
                    >
                      {asset.status === 'READY' ? (
                        <>Deploy to PIXTA <ChevronRight size={14} /></>
                      ) : (
                        <>Analysis Insufficient <AlertCircle size={14} /></>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PhotoSalesCenter;
