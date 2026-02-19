
import React from 'react';
import { GameLevel } from '../types';

interface LevelCardProps {
  level: GameLevel;
  isActive: boolean;
  isCompleted: boolean;
  isLocked: boolean;
  onClick: () => void;
}

const STICKER_PALETTE = [
  '#ea2c1e', // Red (King)
  '#f15b22', // Orange (Queen)
  '#fbb03b', // Amber (Bishop)
  '#f6d21d', // Yellow (Knight)
  '#4eb49f', // Mint (Rook)
  '#397881'  // Teal (Pawn)
];

export const LevelCard: React.FC<LevelCardProps> = ({ level, isActive, isCompleted, isLocked, onClick }) => {
  const themeColor = STICKER_PALETTE[(level.id - 1) % STICKER_PALETTE.length];

  return (
    <button
      disabled={isLocked}
      onClick={onClick}
      className={`min-touch relative group flex flex-col items-center p-4 sm:p-5 lg:p-6 rounded-[24px] md:rounded-[28px] transition-all duration-300 transform
        ${isActive ? 'scale-105 z-10 shadow-xl' : 'scale-100'}
        ${isLocked ? 'bg-zinc-50 opacity-30 cursor-not-allowed shadow-none' : 'bg-white shadow-md'}
        ${isCompleted ? 'bg-zinc-50/50 shadow-inner' : ''}
        border-2 ${isActive ? 'border-white ring-4' : 'border-zinc-400'}
      `}
      style={{
        fontFamily: "'Inter', sans-serif",
        ...(isActive ? ({ '--tw-ring-color': themeColor, borderColor: 'white' } as React.CSSProperties) : {})
      }}
    >
      <div className={`w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center text-xl md:text-2xl font-[900] mb-2 sm:mb-3 transition-transform relative
        ${isLocked ? 'bg-zinc-200 text-zinc-400' : 'text-white shadow-md'}
      `}
      style={!isLocked ? { backgroundColor: themeColor } : {}}
      >
        <span className="relative z-10">{isCompleted ? '✧' : level.id}</span>
        <div className="absolute inset-0 opacity-10 flex items-center justify-center pointer-events-none p-2">
           <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
              <path d="M50 5 L65 35 L95 50 L65 65 L50 95 L35 65 L5 50 L35 35 Z" />
           </svg>
        </div>
        {isActive && !isLocked && (
            <div className="absolute inset-0 rounded-xl animate-ping opacity-20" style={{ backgroundColor: themeColor }}></div>
        )}
      </div>
      
      <h3 className={`font-[900] text-center leading-tight mb-2 text-sm sm:text-base tracking-tight ${isLocked ? 'text-zinc-400' : 'text-zinc-900'}`}>
        {level.title}
      </h3>
      
      <span className={`text-[10px] font-[900] px-3 py-1 rounded-full uppercase tracking-widest border shadow-sm ${
        isLocked ? 'bg-zinc-100 text-zinc-400 border-zinc-200' : 'text-white'
      }`}
      style={!isLocked ? { backgroundColor: themeColor, borderColor: themeColor } : {}}
      >
        {level.difficulty}
      </span>

      {isActive && (
        <div 
          className="absolute -top-3 left-1/2 -translate-x-1/2 text-white text-[10px] px-4 py-1.5 rounded-full font-[900] uppercase tracking-[0.2em] border-2 border-white shadow-md whitespace-nowrap"
          style={{ backgroundColor: themeColor }}
        >
          PLAY ✧
        </div>
      )}

      {isCompleted && (
        <div 
          className="absolute -top-1 -right-1 text-white w-7 h-7 rounded-full flex items-center justify-center border-2 border-white shadow-md"
          style={{ backgroundColor: themeColor }}
        >
          <span className="text-[12px] font-[900]">✓</span>
        </div>
      )}
    </button>
  );
};
