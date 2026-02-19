
import { GoogleGenAI, Modality } from "@google/genai";

export class ChessCoachService {
  private currentSource: AudioBufferSourceNode | null = null;
  private audioContext: AudioContext | null = null;

  constructor() {}

  async getHint(fen: string, playerName: string, levelTitle: string, concept: string): Promise<string> {
    // Initializing Gemini client right before use as per guidelines
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      contents: {
        parts: [{ text: `I am a student learning chess. My name is ${playerName}.
          
          Current Turn: ${playerName}. 
          Board Position (FEN): ${fen}.
          Game Theme: "${levelTitle}".

          Analyze the FEN board state perfectly. 
          1. What is the single BEST move for ${playerName} according to Stockfish/Grandmaster theory? Do not guess. Check if pieces are hanging or if there is a checkmate.
          2. Explain that move to me using a HERO/WARRIOR analogy.
          3. Ensure the move is legal from this FEN: ${fen}.
          
          Format:
          Wisdom: [One sentence about why this move is powerful]. Try moving [Piece] from [Square] to [Square].
          
          Example: "Wisdom: Your Knight is jumping to capture the enemy's lunch! Try moving Knight from g1 to f3."` }]
      },
      config: {
        systemInstruction: "You are the GRAND MENTOR. You see the board perfectly via FEN. You always suggest the strongest possible chess move for the player. You never suggest illegal moves. You use friendly language but Grandmaster-level logic."
      }
    });

    return response.text || "Wisdom: The board is full of secrets! Every move counts.";
  }

  async askQuestion(fen: string, playerName: string, question: string): Promise<string> {
    // Initializing Gemini client right before use as per guidelines
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      contents: {
        parts: [{ text: `${playerName} asks: "${question}"
          Turn: ${playerName}.
          FEN: ${fen}.
          
          Look at the board (FEN) and answer correctly. Be tactical but fun. Keep it very short.` }]
      },
      config: {
        systemInstruction: "You are the Grand Mentor. You have eyes like a hawk and see every piece on the board FEN. Answer accurately."
      }
    });
    return response.text || "Wisdom: Every move is a step toward greatness!";
  }

  async stopSpeech(): Promise<void> {
    if (this.currentSource) {
      try {
        this.currentSource.stop();
        this.currentSource = null;
      } catch (e) {
        console.warn("Speech already stopped");
      }
    }
  }

  async speak(text: string): Promise<void> {
    try {
      await this.stopSpeech();

      // Initializing Gemini client right before use as per guidelines
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-tts",
        contents: [{ parts: [{ text }] }],
        config: {
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Puck' },
            },
          },
          responseModalities: [Modality.AUDIO],
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        if (!this.audioContext) {
          this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        }
        
        const bytes = this.decodeBase64(base64Audio);
        const audioBuffer = await this.decodeAudioData(bytes, this.audioContext, 24000, 1);
        
        const source = this.audioContext.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(this.audioContext.destination);
        
        this.currentSource = source;
        source.onended = () => {
          if (this.currentSource === source) this.currentSource = null;
        };
        
        source.start();
      }
    } catch (error) {
      console.error("TTS Error:", error);
    }
  }

  private decodeBase64(base64: string): Uint8Array {
    const binaryString = atob(base64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
  }

  private async decodeAudioData(data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number): Promise<AudioBuffer> {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
    for (let channel = 0; channel < numChannels; channel++) {
      const channelData = buffer.getChannelData(channel);
      for (let i = 0; i < frameCount; i++) {
        channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
      }
    }
    return buffer;
  }
}

export const coachService = new ChessCoachService();
