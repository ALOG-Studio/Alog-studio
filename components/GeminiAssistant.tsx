
import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Loader2, Sparkles, Image as ImageIcon, X, Zap, Globe, ShieldAlert, ChevronRight } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { SystemLink } from '../types';

interface GeminiAssistantProps {
  currentSystem: SystemLink | null;
  userCoords: { lat: number; lng: number } | null;
}

const GeminiAssistant: React.FC<GeminiAssistantProps> = ({ currentSystem, userCoords }) => {
  const [messages, setMessages] = useState<{ role: 'ai' | 'user'; text: string; image?: string; sources?: any[] }[]>([
    { role: 'ai', text: '戰勤系統啟動成功。拾光機 AI 參謀已上線，正在鏈結 Google 全域數據節點...' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, loading]);

  useEffect(() => {
    if (currentSystem?.id === 'photo') {
      setMessages(prev => [...prev, { 
        role: 'ai', 
        text: '檢測到指揮官進入 PIXTA 視覺資產中心。我是您的業務銷售總裁兼任攝影大師，請上傳照片，我將進行商用價值評析與標籤自動化。' 
      }]);
    }
  }, [currentSystem]);

  const handleSend = async () => {
    if ((!input.trim() && !selectedImage) || loading) return;

    const userMessage = input;
    const userImage = selectedImage;
    setInput('');
    setSelectedImage(null);
    setMessages(prev => [...prev, { role: 'user', text: userMessage, image: userImage || undefined }]);
    setLoading(true);

    try {
      // Initializing GoogleGenAI with the API key from environment variables.
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [{ 
          role: "user", 
          parts: [
            { text: `
              身份：ALOG Studio 戰勤參謀。
              當前專注模式：${currentSystem?.id === 'photo' ? 'PIXTA 視覺資產評選 (攝影大師 + 銷售總裁)' : '全域門戶控制'}。
              環境指令：${userMessage}` 
            },
            ...(userImage ? [{ inlineData: { data: userImage.split(',')[1], mimeType: 'image/jpeg' } }] : [])
          ] 
        }],
        config: { tools: [{ googleSearch: {} }], temperature: 0.7 }
      });

      const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => chunk.web).filter(Boolean);
      setMessages(prev => [...prev, { role: 'ai', text: response.text || '傳輸協議錯誤。', sources }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', text: '通訊中斷，請確認作戰金鑰（API Key）配置。' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-950/20">
      <div className="flex-1 p-6 overflow-y-auto space-y-6 custom-scrollbar">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-4 ${m.role === 'ai' ? '' : 'flex-row-reverse'}`}>
            <div className={`shrink-0 w-11 h-11 rounded-2xl flex items-center justify-center shadow-2xl transition-all ${
              m.role === 'ai' ? 'bg-slate-900 border border-sky-500/40 text-sky-400' : 'bg-sky-600 border border-sky-300/30 text-white'
            }`}>
              {m.role === 'ai' ? <Sparkles size={22} className="animate-pulse" /> : <User size={22} />}
            </div>
            <div className={`max-w-[85%] p-5 rounded-[1.5rem] relative ${
              m.role === 'ai' ? 'bg-slate-900/80 border border-sky-500/10 text-slate-200' : 'bg-sky-700 text-white'
            }`}>
              {m.image && <img src={m.image} className="mb-4 rounded-xl border border-white/10 shadow-2xl" />}
              <p className="text-[13px] font-bold leading-relaxed whitespace-pre-wrap">{m.text}</p>
              {m.sources && m.sources.length > 0 && (
                <div className="mt-5 pt-4 border-t border-sky-500/10 space-y-2">
                  <div className="text-[9px] font-black text-sky-500 uppercase tracking-[0.3em] flex items-center gap-2"><Globe size={12} /> 數據溯源</div>
                  {m.sources.map((s: any, idx: number) => (
                    <a key={idx} href={s.uri} target="_blank" className="flex items-center justify-between p-2 bg-slate-950/40 rounded-lg hover:bg-sky-500/10 transition-all border border-sky-500/5 group">
                      <span className="text-[10px] text-sky-400 font-bold truncate pr-4"> {s.title || s.uri}</span>
                      <ChevronRight size={12} className="text-sky-500 group-hover:translate-x-1 transition-transform" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-4">
            <div className="w-11 h-11 rounded-2xl bg-slate-900 border border-sky-500/20 flex items-center justify-center text-sky-500"><Loader2 size={22} className="animate-spin" /></div>
            <div className="p-5 rounded-2xl bg-slate-900/40 border border-sky-500/10 flex flex-col gap-2">
              <span className="text-[9px] font-black text-sky-500 tracking-[0.4em] uppercase">Neural Analyzing...</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 bg-slate-900/40 border-t border-sky-500/20">
        <div className="relative group">
          <textarea 
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
            placeholder="下達戰術指令..."
            className="w-full bg-slate-800/60 border border-sky-500/20 rounded-2xl py-4 pl-14 pr-14 focus:ring-2 focus:ring-sky-500 transition-all text-sm font-bold text-white shadow-2xl resize-none"
          />
          <button onClick={() => fileInputRef.current?.click()} className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 text-sky-500/40 hover:text-sky-400 transition-all">
            <ImageIcon size={22} />
          </button>
          <input type="file" ref={fileInputRef} className="hidden" />
          <button onClick={handleSend} disabled={loading} className="absolute right-3 top-1/2 -translate-y-1/2 p-3 bg-sky-600 text-white rounded-xl hover:bg-sky-500 transition-all shadow-xl">
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default GeminiAssistant;
