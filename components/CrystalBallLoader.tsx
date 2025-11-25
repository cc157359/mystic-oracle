import React from 'react';
import { Sparkles, Star } from 'lucide-react';

const CrystalBallLoader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 relative w-full overflow-hidden">
      <style>{`
        @keyframes mist-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes mist-spin-reverse {
          0% { transform: rotate(360deg); }
          100% { transform: rotate(0deg); }
        }
      `}</style>
      
      {/* 氛围光晕背景 */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-600/20 rounded-full blur-[80px] animate-pulse"></div>

      {/* 漂浮的星星装饰 */}
      <div className="absolute top-10 right-[25%] animate-bounce" style={{ animationDuration: '3s' }}>
        <Sparkles className="w-6 h-6 text-amber-200 opacity-60" />
      </div>
      <div className="absolute bottom-10 left-[25%] animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
        <Star className="w-4 h-4 text-purple-300 opacity-50" />
      </div>
      <div className="absolute top-20 left-[25%] animate-pulse" style={{ animationDuration: '2s' }}>
        <div className="w-1 h-1 bg-white rounded-full shadow-[0_0_10px_white]"></div>
      </div>

      {/* 水晶球主体结构 */}
      <div className="relative group w-48 h-48 my-8">
        
        {/* 外发光 */}
        <div className="absolute inset-0 rounded-full bg-indigo-400/10 blur-xl group-hover:bg-indigo-400/20 transition-all duration-1000"></div>

        {/* 球体 */}
        <div className="relative w-full h-full rounded-full overflow-hidden border border-indigo-300/20 bg-gradient-to-br from-indigo-900/40 via-purple-900/20 to-indigo-950/90 shadow-[inset_0_0_60px_rgba(139,92,246,0.3)] backdrop-blur-sm z-10">
          
          {/* 内部迷雾动画 1 */}
          <div 
            className="absolute -inset-[150%] bg-[radial-gradient(circle,rgba(255,255,255,0.15)_0%,transparent_50%)] opacity-60 mix-blend-overlay"
            style={{ animation: 'mist-spin 8s linear infinite' }}
          ></div>
          
          {/* 内部迷雾动画 2 (反向) */}
          <div 
            className="absolute -inset-[150%] bg-[radial-gradient(circle,rgba(167,139,250,0.2)_0%,transparent_60%)] opacity-40 mix-blend-color-dodge"
            style={{ animation: 'mist-spin-reverse 12s linear infinite' }}
          ></div>

          {/* 高光反射 */}
          <div className="absolute top-6 left-10 w-12 h-6 bg-gradient-to-br from-white/40 to-transparent rounded-full blur-[4px] rotate-[135deg]"></div>
          <div className="absolute bottom-6 right-8 w-4 h-4 bg-purple-400/20 rounded-full blur-[2px]"></div>
        </div>

        {/* 底座 */}
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-32 h-12 bg-slate-900 border-t border-slate-700 rounded-[100%] shadow-2xl z-0 flex items-center justify-center">
            <div className="w-20 h-4 bg-indigo-900/50 rounded-[100%] blur-sm"></div>
        </div>
      </div>

      {/* 文字提示 */}
      <div className="text-center space-y-2 relative z-20">
        <h3 className="text-xl font-display text-indigo-100 tracking-[0.3em] animate-pulse shadow-indigo-500/50 drop-shadow-lg">
          凝视幻象
        </h3>
        <p className="text-indigo-300/60 text-sm font-display tracking-widest">
          宇宙意识正在汇聚...
        </p>
      </div>
    </div>
  );
};

export default CrystalBallLoader;