
import React, { useState, useEffect, useRef } from 'react';
import { GameLevel } from '../types';
import { coachService } from '../services/geminiService';
import { soundService } from '../services/soundService';
import { ChessBoard } from './ChessBoard';
// @ts-ignore
import { Chess } from 'https://esm.sh/chess.js@1.0.0-beta.8';

interface GameViewProps { 
  level: GameLevel; 
  player1Name: string;
  player2Name: string;
  onComplete: () => void; 
  onBack: () => void; 
}

const THEME_COLORS = [
  '#ea2c1e', // Red
  '#f15b22', // Orange
  '#fbb03b', // Amber
  '#f6d21d', // Yellow
  '#4eb49f', // Mint
  '#397881'  // Teal
];

// Darker versions for text readability on light backgrounds
const TEXT_COLORS = [
  '#991b1b', // Dark Red
  '#9a3412', // Dark Orange
  '#92400e', // Dark Amber
  '#854d0e', // Dark Yellow/Gold
  '#065f46', // Dark Mint
  '#134e4a'  // Dark Teal
];

export const GameView: React.FC<GameViewProps> = ({ level, player1Name, player2Name, onComplete, onBack }) => {
  const [game, setGame] = useState(() => new Chess());
  const [advice, setAdvice] = useState<string>(`Assalamu Alaikum! I am the Grand Mentor. Let's begin.`);
  const [isLoadingHint, setIsLoadingHint] = useState(false);
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | undefined>();
  const [suggestedMove, setSuggestedMove] = useState<{ from: string; to: string } | null>(null);
  const [freeMode, setFreeMode] = useState(false);
  const [userQuestion, setUserQuestion] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  
  const recognitionRef = useRef<any>(null);
  const silenceTimeoutRef = useRef<number | null>(null);

  const isGameOver = game.isGameOver();
  const turn = game.turn();
  const currentTurnName = turn === 'w' ? player1Name : player2Name;
  
  // Dynamic color calculation for high-visibility "Mix"
  const themeIdx = (level.id - 1) % THEME_COLORS.length;
  const themeColor = THEME_COLORS[themeIdx];
  const textColor = TEXT_COLORS[themeIdx];
  
  // Choose a secondary color that is adjacent to avoid clashing (e.g. no Orange+Teal)
  const nextIdx = (themeIdx + 1) % THEME_COLORS.length;
  const secondaryColor = THEME_COLORS[nextIdx];
  
  // Ensure we don't mix Teal with Red (wrap around) if it looks bad
  const effectiveSecondary = (themeIdx === THEME_COLORS.length - 1) ? THEME_COLORS[themeIdx - 1] : secondaryColor;
  
  const mixGradient = `linear-gradient(135deg, ${themeColor} 0%, ${effectiveSecondary} 100%)`;

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onstart = () => {
        setIsListening(true);
        setAdvice("I am listening... Speak your heart.");
      };

      recognitionRef.current.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }

        const currentText = finalTranscript || interimTranscript;
        if (currentText) {
          setUserQuestion(currentText);
          
          if (finalTranscript) {
            if (silenceTimeoutRef.current) window.clearTimeout(silenceTimeoutRef.current);
            silenceTimeoutRef.current = window.setTimeout(() => {
              handleAskQuestion(undefined, finalTranscript);
              recognitionRef.current?.stop();
            }, 1500);
          }
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech Recognition Error:", event.error);
        if (event.error !== 'no-speech') {
          setIsListening(false);
        }
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }

    return () => {
      if (silenceTimeoutRef.current) window.clearTimeout(silenceTimeoutRef.current);
    };
  }, []);

  const toggleListening = () => {
    try {
      if (isListening) {
        recognitionRef.current?.stop();
        if (silenceTimeoutRef.current) window.clearTimeout(silenceTimeoutRef.current);
      } else {
        soundService.play('notify');
        setUserQuestion('');
        recognitionRef.current?.start();
      }
    } catch (err) {
      console.error("Speech start error", err);
      setIsListening(false);
    }
  };

  const onMove = (move: { from: string; to: string; promotion?: string }) => {
    if (isPaused) return;
    try {
      const gameCopy = new Chess(game.fen());
      let result: any;
      if (freeMode) {
        const piece = gameCopy.get(move.from as any);
        if (piece) {
          gameCopy.remove(move.from as any);
          gameCopy.put({ type: piece.type, color: piece.color }, move.to as any);
        }
        result = { captured: false };
        soundService.play('move');
      } else {
        result = gameCopy.move(move);
        if (result) {
          if (gameCopy.isCheckmate()) soundService.play('win');
          else if (gameCopy.isCheck()) soundService.play('check');
          else if (result.captured) soundService.play('capture');
          else soundService.play('move');
        }
      }
      
      if (result) {
        setGame(gameCopy);
        setLastMove({ from: move.from, to: move.to });
        setSuggestedMove(null);
        if (gameCopy.isGameOver() && gameCopy.isCheckmate()) {
          const winner = gameCopy.turn() === 'b' ? player1Name : player2Name;
          setAdvice(`MashaAllah! Checkmate! ${winner} wins!`);
        }
      }
    } catch (e) {
      if (!freeMode) setAdvice("Wisdom: That move isn't allowed yet. Use 'Free Move' to adjust the physical board.");
    }
  };

  const handleAskQuestion = async (e?: React.FormEvent, voiceText?: string) => {
    if (e) e.preventDefault();
    const finalQuestion = voiceText || userQuestion;
    if (!finalQuestion.trim() || isLoadingHint) return;

    soundService.play('notify');
    setIsLoadingHint(true);
    setAdvice("Looking closely at the board for you...");

    try {
      const answer = await coachService.askQuestion(game.fen(), currentTurnName, finalQuestion);
      setAdvice(answer);
      coachService.speak(answer);
      setUserQuestion('');
    } catch (err) {
      setAdvice("Wisdom: The mentor is silent for a moment. Try asking again.");
    } finally {
      setIsLoadingHint(false);
    }
  };

  const getHint = async () => {
    soundService.play('notify');
    setIsLoadingHint(true);
    setSuggestedMove(null);
    setAdvice('Seeking the path to victory...');
    
    try {
      const hint = await coachService.getHint(
        game.fen(), 
        currentTurnName, 
        level.title, 
        level.concept
      );
      
      setAdvice(hint);
      coachService.speak(hint);
      
      const match = hint.match(/from ([a-h][1-8]) to ([a-h][1-8])/i);
      if (match) {
        setSuggestedMove({ from: match[1].toLowerCase(), to: match[2].toLowerCase() });
      }
    } catch (e) {
      setAdvice("Wisdom: Guard your King and focus on controlling the center squares.");
    } finally {
      setIsLoadingHint(false);
    }
  };

  const undoMove = () => {
    if (isPaused) return;
    const copy = new Chess(game.fen());
    copy.undo();
    setGame(copy);
    setLastMove(undefined);
    setSuggestedMove(null);
    soundService.play('undo');
    setAdvice("One step back. Wisdom comes from reflecting on our choices.");
  };

  const switchTurn = () => {
    if (isPaused) return;
    const parts = game.fen().split(' ');
    parts[1] = parts[1] === 'w' ? 'b' : 'w';
    setGame(new Chess(parts.join(' ')));
    soundService.play('move');
    setAdvice(`It is now ${parts[1] === 'w' ? player1Name : player2Name}'s turn.`);
  };

  const togglePause = () => {
    setIsPaused(!isPaused);
    if (!isPaused) {
      coachService.stopSpeech();
    }
    soundService.play('notify');
  };

  return (
    <div 
      className="w-full flex flex-col min-h-[100dvh] overflow-y-auto overflow-x-hidden relative pt-[env(safe-area-inset-top,0)] pb-[env(safe-area-inset-bottom,0)]" 
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      
      {/* Pause Overlay */}
      {isPaused && (
        <div className="absolute inset-0 z-[100] bg-zinc-900/60 backdrop-blur-md flex flex-col items-center justify-center animate-in fade-in duration-300 rounded-[40px]">
           <div className="bg-white p-10 rounded-[48px] text-center space-y-6 max-w-sm border-b-8 border-zinc-400 shadow-2xl">
              <div className="text-6xl mb-2">⏸</div>
              <h2 className="text-2xl font-[900] uppercase tracking-tighter text-[#ea2c1e]">Game Paused</h2>
              <button 
                onClick={togglePause}
                className="w-full py-4 bg-[#ea2c1e] text-white rounded-[20px] font-[900] text-lg active:scale-95 transition-all uppercase tracking-widest border-b-4 border-red-800/30"
              >
                RESUME ✦
              </button>
           </div>
        </div>
      )}

      {/* Header - wraps on tablet portrait, touch-friendly */}
      <header className="px-4 sm:px-6 py-3 sm:py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-zinc-400 bg-transparent z-10 shrink-0">
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <button 
            onClick={onBack} 
            className="min-touch w-12 h-12 rounded-xl bg-white border-2 border-zinc-400 text-[#ea2c1e] hover:bg-[#ea2c1e] hover:text-white transition-all flex items-center justify-center shadow-md active:scale-90 flex-shrink-0"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={5} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5 mb-0.5 whitespace-nowrap">
              <span className="text-[10px] font-[900] uppercase tracking-[0.4em] text-zinc-600">Match</span>
              <div className="w-1.5 h-1.5 rounded-full bg-[#fbb03b] animate-pulse" />
            </div>
            <h2 className="text-lg sm:text-xl font-[900] text-[#ea2c1e] leading-tight tracking-tight truncate">{level.title}</h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3 bg-white p-2 sm:p-1 sm:pl-4 rounded-[20px] sm:rounded-[22px] border-2 border-zinc-400 shadow-sm overflow-hidden">
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="flex flex-col items-center">
              <span className={`text-[10px] font-[900] uppercase tracking-widest ${turn === 'w' ? 'text-zinc-800' : 'text-zinc-400'}`}>White</span>
              <div className="flex items-center gap-2">
                <span className={`text-xs sm:text-[13px] font-[900] uppercase tracking-tighter truncate max-w-[80px] sm:max-w-none ${turn === 'w' ? 'text-[#397881]' : 'text-zinc-500'}`}>{player1Name}</span>
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${turn === 'w' ? 'bg-[#4eb49f] ring-2 ring-[#4eb49f]/10' : 'bg-zinc-300'}`} />
              </div>
            </div>
            <div className="w-px h-8 bg-zinc-400" />
            <div className="flex flex-col items-center">
              <span className={`text-[10px] font-[900] uppercase tracking-widest ${turn === 'b' ? 'text-zinc-800' : 'text-zinc-400'}`}>Black</span>
              <div className="flex items-center gap-2">
                <span className={`text-xs sm:text-[13px] font-[900] uppercase tracking-tighter truncate max-w-[80px] sm:max-w-none ${turn === 'b' ? 'text-[#ea2c1e]' : 'text-zinc-500'}`}>{player2Name}</span>
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${turn === 'b' ? 'bg-[#ea2c1e] ring-2 ring-[#ea2c1e]/10' : 'bg-zinc-300'}`} />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 ml-auto sm:ml-3 sm:mr-2">
            <button onClick={togglePause} className="min-touch w-11 h-11 sm:w-10 sm:h-10 flex items-center justify-center bg-[#fdfaf3] border-2 border-zinc-400 rounded-lg text-[#397881] hover:bg-[#397881] hover:text-white transition-all shadow-sm text-lg">
              {isPaused ? '▶' : '⏸'}
            </button>
            <button onClick={switchTurn} className="min-touch min-h-[44px] px-4 sm:px-5 py-2.5 bg-white border-2 border-zinc-400 rounded-lg text-xs font-[900] uppercase tracking-widest text-zinc-700 hover:border-[#397881] transition-all shadow-sm">
              ⇄
            </button>
            <button onClick={() => setFreeMode(!freeMode)} className={`min-touch min-h-[44px] px-4 sm:px-5 py-2.5 border-2 rounded-lg text-xs font-[900] uppercase tracking-widest transition-all shadow-sm ${freeMode ? 'bg-[#ea2c1e] text-white border-[#ea2c1e]' : 'bg-white text-zinc-500 border-zinc-400'}`}>
              Free
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area - column on tablet portrait, row on lg+ (e.g. iPad landscape) */}
      <div className="flex flex-col lg:flex-row flex-grow min-h-0 relative bg-transparent">
        {/* Chessboard - scales up on iPad/large screens */}
        <div className="lg:flex-1 p-4 sm:p-6 flex items-center justify-center min-h-0 shrink-0">
          <div className="w-full max-w-[min(100%,620px)] xl:max-w-[700px] aspect-square relative">
             <div className="relative z-10 w-full h-full rounded-[32px] overflow-hidden">
                <ChessBoard game={game} onMove={onMove} lastMove={lastMove} suggestedMove={suggestedMove} freeMode={freeMode} />
             </div>
          </div>
        </div>

        {/* Aside / Mentor panel - full width when stacked, fixed width when side-by-side */}
        <aside className="lg:w-[380px] xl:w-[420px] flex flex-col p-4 sm:p-6 gap-4 sm:gap-6 border-t lg:border-t-0 lg:border-l border-zinc-400 bg-white shrink-0 shadow-[0_-4px_20px_rgba(0,0,0,0.04)] lg:shadow-[-5px_0_20px_rgba(0,0,0,0.01)]">
          <section className="space-y-4">
            <div className={`transition-all duration-500 rounded-[24px] sm:rounded-[28px] p-4 sm:p-6 border-2 relative overflow-hidden ${isListening ? 'bg-red-50/50 border-[#ea2c1e] ring-[8px] ring-red-50/20' : 'bg-[#fdfaf3] border-zinc-400 shadow-inner'}`}>
               <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4 pb-3 sm:pb-4 border-b border-zinc-400">
                  <div className={`min-touch w-12 h-12 rounded-xl flex items-center justify-center text-2xl text-white shadow-xl transition-all duration-500 flex-shrink-0 ${isListening ? 'bg-[#ea2c1e] animate-pulse scale-105' : ''}`}
                    style={!isListening ? { background: mixGradient } : {}}>
                    ♘
                  </div>
                  <div className="flex flex-col">
                     <span className="text-[10px] font-[900] text-zinc-600 uppercase tracking-[0.4em]">Guardian of</span>
                     <span className="text-sm font-[900] uppercase tracking-widest" style={{ color: textColor }}>WISDOM</span>
                  </div>
               </div>

               {isLoadingHint ? (
                 <div className="flex flex-col items-center gap-4 py-8">
                   <div className="flex gap-3">
                      <div className="w-2.5 h-2.5 bg-[#ea2c1e] rounded-full animate-bounce"></div>
                      <div className="w-2.5 h-2.5 bg-[#fbb03b] rounded-full animate-bounce delay-100"></div>
                      <div className="w-2.5 h-2.5 bg-[#397881] rounded-full animate-bounce delay-200"></div>
                   </div>
                 </div>
               ) : (
                 <div className="space-y-4 sm:space-y-5">
                   <p className="font-[900] text-lg sm:text-xl leading-tight italic text-center drop-shadow-sm" style={{ color: textColor }}>"{advice}"</p>
                   <div className="flex justify-center gap-3">
                      <button onClick={() => coachService.speak(advice)} className="min-touch w-12 h-12 flex items-center justify-center bg-white rounded-xl border-2 border-zinc-400 shadow-md text-xl hover:border-zinc-500 active:scale-90 transition-all" style={{ color: textColor }}>🔊</button>
                      <button onClick={() => coachService.stopSpeech()} className="min-touch w-12 h-12 flex items-center justify-center bg-white rounded-xl border-2 border-zinc-400 hover:border-[#ea2c1e] shadow-md text-xl active:scale-90 transition-all" style={{ color: '#ea2c1e' }}>⏹</button>
                   </div>
                 </div>
               )}
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <button 
              onClick={getHint} 
              disabled={isLoadingHint || isGameOver || isPaused} 
              className="min-touch group w-full min-h-[52px] py-4 sm:py-5 text-white rounded-[20px] sm:rounded-[22px] font-[900] text-xl sm:text-2xl transition-all active:scale-95 border-b-[6px] disabled:opacity-50 uppercase tracking-[0.1em] shadow-xl hover:brightness-105"
              style={{ background: mixGradient, borderColor: 'rgba(0,0,0,0.3)' }}
            >
              Master's Move ✦
            </button>

            <button 
              onClick={undoMove} 
              disabled={isPaused}
              className="min-touch w-full min-h-[48px] py-3 bg-white border-2 border-zinc-400 rounded-[16px] sm:rounded-[18px] font-[900] text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-2 shadow-md transition-all hover:bg-zinc-50 active:scale-95"
              style={{ color: textColor }}
            >
              ↺ Undo Move
            </button>
          </section>

          <section className="mt-auto space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-[2px] flex-1 bg-zinc-400 opacity-30"></div>
              <span className="text-[10px] font-[900] text-zinc-500 uppercase tracking-[0.4em]">Ask Mentor</span>
              <div className="h-[2px] flex-1 bg-zinc-400 opacity-30"></div>
            </div>

            <div className="flex gap-3 items-center">
              <div className="relative flex-grow min-w-0">
                <input 
                  type="text"
                  disabled={isPaused}
                  value={userQuestion}
                  onChange={(e) => setUserQuestion(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAskQuestion()}
                  placeholder={isListening ? "..." : "Ask your Mentor..."}
                  className={`min-touch w-full min-h-[48px] py-4 px-5 sm:px-6 pr-12 sm:pr-14 rounded-[20px] sm:rounded-[22px] bg-[#fdfaf3] border-2 transition-all font-[700] text-base shadow-inner outline-none touch-manipulation ${isListening ? 'border-[#ea2c1e]' : 'border-zinc-400 focus:border-zinc-500'}`}
                />
                <button 
                  onClick={() => handleAskQuestion()} 
                  className="min-touch absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center text-white rounded-xl shadow-lg active:scale-90 transition-all"
                  style={{ background: mixGradient }}
                >
                  →
                </button>
              </div>
              <button 
                type="button" 
                onClick={toggleListening}
                className={`min-touch w-14 h-14 rounded-[20px] transition-all flex items-center justify-center border-2 shadow-xl text-2xl active:scale-90 flex-shrink-0 ${
                  isListening ? 'bg-[#ea2c1e] text-white border-white animate-pulse' : 'bg-white border-zinc-400'
                }`}
                style={!isListening ? { color: textColor } : {}}
              >
                🎤
              </button>
            </div>
          </section>
        </aside>
      </div>
      
      {isGameOver && (
        <footer className="p-4 bg-gradient-to-r from-[#ea2c1e] to-[#fbb03b] border-t-4 border-white/20 shrink-0 rounded-b-[40px]">
          <button 
            onClick={onComplete} 
            className="w-full py-4 bg-white text-[#ea2c1e] rounded-[24px] font-[900] text-xl uppercase tracking-[0.1em] border-b-[4px] border-zinc-200 transition-all shadow-xl"
          >
            Quest Complete 🏆
          </button>
        </footer>
      )}
    </div>
  );
};
