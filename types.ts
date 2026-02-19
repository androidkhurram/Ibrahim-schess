
export interface GameLevel {
  id: number;
  title: string;
  description: string;
  difficulty: 'Very Easy' | 'Easy' | 'Medium' | 'Challenging';
  concept: string;
  moves: string[]; // Standard Algebraic Notation (SAN)
  explanations: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
