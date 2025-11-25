import React, { useState, useEffect, useRef } from 'react';
import { AppStage, DrawnCard, Spread, TarotCard } from './types';
import { DECK, SPREADS } from './constants';
import { getTarotReading } from './services/geminiService';
import StarField from './components/StarField';
import TarotCardView from './components/TarotCardView';
import CrystalBallLoader from './components/CrystalBallLoader';
import { Sparkles, RefreshCw, ChevronRight, BookOpen, Hand } from 'lucide-react';

// Fisher-Yates shuffle
const shuffleDeck = (deck: TarotCard[]): DrawnCard[] => {
  const newDeck = [...deck];
  for (let i = newDeck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newDeck[i], newDeck[j]] = [newDeck[j], newDeck[i]];
  }
  
  // Assign reversals randomly (approx 30% chance)
  return newDeck.map(card => ({
    ...card,
    isReversed: Math.random() < 0.3
  }));
};

const App: React.FC = () => {
  const [stage, setStage] = useState<AppStage>(AppStage.Home);
  const [question, setQuestion] = useState('');
  const [selectedSpread, setSelectedSpread] = useState<Spread>(SPREADS[0]);
  const [deck, setDeck] = useState<DrawnCard[]>([]);
  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([]);
  const [revealedCount, setRevealedCount] = useState(0);
  const [reading, setReading] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial shuffle prep
    setDeck(shuffleDeck(DECK));
  }, []);

  const handleStart = () => {
    setStage(AppStage.Question);
  };

  const handleShuffle = () => {
    if (!question.trim()) {
      alert("请先集中精神，输入你想询问的问题。");
      return;
    }
    setStage(AppStage.Shuffling);
    setDrawnCards([]); // Clear previous draws
    setRevealedCount(0);
    setReading('');
    
    // Reshuffle logic
    const newShuffledDeck = shuffleDeck(DECK);
    setDeck(newShuffledDeck);
    
    // Simulate shuffle animation time
    setTimeout(() => {
      setStage(AppStage.Selection);
    }, 2500);
  };

  const handleManualSelect = (cardIndex: number) => {
    const requiredCount = selectedSpread.positions.length;
    
    // Prevent selecting more than needed
    if (drawnCards.length >= requiredCount) return;

    const selectedCard = deck[cardIndex];
    
    // Remove from deck (visually) and add to drawn cards
    const newDeck = [...deck];
    newDeck.splice(cardIndex, 1);
    setDeck(newDeck);
    
    const newDrawnCards = [...drawnCards, selectedCard];
    setDrawnCards(newDrawnCards);

    // If we have enough cards, proceed to reveal
    if (newDrawnCards.length === requiredCount) {
      setTimeout(() => {
        setStage(AppStage.Reveal);
      }, 800);
    }
  };

  const handleCardClick = (index: number) => {
    if (stage !== AppStage.Reveal) return;
    
    // Logic to reveal cards in order
    if (index === revealedCount) {
      setRevealedCount(prev => prev + 1);
    }
  };

  useEffect(() => {
    if (stage === AppStage.Reveal && revealedCount === drawnCards.length && drawnCards.length > 0) {
      // All revealed, fetch reading automatically after short delay
      setTimeout(() => {
        fetchReading();
      }, 1000);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [revealedCount, stage]);

  const fetchReading = async () => {
    setStage(AppStage.Reading);
    setLoading(true);
    try {
      const result = await getTarotReading(question, selectedSpread, drawnCards);
      setReading(result);
    } catch (error: any) {
      setReading(error.message || "星界迷雾笼罩，无法看清前路。");
    } finally {
      setLoading(false);
    }
  };

  const resetApp = () => {
    setStage(AppStage.Home);
    setQuestion('');
    setDrawnCards([]);
    setReading('');
    setRevealedCount(0);
    setDeck(shuffleDeck(DECK));
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex flex-col items-center">
      <StarField />
      
      {/* Header */}
      <header className="z-10 w-full p-6 flex justify-between items-center bg-gradient-to-b from-slate-950 to-transparent">
        <h1 className="text-3xl md:text-4xl text-amber-400 font-bold tracking-wider drop-shadow-lg flex items-center gap-2">
          <MoonIcon className="w-8 h-8" /> 神秘塔罗
        </h1>
        {stage !== AppStage.Home && (
          <button 
            onClick={resetApp}
            className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-sm uppercase tracking-widest"
          >
            <RefreshCw className="w-4 h-4" /> 重新开始
          </button>
        )}
      </header>

      {/* Main Content Area */}
      <main className="z-10 w-full max-w-6xl flex-grow flex flex-col items-center justify-center p-4 md:p-8">
        
        {/* Stage: HOME */}
        {stage === AppStage.Home && (
          <div className="text-center space-y-8 animate-fade-in">
            <div className="w-48 h-48 mx-auto bg-slate-900 rounded-full border-4 border-amber-500/30 flex items-center justify-center shadow-[0_0_50px_rgba(251,191,36,0.2)]">
               <Sparkles className="w-24 h-24 text-amber-200 animate-pulse" />
            </div>
            <h2 className="text-2xl md:text-5xl font-display text-white">揭示命运的启示</h2>
            <p className="text-slate-300 max-w-lg mx-auto text-lg leading-relaxed">
              向古老的塔罗牌寻求指引。连接宇宙潜意识，洞察你的过去、现在与未来。
            </p>
            <button 
              onClick={handleStart}
              className="group relative px-8 py-4 bg-transparent border border-amber-500 text-amber-400 font-bold text-xl uppercase tracking-widest hover:bg-amber-500 hover:text-slate-900 transition-all duration-500 overflow-hidden rounded-sm"
            >
              <span className="relative z-10">进入圣殿</span>
              <div className="absolute inset-0 bg-amber-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 ease-out"></div>
            </button>
          </div>
        )}

        {/* Stage: QUESTION */}
        {stage === AppStage.Question && (
          <div className="w-full max-w-2xl bg-slate-900/80 backdrop-blur-md p-8 rounded-2xl border border-slate-700 shadow-2xl space-y-6 animate-fade-in-up">
            <div>
              <label className="block text-amber-400 text-sm font-bold uppercase tracking-widest mb-2">你想询问什么？</label>
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="例如：我这个月的运势如何？我的职业发展前景怎样？"
                className="w-full bg-slate-950 border border-slate-600 rounded-lg p-4 text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all h-32 resize-none"
              />
            </div>

            <div>
              <label className="block text-amber-400 text-sm font-bold uppercase tracking-widest mb-4">选择牌阵</label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {SPREADS.map(spread => (
                  <button
                    key={spread.id}
                    onClick={() => setSelectedSpread(spread)}
                    className={`p-4 rounded-lg border text-left transition-all duration-300 ${
                      selectedSpread.id === spread.id 
                      ? 'bg-amber-900/40 border-amber-500 ring-1 ring-amber-500' 
                      : 'bg-slate-800 border-slate-700 hover:border-slate-500'
                    }`}
                  >
                    <h3 className={`font-bold ${selectedSpread.id === spread.id ? 'text-amber-300' : 'text-slate-200'}`}>
                      {spread.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-2">{spread.description}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button 
                onClick={handleShuffle}
                className="flex items-center gap-2 px-6 py-3 bg-amber-600 text-white rounded hover:bg-amber-500 transition-colors font-semibold shadow-lg shadow-amber-900/20"
              >
                洗牌 <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* Stage: SHUFFLING */}
        {stage === AppStage.Shuffling && (
          <div className="flex flex-col items-center justify-center space-y-8 animate-fade-in">
             <div className="relative w-48 h-64">
                {[1,2,3,4,5].map((i) => (
                  <div 
                    key={i} 
                    className="absolute inset-0 bg-indigo-950 border-2 border-amber-500/50 rounded-lg shadow-xl"
                    style={{
                      transform: `rotate(${Math.random() * 10 - 5}deg) translate(${Math.random() * 4 - 2}px, ${Math.random() * 4 - 2}px)`,
                      animation: `shuffle 0.5s infinite alternate ${i * 0.1}s`
                    }}
                  ></div>
                ))}
             </div>
             <p className="text-amber-200 text-xl font-display animate-pulse">正在向群星祈愿...</p>
             <style>{`
               @keyframes shuffle {
                 0% { transform: translateX(0) rotate(0); }
                 100% { transform: translateX(20px) rotate(5deg); }
               }
             `}</style>
          </div>
        )}

        {/* Stage: SELECTION (Manual Draw) */}
        {stage === AppStage.Selection && (
           <div className="w-full flex flex-col items-center animate-fade-in space-y-6">
             <div className="text-center space-y-2">
               <h3 className="text-2xl text-amber-100 font-display">聆听内心的声音</h3>
               <p className="text-amber-400/80 font-display text-lg tracking-widest flex items-center justify-center gap-2">
                 <Hand className="w-5 h-5" />
                 请抽取 {selectedSpread.positions.length} 张牌 
                 <span className="px-2 py-0.5 bg-slate-800 rounded border border-slate-600 text-white">
                   {drawnCards.length} / {selectedSpread.positions.length}
                 </span>
               </p>
             </div>

             {/* Scrollable Card Ribbon/Fan */}
             <div className="w-full max-w-[95vw] overflow-x-auto pb-8 pt-4 custom-scrollbar">
               <div className="flex items-center px-8 min-w-max h-80 pt-6">
                  {deck.map((_, index) => (
                    <div 
                      key={index}
                      onClick={() => handleManualSelect(index)}
                      className="relative w-24 h-40 md:w-32 md:h-52 -ml-12 first:ml-0 transition-all duration-300 hover:-translate-y-6 hover:z-10 cursor-pointer group"
                      style={{ zIndex: index }}
                    >
                      <div className="absolute inset-0 bg-indigo-950 border border-amber-700 rounded-lg shadow-lg group-hover:shadow-[0_0_15px_rgba(251,191,36,0.5)] group-hover:border-amber-400 flex items-center justify-center">
                         <div className="w-full h-full opacity-30 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                         <div className="w-8 h-8 rounded-full border border-amber-800/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                           <MoonIcon className="w-4 h-4 text-amber-900/50 group-hover:text-amber-500" />
                         </div>
                      </div>
                    </div>
                  ))}
               </div>
             </div>
             
             {/* Selected Cards Preview */}
             {drawnCards.length > 0 && (
               <div className="flex gap-4 mt-4">
                  {drawnCards.map((_, i) => (
                    <div key={i} className="w-12 h-20 bg-amber-900/20 border border-amber-500/50 rounded flex items-center justify-center animate-fade-in">
                       <span className="text-amber-500 text-xs">{i + 1}</span>
                    </div>
                  ))}
                  {Array.from({ length: selectedSpread.positions.length - drawnCards.length }).map((_, i) => (
                    <div key={i + drawnCards.length} className="w-12 h-20 border border-slate-700 border-dashed rounded opacity-30"></div>
                  ))}
               </div>
             )}
           </div>
        )}

        {/* Stage: REVEAL & READING (Top Section: Cards) */}
        {(stage === AppStage.Reveal || stage === AppStage.Reading) && (
          <div className="w-full flex flex-col items-center space-y-10">
             <div className="flex flex-wrap justify-center gap-6 perspective-1000">
                {drawnCards.map((card, idx) => (
                  <div key={card.id} className="flex flex-col items-center space-y-3">
                    <p className="text-xs text-amber-500 font-bold tracking-widest uppercase">
                       {selectedSpread.positions[idx]?.name || `位置 ${idx + 1}`}
                    </p>
                    <TarotCardView 
                      card={card}
                      isRevealed={idx < revealedCount}
                      onClick={() => handleCardClick(idx)}
                      className={`transition-all duration-700 transform ${idx === revealedCount ? 'scale-105 ring-4 ring-amber-500/30 rounded-xl' : ''}`}
                    />
                  </div>
                ))}
             </div>

             {stage === AppStage.Reveal && revealedCount < drawnCards.length && (
               <p className="text-slate-400 animate-pulse mt-8">点击发光的牌面以翻开...</p>
             )}
          </div>
        )}

        {/* Stage: READING (Bottom Section: Text) */}
        {stage === AppStage.Reading && (
           <div ref={scrollRef} className="w-full max-w-4xl mt-12 mb-20 bg-slate-900/90 backdrop-blur-xl p-8 md:p-12 rounded-lg border-t-4 border-amber-500 shadow-2xl animate-fade-in-up">
              {loading ? (
                <CrystalBallLoader />
              ) : (
                <div className="prose prose-invert prose-amber max-w-none">
                   <div className="flex items-center gap-3 mb-6 border-b border-slate-700 pb-4">
                     <BookOpen className="text-amber-500" />
                     <h3 className="text-2xl font-display text-amber-100 m-0">先知启示</h3>
                   </div>
                   <div className="whitespace-pre-wrap leading-relaxed text-slate-200 text-lg">
                      {/* Simple Markdown Rendering logic without heavy libs */}
                      {reading.split('\n').map((line, i) => {
                         // Basic Bold parsing for Markdown stars **text**
                         const parts = line.split(/(\*\*.*?\*\*)/g);
                         return (
                           <p key={i} className="mb-4">
                             {parts.map((part, j) => {
                               if (part.startsWith('**') && part.endsWith('**')) {
                                 return <strong key={j} className="text-amber-400 font-bold">{part.slice(2, -2)}</strong>;
                               }
                               return part;
                             })}
                           </p>
                         )
                      })}
                   </div>
                   <div className="mt-8 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm italic">
                      谨记，塔罗牌指引的是路径，而非囚笼。你拥有塑造自己命运的力量。
                   </div>
                </div>
              )}
           </div>
        )}

      </main>
    </div>
  );
};

const MoonIcon = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
);

export default App;