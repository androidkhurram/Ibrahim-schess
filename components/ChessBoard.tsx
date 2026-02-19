
import React, { useMemo, useState, useEffect } from 'react';
// @ts-ignore
import { Chess } from 'https://esm.sh/chess.js@1.0.0-beta.8';

interface ChessBoardProps {
  game: Chess;
  onMove: (move: { from: string; to: string; promotion?: string }) => void;
  lastMove?: { from: string; to: string };
  suggestedMove?: { from: string; to: string } | null;
  freeMode?: boolean;
}

const PIECE_IMAGES: Record<string, string> = {
  p: 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Chess_pdt45.svg',
  r: 'https://upload.wikimedia.org/wikipedia/commons/f/ff/Chess_rdt45.svg',
  n: 'https://upload.wikimedia.org/wikipedia/commons/e/ef/Chess_ndt45.svg',
  b: 'https://upload.wikimedia.org/wikipedia/commons/9/98/Chess_bdt45.svg',
  q: 'https://upload.wikimedia.org/wikipedia/commons/4/47/Chess_qdt45.svg',
  k: 'https://upload.wikimedia.org/wikipedia/commons/f/f0/Chess_kdt45.svg',
  P: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Chess_plt45.svg',
  R: 'https://upload.wikimedia.org/wikipedia/commons/7/72/Chess_rlt45.svg',
  N: 'https://upload.wikimedia.org/wikipedia/commons/7/70/Chess_nlt45.svg',
  B: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/Chess_blt45.svg',
  Q: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Chess_qlt45.svg',
  K: 'https://upload.wikimedia.org/wikipedia/commons/4/42/Chess_klt45.svg',
};

const STICKER_PALETTE = {
  red: '#ea2c1e',
  orange: '#f15b22',
  amber: '#fbb03b',
  yellow: '#f6d21d',
  mint: '#4eb49f',
  teal: '#397881',
  cream: '#fdfaf3'
};

const RAINBOW_COLS = [
  STICKER_PALETTE.red,
  STICKER_PALETTE.orange,
  STICKER_PALETTE.orange,
  STICKER_PALETTE.amber,
  STICKER_PALETTE.yellow,
  STICKER_PALETTE.mint,
  STICKER_PALETTE.teal,
  STICKER_PALETTE.teal
];

