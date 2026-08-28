// Calming Royal Indian Instrumental Soundscape Engine (Web Audio API)
// Designed for peaceful, soothing ambient luxury (Gentle Sitar, Soft Flute Harmonics & Singing Bowls)

class CalmingInstrumentalSoundscape {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.masterGain = null;
    this.loopTimer = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Soft, calming organic water drop / gentle wooden note on click
  playTempleChime() {
    try {
      this.init();
      const now = this.ctx.currentTime;
      
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      // Soft marimba / gentle acoustic resonance
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, now); // D5
      osc.frequency.exponentialRampToValueAtTime(293.66, now + 0.25);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.04, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.55);
    } catch (e) {
      // Audio context policy
    }
  }

  // Calming, gentle sitar stroke with slow, peaceful decay
  playCalmString(freq, time, duration = 3.5, volume = 0.04) {
    if (!this.ctx || !this.masterGain) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    // Warm, soothing low-pass filter (no harshness)
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(600, time);
    filter.Q.setValueAtTime(1.2, time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(volume, time + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(time);
    osc.stop(time + duration);
  }

  // Soft, peaceful meditative ambient flute / singing bowl drone
  playMeditativeFlute(freq, time, duration = 4.0, volume = 0.035) {
    if (!this.ctx || !this.masterGain) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(volume, time + 0.8);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(time);
    osc.stop(time + duration);
  }

  // Start peaceful, soothing ambient instrumental music
  startAmbience() {
    try {
      this.init();
      const now = this.ctx.currentTime;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.001, now);
      this.masterGain.gain.linearRampToValueAtTime(0.7, now + 1.5);
      this.masterGain.connect(this.ctx.destination);

      // Calming Indian Raga Yaman peaceful notes (D Major / Lydian soothing chords)
      const notes = [
        [146.83, 220.00, 293.66, 369.99], // D3, A3, D4, F#4 (Peaceful root chord)
        [164.81, 246.94, 329.63, 440.00], // E3, B3, E4, A4 (Serene tension)
        [146.83, 220.00, 293.66, 440.00], // D3, A3, D4, A4 (Calm resolution)
        [196.00, 293.66, 369.99, 493.88], // G3, D4, F#4, B4 (Warm uplift)
      ];

      let chordIndex = 0;

      const schedulePeacefulChords = () => {
        if (!this.isPlaying || !this.ctx) return;
        const currentTime = this.ctx.currentTime;
        const currentChord = notes[chordIndex % notes.length];

        // Play gentle soothing string arpeggio
        currentChord.forEach((freq, idx) => {
          this.playCalmString(freq, currentTime + idx * 0.45, 4.0, 0.04);
        });

        // Add soft soothing flute harmonic on top
        if (chordIndex % 2 === 0) {
          this.playMeditativeFlute(currentChord[2] * 1.5, currentTime + 0.6, 4.5, 0.03);
        }

        chordIndex++;
      };

      this.isPlaying = true;
      schedulePeacefulChords();
      // Plays a relaxing gentle chord every 4.2 seconds
      this.loopTimer = setInterval(schedulePeacefulChords, 4200);

    } catch (e) {
      console.warn('Calming soundscape error', e);
    }
  }

  stopAmbience() {
    if (this.loopTimer) {
      clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 1.0);
      setTimeout(() => {
        this.isPlaying = false;
      }, 1050);
    } else {
      this.isPlaying = false;
    }
  }

  toggleAmbience() {
    this.init();
    if (this.isPlaying) {
      this.stopAmbience();
      return false;
    } else {
      this.startAmbience();
      return true;
    }
  }
}

export const soundManager = new CalmingInstrumentalSoundscape();
