import React from 'react';
import { DrawnCard, Suit } from '../types';
import { Sparkles, Moon, Sun, Sword, Wine, Hexagon, Circle } from 'lucide-react';

interface TarotCardViewProps {
  card?: DrawnCard; // If undefined, it's a card back
  isRevealed: boolean;
  onClick?: () => void;
  className?: string;
}

const TarotCardView: React.FC<TarotCardViewProps> = ({ card, isRevealed, onClick, className = '' }) => {
  
  // Icon helper based on suit
  const getSuitIcon = (suit: Suit) => {
    switch (suit) {
      case Suit.Wands: return <Sparkles className="w-8 h-8 text-orange-400" />;
      case Suit.Cups: return <Wine className="w-8 h-8 text-blue-400" />;
      case Suit.Swords: return <Sword className="w-8 h-8 text-slate-300" />;
      case Suit.Pentacles: return <Hexagon className="w-8 h-8 text-emerald-400" />;
      case Suit.Major: return <Sun className="w-8 h-8 text-amber-400" />;
      default: return <Circle className="w-8 h-8" />;
    }
  };

  const suitNameMap: Record<string, string> = {
    'Wands': '权杖',
    'Cups': '圣杯',
    'Swords': '宝剑',
    'Pentacles': '星币',
    'Major Arcana': '大阿卡纳'
  };

  return (
    <div 
      className={`card-flip w-48 h-80 cursor-pointer ${isRevealed ? 'flipped' : ''} ${className}`}
      onClick={onClick}
    >
      <div className="card-inner">
        {/* Card Back */}
        <div className="card-back flex flex-col items-center justify-center p-4">
          <div className="border-4 border-double border-amber-500/50 w-full h-full flex items-center justify-center rounded-lg bg-indigo-950">
             <Moon className="w-12 h-12 text-amber-300 animate-pulse" />
          </div>
        </div>

        {/* Card Front */}
        <div className="card-front bg-slate-800 border-2 border-amber-200 rounded-xl overflow-hidden shadow-2xl flex flex-col relative">
           {card && (
             <div className={`w-full h-full flex flex-col p-4 ${card.isReversed ? 'rotate-180' : ''} transition-transform duration-700`}>
                {/* Header */}
                <div className="flex justify-between items-start">
                  <span className="font-display text-xs text-amber-500 uppercase tracking-widest">{suitNameMap[card.suit] || card.suit}</span>
                  <span className="font-display text-sm text-slate-400">{card.number || '0'}</span>
                </div>

                {/* Central Art (Symbolic) */}
                <div className="flex-grow flex flex-col items-center justify-center space-y-4">
                  <div className="p-6 rounded-full bg-slate-900/50 border border-slate-700 shadow-inner">
                    {getSuitIcon(card.suit)}
                  </div>
                  <h3 className="font-display text-xl text-center text-amber-100 font-bold leading-tight">
                    {card.name}
                  </h3>
                </div>

                {/* Footer */}
                <div className="flex justify-center mt-auto pt-4 border-t border-slate-700/50">
                   {card.isReversed && (
                     <span className="text-xs text-red-300 font-bold uppercase tracking-widest px-2 py-1 bg-red-900/20 rounded">逆位</span>
                   )}
                </div>
             </div>
           )}
           {/* Fallback pattern overlay */}
           <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
        </div>
      </div>
    </div>
  );
};

export default TarotCardView;