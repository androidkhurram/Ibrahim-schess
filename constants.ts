
import { GameLevel } from './types';

export const CHESS_LEVELS: GameLevel[] = [
  {
    id: 1,
    title: "The Four-Move Trick",
    description: "Learn how the pieces work together to surprise the King!",
    difficulty: "Very Easy",
    concept: "The Scholar's Mate",
    moves: ["e4", "e5", "Qh5", "Nc6", "Bc4", "Nf6", "Qxf7#"],
    explanations: [
      "Ibrahim, start by moving your Pawn to e4. This opens up your Queen and Bishop!",
      "Dad, move your Pawn to e5 to stop Ibrahim's pawn.",
      "Ibrahim, bring your Queen all the way to h5. She's looking at the King's weak spot!",
      "Dad, defend your pawn with your Knight to c6.",
      "Ibrahim, bring your Bishop to c4. Now both the Queen and Bishop are attacking f7!",
      "Dad, bring your Knight out to f6 to attack Ibrahim's Queen.",
      "Ibrahim, capture the pawn at f7 with your Queen! Checkmate! The Queen is protected by the Bishop."
    ]
  },
  {
    id: 2,
    title: "The Foolish Trap",
    description: "See why protecting the diagonal to your King is super important.",
    difficulty: "Very Easy",
    concept: "The Fool's Mate",
    moves: ["f3", "e5", "g4", "Qh4#"],
    explanations: [
      "Ibrahim, move your Pawn to f3. This is a bit of a risky move!",
      "Dad, move your Pawn to e5. A strong center move.",
      "Ibrahim, push your Pawn to g4. Oh no, look at the diagonal to your King!",
      "Dad, bring your Queen to h4. Checkmate! The King has no way to hide."
    ]
  },
  {
    id: 3,
    title: "The Center Control",
    description: "Learn why controlling the middle of the board is like owning the playground!",
    difficulty: "Easy",
    concept: "Opening Principles",
    moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4"],
    explanations: [
      "Ibrahim, move your Pawn to e4. Control the center!",
      "Dad, copy Ibrahim and move your Pawn to e5.",
      "Ibrahim, bring out your Knight to f3. You're attacking Dad's pawn!",
      "Dad, defend your pawn with your Knight to c6.",
      "Ibrahim, challenge the center! Move your Pawn to d4.",
      "Dad, take that pawn! exd4.",
      "Ibrahim, take it back with your Knight! Nxd4. You have a great position now!"
    ]
  },
  {
    id: 4,
    title: "The Knight's Double Fork",
    description: "Knights are tricky! Learn how one Knight can attack two pieces at once.",
    difficulty: "Easy",
    concept: "The Fork",
    moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "Nf6", "Nc3", "b5", "Bb3", "d6", "Ng5", "Bg4", "Bxf7+"],
    explanations: [
      "Let's get standard pieces out first. Ibrahim: e4, Dad: e5.",
      "Ibrahim: Nf3, Dad: Nc6.",
      "Ibrahim: Bb5 (Ruy Lopez opening), Dad: a6 (Kicking the Bishop).",
      "Ibrahim: Ba4, Dad: Nf6.",
      "Ibrahim: Nc3, Dad: b5.",
      "Ibrahim: Bb3, Dad: d6.",
      "Ibrahim, look at f7! Move your Knight to g5. You're teaming up with the Bishop!",
      "Dad, try to pin the Queen with Bg4.",
      "Ibrahim, take the pawn at f7 with your Bishop! Bxf7+. Check!"
    ]
  },
  {
    id: 5,
    title: "The Back-Rank Surprise",
    description: "Don't forget to give your King some air!",
    difficulty: "Medium",
    concept: "Back Rank Mate",
    moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "O-O", "Nxe4", "Re1", "Nf6", "Nxe5", "Nxe5", "Rxe5+", "Be7", "d4", "O-O", "Bg5", "h6", "Bh4", "d6", "Re1", "Re8", "Nc3", "c6", "Qf3", "Bg4", "Qxf6", "gxf6", "Re8#"],
    explanations: [
      "Start with e4 and e5.",
      "Bring out Knights: Nf3 and Nc6.",
      "Ibrahim: Bc4, Dad: Nf6.",
      "Ibrahim, hide your King! O-O (Castling). Dad takes a pawn: Nxe4.",
      "Ibrahim: Re1. Dad retreats: Nf6.",
      "Ibrahim: Nxe5, Dad: Nxe5.",
      "Ibrahim: Rxe5+. Check! Dad blocks: Be7.",
      "Get more space! Ibrahim: d4, Dad: O-O.",
      "Ibrahim: Bg5, Dad: h6.",
      "Ibrahim: Bh4, Dad: d6.",
      "Ibrahim: Re1, Dad: Re8.",
      "Ibrahim: Nc3, Dad: c6.",
      "Ibrahim: Qf3, Dad: Bg4.",
      "Ibrahim, sacrifice for the win! Qxf6 (taking the knight). Dad takes back: gxf6.",
      "Ibrahim, slide your Rook all the way to e8! Re8#. Back rank mate!"
    ]
  },
  {
    id: 6,
    title: "The Magic Queen Trap",
    description: "Sometimes giving up your Queen leads to a beautiful checkmate!",
    difficulty: "Medium",
    concept: "Legall's Mate",
    moves: ["e4", "e5", "Nf3", "d6", "Nc3", "Bg4", "h3", "Bh5", "Nxe5", "Bxd1", "Bxf7+", "Ke7", "Nd5#"],
    explanations: [
      "Ibrahim: e4, Dad: e5.",
      "Ibrahim: Nf3, Dad: d6 (Philidor Defense).",
      "Ibrahim: Nc3, Dad: Bg4 (Pinning the Knight).",
      "Ibrahim, kick the Bishop: h3. Dad retreats: Bh5.",
      "Ibrahim, the surprise! Take the pawn with your Knight: Nxe5! You are leaving your Queen open!",
      "Dad, take the Queen! Bxd1.",
      "Ibrahim, jump in with your Bishop: Bxf7+. The King must move!",
      "Dad: Ke7.",
      "Ibrahim, finish it with your other Knight: Nd5#. Three minor pieces beat the Queen!"
    ]
  },
  {
    id: 7,
    title: "The Smothered King",
    description: "Watch how a King can get trapped by his own guards!",
    difficulty: "Medium",
    concept: "Smothered Mate",
    moves: ["e4", "c5", "Nf3", "Nc6", "d4", "cxd4", "Nxd4", "e5", "Nb5", "Nge7", "Nd6#"],
    explanations: [
      "Ibrahim: e4, Dad: c5 (The Sicilian!).",
      "Ibrahim: Nf3, Dad: Nc6.",
      "Ibrahim: d4, Dad: cxd4.",
      "Ibrahim: Nxd4, Dad: e5 (Attacking the Knight).",
      "Ibrahim, jump to the side: Nb5. You're aiming for d6.",
      "Dad, bring out your Knight: Nge7. But you blocked your King's exit!",
      "Ibrahim, hop to d6: Nd6#. The King is 'smothered' by his own pieces!"
    ]
  },
  {
    id: 8,
    title: "Safety First!",
    description: "Learn the power of 'Castling' to keep your King safe in a castle.",
    difficulty: "Easy",
    concept: "Castling and Development",
    moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "O-O", "d6", "c3", "Nf6", "d4", "exd4", "cxd4", "Bb6", "Nc3", "O-O"],
    explanations: [
      "Ibrahim: e4, Dad: e5.",
      "Ibrahim: Nf3, Dad: Nc6.",
      "Ibrahim: Bc4, Dad: Bc5.",
      "Ibrahim, hide your King! O-O. This is castling!",
      "Dad: d6.",
      "Ibrahim: c3 (Preparing for the center), Dad: Nf6.",
      "Ibrahim, push d4! Dad: exd4.",
      "Ibrahim: cxd4, Dad: Bb6.",
      "Ibrahim: Nc3, Dad: O-O. Both Kings are now safe in their castles!"
    ]
  },
  {
    id: 9,
    title: "The Pinning Bishop",
    description: "Learn how to use a 'Pin' to win a valuable piece.",
    difficulty: "Medium",
    concept: "Relative Pins",
    moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "d6", "d4", "Bd7", "Nc3", "Nf6", "O-O", "Be7", "Re1", "O-O", "Bxc6", "Bxc6", "dxe5", "dxe5", "Qxd8", "Raxd8", "Nxe5"],
    explanations: [
      "Ibrahim: e4, Dad: e5.",
      "Ibrahim: Nf3, Dad: Nc6.",
      "Ibrahim, bring the Bishop: Bb5. Dad: d6.",
      "Ibrahim: d4, Dad: Bd7.",
      "Ibrahim: Nc3, Dad: Nf6.",
      "Ibrahim: O-O, Dad: Be7.",
      "Ibrahim: Re1, Dad: O-O.",
      "Ibrahim, trade the Bishop: Bxc6. Dad: Bxc6.",
      "Ibrahim, open the center: dxe5. Dad: dxe5.",
      "Ibrahim, swap Queens! Qxd8. Dad: Raxd8.",
      "Ibrahim, snatch the free pawn: Nxe5! Because of the earlier pin, you won a pawn!"
    ]
  },
  {
    id: 10,
    title: "The Master Finale",
    description: "A famous game where every piece joins the party to win!",
    difficulty: "Challenging",
    concept: "The Opera Game (Mini)",
    moves: ["e4", "e5", "Nf3", "d6", "d4", "Bg4", "dxe5", "Bxf3", "Qxf3", "dxe5", "Bc4", "Nf6", "Qb3", "Qe7", "Nc3", "c6", "Bg5", "b5", "Nxb5", "cxb5", "Bxb5+", "Nbd7", "O-O-O", "Rd8", "Rxd7", "Rxd7", "Rd1", "Qe6", "Bxd7+", "Nxd7", "Qb8+", "Nxb8", "Rd8#"],
    explanations: [
      "Start with e4 e5, then Nf3 d6.",
      "Ibrahim: d4, Dad: Bg4.",
      "Ibrahim: dxe5, Dad: Bxf3.",
      "Ibrahim: Qxf3, Dad: dxe5.",
      "Ibrahim: Bc4, Dad: Nf6.",
      "Ibrahim: Qb3 (Double attack!), Dad: Qe7.",
      "Ibrahim: Nc3, Dad: c6.",
      "Ibrahim: Bg5, Dad: b5.",
      "Ibrahim, sacrifice the Knight: Nxb5! Dad: cxb5.",
      "Ibrahim: Bxb5+. Dad: Nbd7.",
      "Ibrahim, castle long! O-O-O. Dad: Rd8.",
      "Ibrahim, trade down! Rxd7. Dad: Rxd7.",
      "Ibrahim: Rd1. Dad: Qe6.",
      "Ibrahim, simplify: Bxd7+. Dad: Nxd7.",
      "Ibrahim, the final trick! Qb8+. Dad: Nxb8.",
      "Ibrahim, slide your Rook for the win: Rd8#! What an amazing game!"
    ]
  }
];

export const ALL_LEVELS = [...CHESS_LEVELS];
