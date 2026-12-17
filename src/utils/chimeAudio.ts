/**
 * Original synthesized electronic chime for My Journey milestone achievements.
 * - Default muted; AudioContext is only created after explicit user opt-in.
 * - Zero external audio files, zero copyrighted sounds.
 */

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) return null;
    audioCtx = new AudioContextCtor();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

export function unlockChimeAudio(): void {
  getAudioContext();
}

export function playMilestoneChime(milestoneIndex: 0 | 1 | 2): void {
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== 'running') return;

  // Original gentle Cyberfunk arpeggio frequencies (Hz)
  const sequences: Record<0 | 1 | 2, number[]> = {
    0: [523.25, 659.25, 783.99], // C5 -> E5 -> G5 (Foundations)
    1: [587.33, 739.99, 880.0], // D5 -> F#5 -> A5 (Industry)
    2: [659.25, 783.99, 1046.5], // E5 -> G5 -> C6 (Current Chapter)
  };

  const notes = sequences[milestoneIndex];
  const now = ctx.currentTime;

  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = now + i * 0.085;
    const duration = 0.24;

    osc.type = i === notes.length - 1 ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.055, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + duration + 0.02);
  });
}
