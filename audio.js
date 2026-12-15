/* ==========================================================
   KERTAS RIA — AUDIO, MUSIC, ANIMAL SFX & INDONESIAN NARRATOR
   Supports 3 User-Selected Modes + Mute:
     1. 'music_narrator' : Musik Ceria + Narator Bahasa Indonesia (Default)
     2. 'music_only'     : Musik Ceria Saja
     3. 'animals_only'   : Suara Hewan Saja
     4. 'muted'          : Senyap
========================================================== */

window.GAME_AUDIO = (() => {
  const MODES = [
    { id: 'music_narrator', icon: '🎵🗣️', label: 'Musik + Narator Indonesia' },
    { id: 'music_only',     icon: '🎵',   label: 'Musik Ceria Saja' },
    { id: 'animals_only',   icon: '🐾',   label: 'Suara Hewan Saja' },
    { id: 'muted',          icon: '🔇',   label: 'Senyap' }
  ];

  let modeIndex = 0;
  let ctx = null;
  let masterGain = null;
  let musicGain = null;
  let sfxGain = null;
  let bgmTimer = null;
  let bgmStep = 0;
  let idVoice = null;

  /* --- Voice Discovery for Bahasa Indonesia --- */
  function loadVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (!voices || !voices.length) return;
    idVoice =
      voices.find(v => v.lang && v.lang.toLowerCase() === 'id-id' && /google|gadis|damayanti|female/i.test(v.name)) ||
      voices.find(v => v.lang && v.lang.toLowerCase().startsWith('id')) ||
      null;
  }

  if ('speechSynthesis' in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  /* --- AudioContext Lazy Init --- */
  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      musicGain = ctx.createGain();
      sfxGain = ctx.createGain();

      masterGain.gain.value = 0.85;
      musicGain.gain.value = 0.16;
      sfxGain.gain.value = 0.65;

      musicGain.connect(masterGain);
      sfxGain.connect(masterGain);
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function getMode() {
    return MODES[modeIndex];
  }

  function shouldPlayMusic() {
    const m = MODES[modeIndex].id;
    return m === 'music_narrator' || m === 'music_only';
  }

  function shouldNarrate() {
    return MODES[modeIndex].id === 'music_narrator';
  }

  function shouldPlaySfx() {
    return MODES[modeIndex].id !== 'muted';
  }

  function setModeById(id) {
    const idx = MODES.findIndex(m => m.id === id);
    if (idx >= 0) modeIndex = idx;
    syncMusicState();
    return getMode();
  }

  function cycleMode() {
    modeIndex = (modeIndex + 1) % MODES.length;
    ensureContext();
    syncMusicState();
    if (!shouldNarrate() && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (shouldPlaySfx()) playClick();
    return getMode();
  }

  /* --- Cheerful Pentatonic Marimba Background Music --- */
  // C5=523.25, D5=587.33, E5=659.25, G5=783.99, A5=880.00, C6=1046.50
  const MELODY = [
    523.25, 659.25, 783.99, 659.25, 880.00, 783.99, 659.25, 0,
    587.33, 659.25, 783.99, 1046.5, 880.00, 783.99, 523.25, 0,
    659.25, 783.99, 880.00, 783.99, 659.25, 587.33, 523.25, 0,
    587.33, 0,      659.25, 783.99, 523.25, 0,      0,      0
  ];
  const BASS = [
    261.63, 0, 0, 0, 220.00, 0, 0, 0,
    196.00, 0, 0, 0, 261.63, 0, 0, 0,
    174.61, 0, 0, 0, 196.00, 0, 0, 0,
    196.00, 0, 0, 0, 261.63, 0, 0, 0
  ];

  function playMarimbaNote(freq, dur, vol, dest) {
    if (!ctx || !freq) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.018);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);

    osc.connect(g);
    g.connect(dest);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function startMusic() {
    if (bgmTimer || !shouldPlayMusic()) return;
    ensureContext();
    if (!ctx) return;

    bgmTimer = window.setInterval(() => {
      if (!ctx || ctx.state !== 'running' || !shouldPlayMusic()) return;
      const mFreq = MELODY[bgmStep % MELODY.length];
      const bFreq = BASS[bgmStep % BASS.length];
      if (mFreq) playMarimbaNote(mFreq, 0.34, 0.45, musicGain);
      if (bFreq) playMarimbaNote(bFreq, 0.55, 0.28, musicGain);
      bgmStep++;
    }, 330);
  }

  function stopMusic() {
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
  }

  function syncMusicState() {
    if (shouldPlayMusic()) {
      if (ctx) startMusic();
    } else {
      stopMusic();
    }
  }

  function duckMusic(duck) {
    if (!ctx || !musicGain) return;
    const now = ctx.currentTime;
    musicGain.gain.cancelScheduledValues(now);
    musicGain.gain.setTargetAtTime(duck ? 0.055 : 0.16, now, 0.08);
  }

  function unlock() {
    ensureContext();
    if (shouldPlayMusic()) startMusic();
  }

  /* --- UI & Interaction SFX --- */
  function playClick() {
    if (!shouldPlaySfx()) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.07);
    g.gain.setValueAtTime(0.28, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(g);
    g.connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  function playPickup() {
    if (!shouldPlaySfx()) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(360, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.1);
    g.gain.setValueAtTime(0.25, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    osc.connect(g);
    g.connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  function playSnap() {
    if (!shouldPlaySfx()) return;
    const c = ensureContext();
    if (!c) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      const now = c.currentTime + i * 0.055;
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now);
      g.gain.setValueAtTime(0.32, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(g);
      g.connect(sfxGain);
      osc.start(now);
      osc.stop(now + 0.26);
    });
  }

  function playWrong() {
    if (!shouldPlaySfx()) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime;
    // Playful soft cartoon boing (gentle, never scary!)
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(310, now);
    osc.frequency.exponentialRampToValueAtTime(210, now + 0.12);
    osc.frequency.exponentialRampToValueAtTime(260, now + 0.22);
    g.gain.setValueAtTime(0.28, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    osc.connect(g);
    g.connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.28);
  }

  function playCoin() {
    if (!shouldPlaySfx()) return;
    const c = ensureContext();
    if (!c) return;
    [987.77, 1318.51].forEach((f, i) => {
      const now = c.currentTime + i * 0.08;
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      g.gain.setValueAtTime(0.28, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.connect(g);
      g.connect(sfxGain);
      osc.start(now);
      osc.stop(now + 0.27);
    });
  }

  function playVictoryFanfare() {
    if (!shouldPlaySfx()) return;
    const c = ensureContext();
    if (!c) return;
    const seq = [
      { f: 523.25, t: 0,    d: 0.16 },
      { f: 659.25, t: 0.12, d: 0.16 },
      { f: 783.99, t: 0.24, d: 0.16 },
      { f: 1046.5, t: 0.38, d: 0.45 },
      { f: 783.99, t: 0.56, d: 0.16 },
      { f: 1046.5, t: 0.72, d: 0.55 }
    ];
    seq.forEach(n => {
      const now = c.currentTime + n.t;
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n.f, now);
      g.gain.setValueAtTime(0.36, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + n.d);
      osc.connect(g);
      g.connect(sfxGain);
      osc.start(now);
      osc.stop(now + n.d + 0.04);
    });
  }

  /* --- Playful Synthesized Animal Sound Effects (All 10 Animals!) --- */
  function playAnimalSound(type) {
    if (!shouldPlaySfx()) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime;

    switch (type) {
      case 'cow': {
        // Warm resonant "Mooo!"
        const osc = c.createOscillator();
        const filter = c.createBiquadFilter();
        const g = c.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(145, now);
        osc.frequency.linearRampToValueAtTime(175, now + 0.22);
        osc.frequency.linearRampToValueAtTime(125, now + 0.85);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(420, now);
        filter.frequency.linearRampToValueAtTime(620, now + 0.3);
        filter.frequency.linearRampToValueAtTime(340, now + 0.85);
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.32, now + 0.12);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.92);
        osc.connect(filter);
        filter.connect(g);
        g.connect(sfxGain);
        osc.start(now);
        osc.stop(now + 0.95);
        break;
      }
      case 'fish': {
        // Cheerful water bubbles "Blub blub blub!"
        [0, 0.14, 0.28, 0.42].forEach((offset, i) => {
          const t = now + offset;
          const osc = c.createOscillator();
          const g = c.createGain();
          osc.type = 'sine';
          const base = 280 + i * 75;
          osc.frequency.setValueAtTime(base, t);
          osc.frequency.exponentialRampToValueAtTime(base * 2.1, t + 0.1);
          g.gain.setValueAtTime(0.28, t);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
          osc.connect(g);
          g.connect(sfxGain);
          osc.start(t);
          osc.stop(t + 0.13);
        });
        break;
      }
      case 'duck': {
        // Playful "Kwek! Kwek!"
        [0, 0.24].forEach(offset => {
          const t = now + offset;
          const osc = c.createOscillator();
          const bp = c.createBiquadFilter();
          const g = c.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(320, t);
          osc.frequency.exponentialRampToValueAtTime(220, t + 0.15);
          bp.type = 'bandpass';
          bp.frequency.setValueAtTime(1150, t);
          bp.Q.value = 3.2;
          g.gain.setValueAtTime(0.42, t);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.17);
          osc.connect(bp);
          bp.connect(g);
          g.connect(sfxGain);
          osc.start(t);
          osc.stop(t + 0.19);
        });
        break;
      }
      case 'chicken': {
        // Cheerful rooster "Ku-ku-ru-yuuk!"
        const notes = [
          { f: 520, f2: 640, t: 0,    d: 0.12 },
          { f: 580, f2: 720, t: 0.14, d: 0.12 },
          { f: 680, f2: 880, t: 0.28, d: 0.15 },
          { f: 920, f2: 620, t: 0.45, d: 0.38 }
        ];
        notes.forEach(n => {
          const t = now + n.t;
          const osc = c.createOscillator();
          const bp = c.createBiquadFilter();
          const g = c.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(n.f, t);
          osc.frequency.exponentialRampToValueAtTime(n.f2, t + n.d);
          bp.type = 'bandpass';
          bp.frequency.setValueAtTime(1400, t);
          bp.Q.value = 2.0;
          g.gain.setValueAtTime(0.32, t);
          g.gain.exponentialRampToValueAtTime(0.001, t + n.d);
          osc.connect(bp);
          bp.connect(g);
          g.connect(sfxGain);
          osc.start(t);
          osc.stop(t + n.d + 0.03);
        });
        break;
      }
      case 'elephant': {
        // Happy trumpet "Preeet!"
        const osc = c.createOscillator();
        const lp = c.createBiquadFilter();
        const g = c.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(260, now);
        osc.frequency.exponentialRampToValueAtTime(680, now + 0.22);
        osc.frequency.linearRampToValueAtTime(590, now + 0.55);
        osc.frequency.exponentialRampToValueAtTime(380, now + 0.78);
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(1600, now);
        g.gain.setValueAtTime(0.01, now);
        g.gain.linearRampToValueAtTime(0.32, now + 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.82);
        osc.connect(lp);
        lp.connect(g);
        g.connect(sfxGain);
        osc.start(now);
        osc.stop(now + 0.85);
        break;
      }
      case 'turtle': {
        // Gentle water plop "Plung! Plung!"
        [0, 0.22].forEach((offset, i) => {
          const t = now + offset;
          const osc = c.createOscillator();
          const g = c.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(240 + i * 40, t);
          osc.frequency.exponentialRampToValueAtTime(560 + i * 80, t + 0.14);
          g.gain.setValueAtTime(0.32, t);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
          osc.connect(g);
          g.connect(sfxGain);
          osc.start(t);
          osc.stop(t + 0.2);
        });
        break;
      }
      case 'lion': {
        // Warm friendly playful "Roaarr!"
        const osc = c.createOscillator();
        const osc2 = c.createOscillator();
        const lp = c.createBiquadFilter();
        const g = c.createGain();
        osc.type = 'sawtooth';
        osc2.type = 'triangle';
        osc.frequency.setValueAtTime(130, now);
        osc.frequency.linearRampToValueAtTime(165, now + 0.18);
        osc.frequency.exponentialRampToValueAtTime(88, now + 0.78);
        osc2.frequency.setValueAtTime(65, now);
        osc2.frequency.exponentialRampToValueAtTime(48, now + 0.78);
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(580, now);
        g.gain.setValueAtTime(0.01, now);
        g.gain.linearRampToValueAtTime(0.36, now + 0.12);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.82);
        osc.connect(lp);
        osc2.connect(lp);
        lp.connect(g);
        g.connect(sfxGain);
        osc.start(now);
        osc2.start(now);
        osc.stop(now + 0.85);
        osc2.stop(now + 0.85);
        break;
      }
      case 'owl': {
        // Mellow flute "Huu... Huuu!"
        [
          { t: 0,    d: 0.24, f1: 480, f2: 420 },
          { t: 0.32, d: 0.44, f1: 460, f2: 360 }
        ].forEach(n => {
          const t = now + n.t;
          const osc = c.createOscillator();
          const g = c.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(n.f1, t);
          osc.frequency.exponentialRampToValueAtTime(n.f2, t + n.d);
          g.gain.setValueAtTime(0.01, t);
          g.gain.linearRampToValueAtTime(0.34, t + 0.05);
          g.gain.exponentialRampToValueAtTime(0.001, t + n.d);
          osc.connect(g);
          g.connect(sfxGain);
          osc.start(t);
          osc.stop(t + n.d + 0.03);
        });
        break;
      }
      case 'whale':
      case 'shark': {
        // Ocean sweep / splash
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(type === 'shark' ? 180 : 220, now);
        osc.frequency.exponentialRampToValueAtTime(type === 'shark' ? 520 : 440, now + 0.32);
        osc.frequency.exponentialRampToValueAtTime(260, now + 0.78);
        g.gain.setValueAtTime(0.01, now);
        g.gain.linearRampToValueAtTime(0.32, now + 0.1);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.84);
        osc.connect(g);
        g.connect(sfxGain);
        osc.start(now);
        osc.stop(now + 0.88);
        break;
      }
      case 'tiger':
      case 'bear': {
        // Warm friendly growl "Auum!" / "Grrr!"
        const osc = c.createOscillator();
        const lp = c.createBiquadFilter();
        const g = c.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(type === 'tiger' ? 160 : 115, now);
        osc.frequency.linearRampToValueAtTime(type === 'tiger' ? 210 : 145, now + 0.2);
        osc.frequency.exponentialRampToValueAtTime(85, now + 0.76);
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(520, now);
        g.gain.setValueAtTime(0.01, now);
        g.gain.linearRampToValueAtTime(0.34, now + 0.1);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
        osc.connect(lp);
        lp.connect(g);
        g.connect(sfxGain);
        osc.start(now);
        osc.stop(now + 0.84);
        break;
      }
      case 'croc': {
        // Playful double snap "Krak krak!"
        [0, 0.22].forEach(offset => {
          const t = now + offset;
          const osc = c.createOscillator();
          const g = c.createGain();
          osc.type = 'square';
          osc.frequency.setValueAtTime(220, t);
          osc.frequency.exponentialRampToValueAtTime(90, t + 0.12);
          g.gain.setValueAtTime(0.28, t);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
          osc.connect(g);
          g.connect(sfxGain);
          osc.start(t);
          osc.stop(t + 0.16);
        });
        break;
      }
      case 'wolf': {
        // Melodic friendly howl "Auuuu!"
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(580, now + 0.35);
        osc.frequency.linearRampToValueAtTime(540, now + 0.65);
        osc.frequency.exponentialRampToValueAtTime(360, now + 0.92);
        g.gain.setValueAtTime(0.01, now);
        g.gain.linearRampToValueAtTime(0.32, now + 0.12);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.96);
        osc.connect(g);
        g.connect(sfxGain);
        osc.start(now);
        osc.stop(now + 1.0);
        break;
      }
      case 'eagle': {
        // Crisp soaring eagle "Kiiik!"
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1180, now);
        osc.frequency.exponentialRampToValueAtTime(1650, now + 0.15);
        osc.frequency.exponentialRampToValueAtTime(920, now + 0.55);
        g.gain.setValueAtTime(0.01, now);
        g.gain.linearRampToValueAtTime(0.28, now + 0.05);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
        osc.connect(g);
        g.connect(sfxGain);
        osc.start(now);
        osc.stop(now + 0.62);
        break;
      }
      case 'monkey': {
        // Playful "Uu-aa uu-aa!"
        [
          { t: 0,    f1: 380, f2: 680 },
          { t: 0.18, f1: 680, f2: 420 },
          { t: 0.36, f1: 420, f2: 760 },
          { t: 0.54, f1: 720, f2: 460 }
        ].forEach(n => {
          const t = now + n.t;
          const osc = c.createOscillator();
          const g = c.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(n.f1, t);
          osc.frequency.exponentialRampToValueAtTime(n.f2, t + 0.14);
          g.gain.setValueAtTime(0.28, t);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
          osc.connect(g);
          g.connect(sfxGain);
          osc.start(t);
          osc.stop(t + 0.17);
        });
        break;
      }
      case 'pig': {
        // Cute oink "Ngok ngok!"
        [0, 0.24].forEach(offset => {
          const t = now + offset;
          const osc = c.createOscillator();
          const bp = c.createBiquadFilter();
          const g = c.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(175, t);
          osc.frequency.exponentialRampToValueAtTime(270, t + 0.14);
          bp.type = 'bandpass';
          bp.frequency.setValueAtTime(680, t);
          bp.Q.value = 3.0;
          g.gain.setValueAtTime(0.38, t);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.17);
          osc.connect(bp);
          bp.connect(g);
          g.connect(sfxGain);
          osc.start(t);
          osc.stop(t + 0.19);
        });
        break;
      }
      case 'frog':
      case 'toad': {
        // Bouncy "Krok krok!" / "Kung kong!"
        const low = type === 'toad' ? 140 : 210;
        const high = type === 'toad' ? 280 : 480;
        [0, 0.26].forEach(offset => {
          const t = now + offset;
          const osc = c.createOscillator();
          const bp = c.createBiquadFilter();
          const g = c.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(low, t);
          osc.frequency.exponentialRampToValueAtTime(high, t + 0.16);
          bp.type = 'bandpass';
          bp.frequency.setValueAtTime(high * 1.4, t);
          bp.Q.value = 2.6;
          g.gain.setValueAtTime(0.36, t);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
          osc.connect(bp);
          bp.connect(g);
          g.connect(sfxGain);
          osc.start(t);
          osc.stop(t + 0.22);
        });
        break;
      }
      case 'rabbit':
      case 'hedgehog':
      case 'raccoon':
      case 'newt': {
        // Cute cheerful high chirps "Cit cit!" / "Cik cik!"
        [0, 0.15, 0.3].forEach((offset, i) => {
          const t = now + offset;
          const osc = c.createOscillator();
          const g = c.createGain();
          osc.type = 'sine';
          const base = 680 + i * 110;
          osc.frequency.setValueAtTime(base, t);
          osc.frequency.exponentialRampToValueAtTime(base * 1.45, t + 0.1);
          g.gain.setValueAtTime(0.24, t);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
          osc.connect(g);
          g.connect(sfxGain);
          osc.start(t);
          osc.stop(t + 0.13);
        });
        break;
      }
      case 'axolotl':
      case 'salamander': {
        // Bubbly cheerful amphibious bloop "Blub plip!"
        [0, 0.16, 0.32].forEach((offset, i) => {
          const t = now + offset;
          const osc = c.createOscillator();
          const g = c.createGain();
          osc.type = 'sine';
          const base = 340 + i * 95;
          osc.frequency.setValueAtTime(base, t);
          osc.frequency.exponentialRampToValueAtTime(base * 1.9, t + 0.11);
          g.gain.setValueAtTime(0.28, t);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
          osc.connect(g);
          g.connect(sfxGain);
          osc.start(t);
          osc.stop(t + 0.14);
        });
        break;
      }
      case 'zebra':
      case 'deer': {
        // Cheerful whinny / bleat
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(type === 'zebra' ? 540 : 380, now);
        osc.frequency.linearRampToValueAtTime(type === 'zebra' ? 760 : 490, now + 0.16);
        osc.frequency.exponentialRampToValueAtTime(300, now + 0.55);
        g.gain.setValueAtTime(0.01, now);
        g.gain.linearRampToValueAtTime(0.3, now + 0.06);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
        osc.connect(g);
        g.connect(sfxGain);
        osc.start(now);
        osc.stop(now + 0.62);
        break;
      }
      case 'panda':
      case 'koala':
      case 'giraffe':
      default: {
        // Cozy gentle melodic hum / munch
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(250, now);
        osc.frequency.linearRampToValueAtTime(340, now + 0.24);
        osc.frequency.linearRampToValueAtTime(260, now + 0.58);
        g.gain.setValueAtTime(0.01, now);
        g.gain.linearRampToValueAtTime(0.3, now + 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.64);
        osc.connect(g);
        g.connect(sfxGain);
        osc.start(now);
        osc.stop(now + 0.68);
        break;
      }
    }
  }

  /* --- Bahasa Indonesia Friendly Narrator --- */
  function speak(text) {
    if (!shouldNarrate() || !('speechSynthesis' in window) || !text) return;
    try {
      window.speechSynthesis.cancel();
      if (!idVoice) loadVoices();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'id-ID';
      if (idVoice) utter.voice = idVoice;
      utter.rate = 0.92;   // Unhurried and clear for 2-3 year olds
      utter.pitch = 1.12;  // Warm, cheerful, friendly tone
      utter.volume = 1.0;

      utter.onstart = () => duckMusic(true);
      utter.onend = () => duckMusic(false);
      utter.onerror = () => duckMusic(false);

      window.speechSynthesis.speak(utter);
    } catch (_) {
      // Gracefully ignore if browser speech synthesis is restricted
    }
  }

  function stopSpeech() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      duckMusic(false);
    }
  }

  return {
    MODES,
    unlock,
    getMode,
    setModeById,
    cycleMode,
    playClick,
    playPickup,
    playSnap,
    playWrong,
    playCoin,
    playVictoryFanfare,
    playAnimalSound,
    speak,
    stopSpeech
  };
})();