const MagicStars = ({ color }: { color: string }) => {
  return (
    <div className="absolute inset-0 z-50 pointer-events-none flex items-center justify-center">
      {[...Array(8)].map((_, i) => (
        <div 
          key={i}
          className="absolute w-4 h-4 animate-ping opacity-0"
          style={{
            animation: `star-burst 0.8s ease-out forwards`,
            animationDelay: `${i * 0.05}s`,
            transform: `rotate(${i * 45}deg) translateY(-40px)`,
            color: color
          }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        </div>
      ))}
      <style>{`
        @keyframes star-burst {
          0% { transform: rotate(var(--tw-rotate)) translateY(0) scale(0); opacity: 0; }
          50% { opacity: 1; scale: 1.2; }
          100% { transform: rotate(var(--tw-rotate)) translateY(-80px) scale(0.5); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export const ChessBoard: React.FC<ChessBoardProps> = ({ game, onMove, lastMove, suggestedMove, freeMode }) => {
  const [selectedSquare, setSelectedSquare] = useState<string | null>(null);
  const [captureAnim, setCaptureAnim] = useState<{ pos: string; id: number } | null>(null);

  const board = useMemo(() => {
    return game.board();
  }, [game.fen()]);

  useEffect(() => {
    const history = game.history({ verbose: true });
    if (history.length > 0) {
      const last = history[history.length - 1];
      if (last.captured) {
        setCaptureAnim({ pos: last.to, id: Date.now() });
        const timer = setTimeout(() => setCaptureAnim(null), 1000);
        return () => clearTimeout(timer);
      }
    }
  }, [game.fen()]);

  const getPos = (row: number, col: number) => {
    const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    return `${files[col]}${8 - row}`;
  };

  const legalMovesForSelected = useMemo(() => {
    if (!selectedSquare) return [];
    try {
      const moves = game.moves({ square: selectedSquare as any, verbose: true });
      return moves.map((m: any) => m.to);
    } catch (e) {
      return [];
    }
  }, [selectedSquare, game.fen()]);

  const handleSquareClick = (pos: string) => {
    if (game.isGameOver() && !freeMode) return;

    if (selectedSquare) {
      if (selectedSquare === pos) {
        setSelectedSquare(null);
        return;
      }
      onMove({ from: selectedSquare, to: pos, promotion: 'q' });
      setSelectedSquare(null);
      return;
    }

    const piece = game.get(pos as any);
    if (piece && (freeMode || piece.color === game.turn())) {
      setSelectedSquare(pos);
    }
  };

  return (
    <div className="aspect-square w-full h-full border-[8px] sm:border-[10px] md:border-[14px] border-[#ea2c1e] rounded-[24px] sm:rounded-[36px] overflow-hidden p-1 md:p-2 relative select-none touch-manipulation bg-gradient-to-r from-[#ea2c1e] via-[#fbb03b] to-[#397881]">
      
      <style>{`
        @keyframes target-glow {
          0%, 100% { opacity: 0.3; transform: scale(1); filter: blur(2px); }
          50% { opacity: 0.6; transform: scale(1.05); filter: blur(4px); }
        }
        .animate-target-glow {
          animation: target-glow 1.5s ease-in-out infinite;
        }
      `}</style>

      {freeMode && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-50">
           <div className="bg-white/95 text-[#ea2c1e] px-6 py-3 rounded-[20px] font-black text-xs uppercase tracking-[0.4em] border-2 border-[#ea2c1e] rotate-[-5deg] animate-pulse shadow-xl">
              FREE MOVE ✦
           </div>
        </div>
      )}

      <div className="grid grid-cols-8 grid-rows-8 h-full w-full rounded-2xl overflow-hidden bg-white/5">
        {board.map((row: any[], rowIndex: number) => 
          row.map((piece: any, colIndex: number) => {
            const isDark = (rowIndex + colIndex) % 2 === 1;
            const pos = getPos(rowIndex, colIndex);
            const isHighlighted = lastMove && (lastMove.from === pos || lastMove.to === pos);
            const isSelected = selectedSquare === pos;
            const isLegalTarget = legalMovesForSelected.includes(pos);
            const isSuggested = suggestedMove && (suggestedMove.from === pos || suggestedMove.to === pos);
            const isCapturingHere = captureAnim?.pos === pos;
            
            const darkSquareColor = RAINBOW_COLS[colIndex];
            
            return (
              <div 
                key={pos}
                onClick={() => handleSquareClick(pos)}
                className={`relative flex items-center justify-center transition-all duration-300 cursor-pointer overflow-visible
                  ${isDark ? '' : 'bg-[#fdfaf3]'}
                  ${isSelected ? 'brightness-90 z-30 scale-[1.05]' : ''}
                  ${isHighlighted && !isSelected ? 'opacity-90' : ''}
                  hover:brightness-95
                `}
                style={isDark ? { backgroundColor: darkSquareColor } : {}}
              >
                {isHighlighted && !isSelected && (
                  <div className="absolute inset-0 border-4 border-white/20 mix-blend-overlay"></div>
                )}

                {isCapturingHere && <MagicStars color={Object.values(STICKER_PALETTE)[Math.floor(Math.random() * 6)]} />}

                {isSuggested && (
                  <div className="absolute inset-0 bg-[#f6d21d]/40 animate-pulse z-20 pointer-events-none border-[4px] border-[#f6d21d]"></div>
                )}

                {isLegalTarget && !freeMode && (
                  <div className={`absolute rounded-full z-20 pointer-events-none flex items-center justify-center animate-target-glow
                    ${piece ? 'w-[80%] h-[80%] border-[4px] border-white/30' : 'w-5 h-5 bg-white/20'}
                  `}>
                    {!piece && <div className="w-1.5 h-1.5 bg-white/40 rounded-full"></div>}
                  </div>
                )}

                {piece && (
                  <img 
                    src={PIECE_IMAGES[piece.color === 'w' ? piece.type.toUpperCase() : piece.type.toLowerCase()]} 
                    alt={piece.type}
                    className={`w-[80%] h-[80%] select-none z-10 transform transition-all duration-500
                      ${isSelected ? 'scale-110 -translate-y-1' : ''}
                    `}
                    draggable={false}
                  />
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
