export class SoundService {
  private sounds: Record<string, HTMLAudioElement> = {};
  private fallbackCtx: AudioContext | null = null;

  constructor() {
    const urls: Record<string, string> = {
      move: 'https://images.chesscomfiles.com/chess-themes/sounds/_standard/move-self.mp3',
      capture: 'https://images.chesscomfiles.com/chess-themes/sounds/_standard/capture.mp3',
      check: 'https://images.chesscomfiles.com/chess-themes/sounds/_standard/move-check.mp3',
      win: 'https://images.chesscomfiles.com/chess-themes/sounds/_standard/game-end.mp3',
      notify: 'https://images.chesscomfiles.com/chess-themes/sounds/_standard/ten-seconds.mp3',
      undo: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
    };
    Object.entries(urls).forEach(([key, url]) => {
      const audio = new Audio(url);
      audio.volume = 0.5;
      audio.load();
      this.sounds[key] = audio;
    });
  }

  private playBeep(freq = 440, duration = 0.08): void {
    try {
      const ctx = this.fallbackCtx ?? new (window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext)();
      if (!this.fallbackCtx) this.fallbackCtx = ctx;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = freq;
      osc.type = 'sine';
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + duration);
    } catch {
      // ignore
    }
  }

  play(effect: 'move' | 'capture' | 'check' | 'win' | 'notify' | 'undo') {
    const sound = this.sounds[effect];
    if (!sound) return;
    sound.currentTime = 0;
    // Only play if the element has a loaded source (readyState >= 2)
    if (sound.readyState >= 2) {
      sound.play().catch(() => this.playBeep());
      return;
    }
    this.playBeep();
  }
}

export const soundService = new SoundService();
