
import React, { useState, useEffect } from 'react';
import { ALL_LEVELS } from './constants';
import { LevelCard } from './components/LevelCard';
import { GameView } from './components/GameView';
import { GameLevel } from './types';

const App: React.FC = () => {
  const [completedLevels, setCompletedLevels] = useState<number[]>(() => {
    const saved = localStorage.getItem('ibrahim_chess_completed');
    return saved ? JSON.parse(saved) : [];
  });
  const [activeLevel, setActiveLevel] = useState<GameLevel | null>(null);
  
  // Custom Player Names
  const [player1Name, setPlayer1Name] = useState(() => localStorage.getItem('chess_p1_name') || 'Player 1');
  const [player2Name, setPlayer2Name] = useState(() => localStorage.getItem('chess_p2_name') || 'Player 2');

  useEffect(() => {
    localStorage.setItem('ibrahim_chess_completed', JSON.stringify(completedLevels));
  }, [completedLevels]);

  useEffect(() => {
    localStorage.setItem('chess_p1_name', player1Name);
    localStorage.setItem('chess_p2_name', player2Name);
  }, [player1Name, player2Name]);

  const handleLevelSelect = (level: GameLevel) => {
    setActiveLevel(level);
  };

  const handleComplete = () => {
    if (activeLevel) {
      if (!completedLevels.includes(activeLevel.id)) {
        setCompletedLevels(prev => [...prev, activeLevel.id]);
      }
      setActiveLevel(null);
    }
  };

  const resetProgress = () => {
    if (confirm("Do you want to reset your trophies and start your journey again?")) {
      setCompletedLevels([]);
    }
  };

  const nextLevelToPlay = ALL_LEVELS.find(l => !completedLevels.includes(l.id)) || ALL_LEVELS[0];
  const progressPercent = (completedLevels.length / ALL_LEVELS.length) * 100;

  return (
    <div className="min-h-screen bg-transparent flex flex-col items-center" style={{ fontFamily: "'Inter', sans-serif" }}>
      {!activeLevel && (
        <header className="pt-4 sm:pt-6 pb-4 px-4 sm:px-6 text-center w-full max-w-4xl flex flex-col items-center shrink-0">
          <div className="inline-flex items-center gap-3 bg-white text-[#397881] px-4 sm:px-6 py-2 rounded-full font-[900] text-[11px] uppercase tracking-[0.3em] border-2 border-zinc-400 shadow-sm mb-2">
             <span>✦</span> Chess Journey <span>✦</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-[900] tracking-tighter leading-none flex items-center justify-center gap-2 mb-1">
            <span className="text-[#ea2c1e]">CHESS</span> 
            <span className="text-[#fbb03b]">✧</span> 
            <span className="text-[#397881]">WISDOM</span>
          </h1>
          <p className="text-sm sm:text-base text-[#397881] font-bold italic opacity-90">
            "A strategy journey for players of all ages."
          </p>
        </header>
      )}

      <main className={`w-full ${activeLevel ? 'max-w-6xl xl:max-w-7xl' : 'max-w-4xl md:max-w-5xl'} mx-auto px-4 sm:px-6 md:px-8 flex-grow flex flex-col justify-start transition-all duration-300`}>
        {activeLevel ? (
          <GameView 
            level={activeLevel} 
            player1Name={player1Name}
            player2Name={player2Name}
            onComplete={handleComplete} 
            onBack={() => setActiveLevel(null)}
          />
        ) : (
          <div className="space-y-6 pb-6 h-full flex flex-col">
            
            {/* Tournament Desk - stacks on narrow/tablet portrait, row on wide */}
            <div className="relative overflow-hidden bg-gradient-to-r from-[#ea2c1e] via-[#fbb03b] to-[#397881] p-6 md:p-8 rounded-[32px] md:rounded-[44px] text-white flex flex-col md:flex-row items-stretch md:items-center gap-6 md:gap-8 border-b-[6px] md:border-b-[8px] border-black/20 shadow-xl shrink-0">
              <div className="absolute inset-0 islamic-pattern opacity-10 pointer-events-none filter invert"></div>

              <div className="relative flex flex-col md:flex-row flex-1 items-stretch md:items-center gap-6 md:gap-8 z-10">
                {/* Icon + Titles */}
                <div className="flex flex-row md:flex-col items-center gap-4 md:gap-0 md:items-start md:shrink-0">
                  <div className="relative w-16 h-16 md:w-20 md:h-20 bg-white rounded-[20px] md:rounded-[24px] flex items-center justify-center text-5xl md:text-6xl text-[#ea2c1e] shadow-xl shrink-0 border-4 border-white/40">
                    {completedLevels.length === ALL_LEVELS.length ? '🏆' : '♟︎'}
                  </div>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <h2 className="text-2xl md:text-3xl font-[900] tracking-tight leading-none">Tournament Desk</h2>
                    <p className="text-[10px] md:text-xs font-[900] text-white leading-tight uppercase tracking-widest opacity-95">Player setup for Ibrahim & Dad</p>
                  </div>
                </div>

                {/* Player Config & Progress - full width on small */}
                <div className="flex flex-col gap-4 md:gap-5 flex-grow min-w-0 max-w-full md:max-w-[400px]">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-[900] uppercase tracking-widest text-white ml-1 mb-1.5 block drop-shadow-md">White Pieces</label>
                      <input 
                        type="text" 
                        value={player1Name}
                        onChange={(e) => setPlayer1Name(e.target.value)}
                        className="w-full min-h-[48px] bg-white/30 border-2 border-white/60 rounded-[16px] px-4 py-3 font-[900] text-base text-white placeholder-white focus:bg-white focus:text-[#ea2c1e] outline-none transition-all shadow-md"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-[900] uppercase tracking-widest text-white ml-1 mb-1.5 block drop-shadow-md">Black Pieces</label>
                      <input 
                        type="text" 
                        value={player2Name}
                        onChange={(e) => setPlayer2Name(e.target.value)}
                        className="w-full min-h-[48px] bg-white/30 border-2 border-white/60 rounded-[16px] px-4 py-3 font-[900] text-base text-white placeholder-white focus:bg-white focus:text-[#ea2c1e] outline-none transition-all shadow-md"
                      />
                    </div>
                  </div>
                  <div className="w-full">
                    <div className="flex justify-between text-[10px] font-[900] uppercase tracking-[0.2em] text-white mb-2 drop-shadow-md">
                      <span className="flex items-center gap-1">Novice ✧</span>
                      <span className="flex items-center gap-1">✧ Grandmaster</span>
                    </div>
                    <div className="w-full bg-black/40 h-2.5 md:h-3 rounded-full overflow-hidden border border-white/20">
                      <div 
                        className="bg-white h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(255,255,255,0.7)]"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => handleLevelSelect(nextLevelToPlay)}
                  className="bg-white text-[#ea2c1e] min-h-[52px] px-8 md:px-10 py-4 md:py-6 rounded-[24px] md:rounded-[28px] font-[900] text-base md:text-lg hover:scale-105 active:scale-95 transition-all border-b-[6px] md:border-b-[8px] border-zinc-300 shadow-2xl shrink-0 uppercase tracking-widest flex items-center justify-center gap-3"
                >
                  CONTINUE <span className="opacity-40">→</span>
                </button>
              </div>
            </div>

            {/* Grid Area */}
            <div className="flex-grow flex flex-col justify-center min-h-0 py-2">
               <div className="flex items-center gap-4 mb-5">
                  <div className="h-0.5 flex-1 bg-zinc-400 opacity-20"></div>
                  <h3 className="font-[900] text-[#397881] uppercase tracking-[0.4em] text-xs flex items-center gap-2 whitespace-nowrap">
                     <span>✧</span> CHALLENGES <span>✧</span>
                  </h3>
                  <div className="h-0.5 flex-1 bg-zinc-400 opacity-20"></div>
               </div>

               <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
                 {ALL_LEVELS.map((level, index) => {
                   const isCompleted = completedLevels.includes(level.id);
                   const isLocked = false; 
                   const isActive = !isCompleted && (index === 0 || completedLevels.includes(ALL_LEVELS[index - 1].id));

                   return (
                     <LevelCard 
                       key={level.id}
                       level={level}
                       isActive={isActive}
                       isCompleted={isCompleted}
                       isLocked={isLocked}
                       onClick={() => handleLevelSelect(level)}
                     />
                   );
                 })}
               </div>
            </div>

            <footer className="text-center pt-2 pb-4 shrink-0">
               <div className="flex items-center justify-center gap-8">
                  <button 
                    onClick={resetProgress}
                    className="text-zinc-500 hover:text-[#397881] text-[10px] font-[900] uppercase tracking-[0.2em] transition-all underline decoration-zinc-300"
                  >
                    Reset Progress
                  </button>
                  <div className="flex gap-1.5">
                    {[STICKER_PALETTE.red, STICKER_PALETTE.orange, STICKER_PALETTE.amber, STICKER_PALETTE.yellow, STICKER_PALETTE.mint, STICKER_PALETTE.teal].map((c, i) => (
                      <div key={i} className="w-2 h-2 rounded-full" style={{ backgroundColor: c }}></div>
                    ))}
                  </div>
                  <p className="text-[10px] text-zinc-500 font-[900] uppercase tracking-[4px]">
                    CHESS WISDOM 2025
                  </p>
               </div>
            </footer>
          </div>
        )}
      </main>
    </div>
  );
};

const STICKER_PALETTE = {
  red: '#ea2c1e',
  orange: '#f15b22',
  amber: '#fbb03b',
  yellow: '#f6d21d',
  mint: '#4eb49f',
  teal: '#397881'
};

export default App;
