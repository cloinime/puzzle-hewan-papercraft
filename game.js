/* ==========================================================
   KERTAS RIA — MAIN GAMEPLAY & MULTIPLAYER RACE ENGINE
   - 3 Difficulty Tiers: Mudah Banget, Lumayan, Susah Banget
   - Dynamic Level-Adjusted Anatomical & Jigsaw Papercraft Puzzles
   - Solo Mode (No Timer, Toddler-Friendly) + Combined Rewards
   - Multiplayer Mode ("Siapa Cepat Dapat Poin"):
       * Split-Screen 2P Simultaneous Multi-Touch Race
       * Turn-Based 2-4P Time Attack
========================================================== */

(() => {
  const {
    ANIMALS,
    HABITATS,
    BADGES,
    STICKERS,
    DIFFICULTIES,
    getPuzzlePieces,
    getPieceCount,
    getPartViewBox,
    renderPartInner,
    renderFullAnimalSVG,
    renderPartSVG
  } = window.GAME_DATA;
  const AUDIO = window.GAME_AUDIO;

  const STORAGE_KEY = 'kertas_ria_puzzle_hewan_v2';
  const PRAISE_PHRASES = [
    { icon: '🌟', text: 'Hebat!' },
    { icon: '🎉', text: 'Pintar!' },
    { icon: '✨', text: 'Yey, pas!' },
    { icon: '👏', text: 'Bagus sekali!' }
  ];
  const RETRY_PHRASES = [
    { icon: '😊', text: 'Ups, coba lagi ya!' },
    { icon: '💛', text: 'Geser ke tempat lain ya!' }
  ];
  const PLAYER_PRESETS = [
    { avatar: '🐶', defaultName: 'Pemain 1', color: '#29A8FF' },
    { avatar: '🐱', defaultName: 'Pemain 2', color: '#FF9424' },
    { avatar: '🐰', defaultName: 'Pemain 3', color: '#2FD46A' },
    { avatar: '🐼', defaultName: 'Pemain 4', color: '#9C5CFF' }
  ];

  /* ==========================================================
     PERSISTENT STATE
  ========================================================== */
  const defaultState = {
    unlockedMaxLevel: 1,
    teacherUnlockAll: false,
    difficulty: 'lumayan', // 'mudah' | 'lumayan' | 'susah'
    coins: 0,
    completed: {},       // { [animalId]: { stars: 3, clears: 1 } }
    earnedBadges: [],
    ownedStickers: [],
    animalStickers: {},
    audioMode: 'music_narrator'
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('kertas_ria_puzzle_hewan_v1');
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        ...defaultState,
        ...parsed,
        difficulty: DIFFICULTIES[parsed.difficulty] ? parsed.difficulty : 'lumayan',
        completed: parsed.completed || {},
        earnedBadges: parsed.earnedBadges || [],
        ownedStickers: parsed.ownedStickers || [],
        animalStickers: parsed.animalStickers || {}
      };
    } catch (_) {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function getTotalStars() {
    return Object.values(state.completed).reduce((sum, item) => sum + (item.stars || 0), 0);
  }

  function getCompletedIds() {
    return Object.keys(state.completed);
  }

  function isLevelUnlocked(levelNum) {
    return state.teacherUnlockAll || levelNum <= state.unlockedMaxLevel;
  }

  function getDifficultyObj() {
    return DIFFICULTIES[state.difficulty] || DIFFICULTIES.mudah;
  }

  /* ==========================================================
     DOM REFERENCES
  ========================================================== */
  const screens = {
    home: document.getElementById('screen-home'),
    levels: document.getElementById('screen-levels'),
    game: document.getElementById('screen-game'),
    mpSetup: document.getElementById('screen-mp-setup'),
    mpSplit: document.getElementById('screen-mp-split'),
    album: document.getElementById('screen-album')
  };

  const elLevelsGrid = document.getElementById('levels-grid');
  const elLevelsDiffHint = document.getElementById('levels-diff-hint');
  const elHabitatBackdrop = document.getElementById('habitat-backdrop');
  const elSlotsSvg = document.getElementById('board-slots-svg');
  const elPlacedSvg = document.getElementById('board-placed-svg');
  const elBoardEffects = document.getElementById('board-effects');
  const elPieceTray = document.getElementById('piece-tray');
  const elDragLayer = document.getElementById('drag-layer');
  const elHintHand = document.getElementById('hint-hand');
  const elSpeechToast = document.getElementById('speech-toast');
  const elToastIcon = document.getElementById('speech-toast-icon');
  const elToastText = document.getElementById('speech-toast-text');

  const elHudLevel = document.getElementById('hud-level-badge');
  const elHudDots = document.getElementById('hud-progress-dots');
  const elHudAnimalName = document.getElementById('hud-animal-name');
  const elHudDiffBadge = document.getElementById('hud-diff-badge');
  const elHudMpTurnPill = document.getElementById('hud-mp-turn-pill');
  const elHudMpPlayerTag = document.getElementById('hud-mp-player-tag');
  const elHudMpTimer = document.getElementById('hud-mp-timer');

  const elOverlayWin = document.getElementById('overlay-win');
  const elWinAnimalStage = document.getElementById('win-animal-stage');
  const elWinTitle = document.getElementById('win-animal-title');
  const elWinFact = document.getElementById('win-animal-fact');
  const elWinCoins = document.getElementById('win-coins-earned');
  const elWinNewBadge = document.getElementById('win-new-badge');
  const elWinNewBadgeIcon = document.getElementById('win-new-badge-icon');
  const elWinNewBadgeName = document.getElementById('win-new-badge-name');

  // Multiplayer DOM
  const elMpPlayersCountGroup = document.getElementById('mp-players-count-group');
  const elMpPlayerBadges = document.getElementById('mp-player-badges');
  const elMpDiffSummary = document.getElementById('mp-diff-summary');
  const elMpDragLayer = document.getElementById('mp-drag-layer');
  const elSplitTimer = document.getElementById('split-race-timer');
  const elSplitRoundLabel = document.getElementById('split-round-label');
  const elSplitAnimalLabel = document.getElementById('split-animal-label');

  const elOverlayMpTurn = document.getElementById('overlay-mp-turn');
  const elOverlayMpRound = document.getElementById('overlay-mp-round');
  const elOverlayMpFinal = document.getElementById('overlay-mp-final');

  // Album DOM
  const elAlbumAnimalsGrid = document.getElementById('album-animals-grid');
  const elAlbumBadgesGrid = document.getElementById('album-badges-grid');
  const elOverlayShowcase = document.getElementById('overlay-showcase');
  const elShowcaseStage = document.getElementById('showcase-animal-stage');
  const elShowcaseSticker = document.getElementById('showcase-sticker-layer');
  const elShowcaseName = document.getElementById('showcase-name');
  const elShowcaseFact = document.getElementById('showcase-fact');
  const elStickerButtons = document.getElementById('sticker-buttons');

  const elRotateOverlay = document.getElementById('rotate-overlay');

  /* ==========================================================
     RUNTIME SESSION VARIABLES
  ========================================================== */
  let currentScreen = 'home';
  let previousScreenBeforeAlbum = 'home';
  let activeCategory = 'all';

  // Solo / Single-Board session
  let currentAnimal = null;
  let currentPieces = [];
  let placedPartIds = new Set();
  let isLevelWon = false;
  let idleHintTimer = null;
  let hintAnimTimeout = null;
  let toastTimer = null;
  let activeShowcaseAnimal = null;
  let rotateDismissed = false;

  // Multi-pointer active drags map: pointerId -> dragState (enables simultaneous 2P touch!)
  const activeDrags = new Map();

  // Multiplayer configuration & match state
  const mpConfig = {
    mode: 'split', // 'split' (2P simultaneous) | 'turns' (2-4P turn-based)
    playerCount: 2,
    rounds: 3,
    playerNames: ['Pemain 1', 'Pemain 2', 'Pemain 3', 'Pemain 4']
  };

  let mpMatch = null; // Active multiplayer match object
  let mpTimerInterval = null;

  /* ==========================================================
     SCREEN NAVIGATION, DIFFICULTY SYNC & HUD
  ========================================================== */
  function showScreen(name) {
    stopHint();
    stopMpTimer();
    clearAllActiveDrags();
    AUDIO.stopSpeech();
    Object.entries(screens).forEach(([k, el]) => {
      el.classList.toggle('active', k === name);
    });
    currentScreen = name;
    updateGlobalStats();

    if (name === 'levels') {
      renderLevelsGrid();
    } else if (name === 'album') {
      renderAlbum();
    } else if (name === 'mpSetup') {
      renderMpSetupPlayers();
    }
  }

  function setDifficulty(diffId) {
    if (!DIFFICULTIES[diffId]) return;
    state.difficulty = diffId;
    saveState();
    syncDifficultyUI();
    if (currentScreen === 'levels') {
      renderLevelsGrid();
    }
  }

  function syncDifficultyUI() {
    const diff = getDifficultyObj();
    document.querySelectorAll('.diff-pill').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.diff === diff.id);
    });
    if (elLevelsDiffHint) {
      elLevelsDiffHint.textContent = `${diff.emoji} ${diff.label}: ${diff.desc}`;
    }
    if (elMpDiffSummary) {
      elMpDiffSummary.textContent = `${diff.emoji} ${diff.label}: ${diff.desc}`;
    }
    screens.game.dataset.diff = diff.id;
    screens.mpSplit.dataset.diff = diff.id;
  }

  function updateGlobalStats() {
    const coins = state.coins;
    const stars = getTotalStars();
    document.querySelectorAll('.stat-coins').forEach(el => { el.textContent = coins; });
    document.querySelectorAll('.stat-stars').forEach(el => { el.textContent = stars; });

    const mode = AUDIO.getMode();
    document.querySelectorAll('.audio-mode-icon').forEach(el => { el.textContent = mode.icon; });
    document.querySelectorAll('.btn-audio-mode').forEach(btn => {
      btn.title = `Mode Audio: ${mode.label}`;
    });

    const unlockIcon = document.getElementById('unlock-all-icon');
    if (unlockIcon) {
      unlockIcon.textContent = state.teacherUnlockAll ? '🌟' : '🔓';
    }
    syncDifficultyUI();
  }

  function showToast(icon, text, duration = 1800) {
    clearTimeout(toastTimer);
    elToastIcon.textContent = icon;
    elToastText.textContent = text;
    elSpeechToast.classList.remove('hidden');
    elSpeechToast.style.animation = 'none';
    void elSpeechToast.offsetWidth;
    elSpeechToast.style.animation = '';
    toastTimer = setTimeout(() => {
      elSpeechToast.classList.add('hidden');
    }, duration);
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  /* ==========================================================
     HOME MASCOTS
  ========================================================== */
  function initHomeMascots() {
    const leftMascot = document.getElementById('home-animal-left');
    const rightMascot = document.getElementById('home-animal-right');
    const sapi = ANIMALS.find(a => a.id === 'sapi');
    const singa = ANIMALS.find(a => a.id === 'singa');

    if (leftMascot && sapi) {
      leftMascot.innerHTML = renderFullAnimalSVG(sapi, true);
      leftMascot.addEventListener('click', () => {
        AUDIO.unlock();
        AUDIO.playAnimalSound(sapi.soundType);
        AUDIO.speak(`${sapi.name}! ${sapi.onomatopoeia}`);
        leftMascot.style.transform = 'scale(1.16) rotate(-5deg)';
        setTimeout(() => { leftMascot.style.transform = ''; }, 320);
      });
    }

    if (rightMascot && singa) {
      rightMascot.innerHTML = renderFullAnimalSVG(singa, true);
      rightMascot.addEventListener('click', () => {
        AUDIO.unlock();
        AUDIO.playAnimalSound(singa.soundType);
        AUDIO.speak(`${singa.name}! ${singa.onomatopoeia}`);
        rightMascot.style.transform = 'scale(1.16) rotate(5deg)';
        setTimeout(() => { rightMascot.style.transform = ''; }, 320);
      });
    }
  }

  /* ==========================================================
     LEVEL MAP (DYNAMICALLY SHOWS PIECE COUNT PER DIFFICULTY)
  ========================================================== */
  function renderLevelsGrid() {
    const filtered = activeCategory === 'all'
      ? ANIMALS
      : ANIMALS.filter(a => a.category === activeCategory);

    elLevelsGrid.innerHTML = '';
    elLevelsGrid.classList.toggle('grid-compact', filtered.length <= 5);

    filtered.forEach(animal => {
      const unlocked = isLevelUnlocked(animal.level);
      const comp = state.completed[animal.id];
      const starsEarned = comp ? comp.stars : 0;
      const countForDiff = getPieceCount(animal, state.difficulty);

      const card = document.createElement('button');
      card.type = 'button';
      card.className = `level-card${unlocked ? '' : ' locked'}`;
      card.dataset.cat = animal.category;
      card.setAttribute('role', 'listitem');
      card.setAttribute('aria-label', `Level ${animal.level} ${animal.name}, ${countForDiff} potongan`);

      card.innerHTML = `
        <div class="level-card-head">
          <span class="level-num-badge">${animal.level}</span>
          <span class="level-pieces-tag">🧩 ${countForDiff}</span>
        </div>
        <div class="level-thumb">${renderFullAnimalSVG(animal, false)}</div>
        <div class="level-name">${unlocked ? animal.name : '???'}</div>
        <div class="level-stars">
          ${[1, 2, 3].map(s => `<span class="${s <= starsEarned ? 'star-on' : 'star-off'}">⭐</span>`).join('')}
        </div>
        ${unlocked ? '' : '<div class="level-lock-overlay" aria-hidden="true">🔒</div>'}
      `;

      card.addEventListener('click', () => {
        AUDIO.unlock();
        if (!unlocked) {
          AUDIO.playWrong();
          card.style.animation = 'wrongWiggle 0.45s ease';
          setTimeout(() => { card.style.animation = ''; }, 460);
          AUDIO.speak('Ayo selesaikan level sebelumnya dulu ya!');
          return;
        }
        AUDIO.playClick();
        mpMatch = null;
        startSoloLevel(animal.level);
      });

      elLevelsGrid.appendChild(card);
    });
  }

  /* ==========================================================
     SINGLE-BOARD PUZZLE LAUNCHER (SOLO & TURN-BASED MP)
  ========================================================== */
  function startSoloLevel(levelNum) {
    mpMatch = null;
    elHudMpTurnPill.classList.add('hidden');
    document.getElementById('btn-game-replay').classList.remove('hidden');
    document.getElementById('btn-game-hint').classList.remove('hidden');
    setupSingleBoardPuzzle(levelNum, false);
  }

  function setupSingleBoardPuzzle(levelNum, isTurnMp) {
    const animal = ANIMALS.find(a => a.level === levelNum) || ANIMALS[0];
    const diff = getDifficultyObj();

    currentAnimal = animal;
    currentPieces = getPuzzlePieces(animal, diff.id);
    placedPartIds = new Set();
    isLevelWon = false;
    clearAllActiveDrags();

    elOverlayWin.classList.add('hidden');
    elPlacedSvg.classList.remove('animal-celebrate');

    screens.game.dataset.habitat = animal.category;
    screens.game.dataset.diff = diff.id;
    elHabitatBackdrop.innerHTML = HABITATS[animal.category] || HABITATS.ternak;

    elHudLevel.textContent = animal.level;
    elHudAnimalName.textContent = animal.name;
    elHudDiffBadge.textContent = `${diff.emoji} ${diff.shortLabel}`;
    renderProgressDots();

    renderSlotsInto(elSlotsSvg, currentPieces);
    elPlacedSvg.innerHTML = '';
    elBoardEffects.innerHTML = '';

    renderTrayInto(elPieceTray, currentPieces, (e, part, card) => {
      beginDrag(e, {
        part,
        cardEl: card,
        slotsSvg: elSlotsSvg,
        placedSvg: elPlacedSvg,
        effectsEl: elBoardEffects,
        dragLayer: elDragLayer,
        placedSet: placedPartIds,
        allPieces: currentPieces,
        laneIndex: null,
        onSnap: (p, c, target) => handleSingleBoardSnap(p, c, target, isTurnMp),
        onWrongBoardDrop: () => {
          AUDIO.playWrong();
          const phrase = RETRY_PHRASES[Math.floor(Math.random() * RETRY_PHRASES.length)];
          showToast(phrase.icon, phrase.text, 1500);
          if (!isTurnMp) AUDIO.speak(phrase.text);
        }
      });
    }, false);

    showScreen('game');

    if (!isTurnMp) {
      setTimeout(() => {
        if (currentScreen === 'game' && !mpMatch && currentAnimal && currentAnimal.id === animal.id) {
          AUDIO.speak(`Ayo susun puzzle ${animal.name}!`);
          resetIdleHintTimer();
        }
      }, 360);
    }
  }

  function renderProgressDots() {
    if (!currentPieces.length) return;
    // For high piece counts (6-12), show compact count badge + dots up to 6
    if (currentPieces.length > 6) {
      elHudDots.innerHTML = `<span style="font-size:1rem;font-weight:800;color:#544663;">🧩 ${placedPartIds.size}/${currentPieces.length}</span>`;
    } else {
      elHudDots.innerHTML = currentPieces
        .map(p => `<span class="hud-dot${placedPartIds.has(p.id) ? ' done' : ''}"></span>`)
        .join('');
    }
  }

  function renderSlotsInto(svgEl, pieces) {
    const sorted = [...pieces].sort((a, b) => a.z - b.z);
    svgEl.innerHTML = sorted.map(part => `
      <g class="slot-group" data-slot-id="${part.id}">
        <g class="slot-fill" filter="url(#slot-inset)">${renderPartInner(part)}</g>
        <path class="slot-outline" d="${part.outlinePath}" />
      </g>
    `).join('');
  }

  function renderPlacedInto(svgEl, pieces, placedSet, justPlacedId = null) {
    const sorted = [...pieces]
      .filter(p => placedSet.has(p.id))
      .sort((a, b) => a.z - b.z);

    svgEl.innerHTML = sorted.map(part => {
      const filterAttr = part.isJigsaw ? '' : ' filter="url(#paper-cutout-border)"';
      return `<g class="placed-piece${part.id === justPlacedId ? ' just-placed' : ''}" data-placed-id="${part.id}"${filterAttr}>
        ${renderPartInner(part)}
      </g>`;
    }).join('');
  }

  function renderTrayInto(trayEl, pieces, onPointerDown, isSplit) {
    trayEl.innerHTML = '';
    const count = pieces.length;
    trayEl.className = isSplit ? `mp-tray mp-tray-${count}` : `piece-tray tray-${count}`;

    const shuffled = shuffleArray(pieces);
    shuffled.forEach(part => {
      const card = document.createElement('div');
      card.className = 'tray-piece-card';
      card.dataset.partId = part.id;
      card.setAttribute('aria-label', `Potongan ${part.label}`);
      card.innerHTML = renderPartSVG(part, 14);
      card.addEventListener('pointerdown', (e) => onPointerDown(e, part, card));
      trayEl.appendChild(card);
    });
  }

  /* ==========================================================
     COORDINATE MAPPING & MULTI-POINTER DRAG ENGINE
  ========================================================== */
  function getSvgTransform(svgEl) {
    const rect = svgEl.getBoundingClientRect();
    const scale = Math.min(rect.width / 400, rect.height / 320);
    const offsetX = rect.left + (rect.width - 400 * scale) / 2;
    const offsetY = rect.top + (rect.height - 320 * scale) / 2;
    return { rect, scale, offsetX, offsetY };
  }

  function getPartScreenCenter(svgEl, part) {
    const { scale, offsetX, offsetY } = getSvgTransform(svgEl);
    const [bx, by, bw, bh] = part.bbox;
    const cx = part.targetCenter ? part.targetCenter[0] : bx + bw / 2;
    const cy = part.targetCenter ? part.targetCenter[1] : by + bh / 2;
    return {
      x: offsetX + cx * scale,
      y: offsetY + cy * scale,
      scale
    };
  }

  function clearAllActiveDrags() {
    activeDrags.forEach(d => {
      if (d.ghost) d.ghost.remove();
      if (d.cardEl) d.cardEl.classList.remove('dragging-source');
    });
    activeDrags.clear();
    elDragLayer.innerHTML = '';
    elMpDragLayer.innerHTML = '';
  }

  function beginDrag(e, opts) {
    const { part, cardEl, slotsSvg, dragLayer, placedSet, laneIndex } = opts;
    if (placedSet.has(part.id)) return;
    if (laneIndex === null && isLevelWon) return;
    if (laneIndex !== null && mpMatch && mpMatch.splitRoundOver) return;
    if (cardEl.classList.contains('dragging-source')) return;

    e.preventDefault();
    AUDIO.unlock();
    if (laneIndex === null) stopHint();
    AUDIO.playPickup();

    const { scale } = getSvgTransform(slotsSvg);
    const pad = 14;
    const { vx, vy, vw, vh } = getPartViewBox(part, pad);
    const [bx, by, bw, bh] = part.bbox;
    const cx = part.targetCenter ? part.targetCenter[0] : bx + bw / 2;
    const cy = part.targetCenter ? part.targetCenter[1] : by + bh / 2;

    const ghostW = vw * scale;
    const ghostH = vh * scale;
    const centerRatioX = (cx - vx) / vw;
    const centerRatioY = (cy - vy) / vh;

    const ghost = document.createElement('div');
    ghost.className = 'drag-ghost';
    ghost.style.width = `${ghostW}px`;
    ghost.style.height = `${ghostH}px`;
    ghost.innerHTML = renderPartSVG(part, pad);
    dragLayer.appendChild(ghost);

    cardEl.classList.add('dragging-source');

    const dragState = {
      ...opts,
      pointerId: e.pointerId,
      ghost,
      ghostW,
      ghostH,
      centerRatioX,
      centerRatioY,
      hoveringTarget: false
    };

    activeDrags.set(e.pointerId, dragState);
    positionDragGhost(dragState, e.clientX, e.clientY, 1.07);
  }

  function positionDragGhost(drag, clientX, clientY, zoom = 1.06) {
    const left = clientX - drag.ghostW * drag.centerRatioX;
    const top = clientY - drag.ghostH * drag.centerRatioY;
    drag.ghost.style.left = `${left}px`;
    drag.ghost.style.top = `${top}px`;
    drag.ghost.style.transform = `scale(${zoom})`;
  }

  function handleGlobalPointerMove(e) {
    const drag = activeDrags.get(e.pointerId);
    if (!drag) return;
    e.preventDefault();

    const diff = getDifficultyObj();
    const target = getPartScreenCenter(drag.slotsSvg, drag.part);
    const dist = Math.hypot(e.clientX - target.x, e.clientY - target.y);
    const baseRadius = drag.part.isJigsaw ? 72 : 95;
    const snapRadius = Math.max(46, baseRadius * target.scale * diff.snapMult);
    const isNear = dist <= snapRadius;

    if (isNear) {
      const pullX = e.clientX + (target.x - e.clientX) * 0.35;
      const pullY = e.clientY + (target.y - e.clientY) * 0.35;
      positionDragGhost(drag, pullX, pullY, 1.02);
    } else {
      positionDragGhost(drag, e.clientX, e.clientY, 1.07);
    }

    if (isNear !== drag.hoveringTarget) {
      drag.hoveringTarget = isNear;
      const slotEl = drag.slotsSvg.querySelector(`[data-slot-id="${drag.part.id}"]`);
      if (slotEl) slotEl.classList.toggle('slot-hover', isNear);
    }
  }

  function handleGlobalPointerUp(e) {
    const drag = activeDrags.get(e.pointerId);
    if (!drag) return;
    activeDrags.delete(e.pointerId);

    const slotEl = drag.slotsSvg.querySelector(`[data-slot-id="${drag.part.id}"]`);
    if (slotEl) slotEl.classList.remove('slot-hover');

    const diff = getDifficultyObj();
    const target = getPartScreenCenter(drag.slotsSvg, drag.part);
    const dist = Math.hypot(e.clientX - target.x, e.clientY - target.y);
    const baseRadius = drag.part.isJigsaw ? 76 : 100;
    const snapRadius = Math.max(50, baseRadius * target.scale * diff.snapMult);

    if (dist <= snapRadius) {
      drag.ghost.remove();
      drag.onSnap(drag.part, drag.cardEl, target);
    } else {
      const boardRect = drag.slotsSvg.getBoundingClientRect();
      const droppedOnBoard =
        e.clientX >= boardRect.left - 18 &&
        e.clientX <= boardRect.right + 18 &&
        e.clientY >= boardRect.top - 18 &&
        e.clientY <= boardRect.bottom + 18;

      const cardRect = drag.cardEl.getBoundingClientRect();
      const backX = cardRect.left + cardRect.width / 2 - drag.ghostW * drag.centerRatioX;
      const backY = cardRect.top + cardRect.height / 2 - drag.ghostH * drag.centerRatioY;

      drag.ghost.classList.add('snap-return');
      drag.ghost.style.left = `${backX}px`;
      drag.ghost.style.top = `${backY}px`;
      drag.ghost.style.transform = 'scale(0.75)';

      if (droppedOnBoard && drag.onWrongBoardDrop) {
        drag.onWrongBoardDrop();
      }

      setTimeout(() => {
        drag.ghost.remove();
        drag.cardEl.classList.remove('dragging-source');
        if (droppedOnBoard) {
          drag.cardEl.classList.add('wrong-wiggle');
          setTimeout(() => drag.cardEl.classList.remove('wrong-wiggle'), 480);
        }
        if (drag.laneIndex === null && !mpMatch) resetIdleHintTimer();
      }, 290);
    }
  }

  window.addEventListener('pointermove', handleGlobalPointerMove, { passive: false });
  window.addEventListener('pointerup', handleGlobalPointerUp);
  window.addEventListener('pointercancel', handleGlobalPointerUp);

  /* ==========================================================
     SINGLE-BOARD SNAP HANDLER (SOLO & TURN-BASED MP)
  ========================================================== */
  function handleSingleBoardSnap(part, cardEl, targetScreen, isTurnMp) {
    placedPartIds.add(part.id);
    cardEl.classList.remove('dragging-source');
    cardEl.classList.add('placed-done');

    const slotEl = elSlotsSvg.querySelector(`[data-slot-id="${part.id}"]`);
    if (slotEl) slotEl.classList.add('slot-filled');

    renderPlacedInto(elPlacedSvg, currentPieces, placedPartIds, part.id);
    renderProgressDots();
    spawnSparklesInto(elBoardEffects, targetScreen.x, targetScreen.y);
    AUDIO.playSnap();

    if (placedPartIds.size >= currentPieces.length) {
      if (isTurnMp && mpMatch) {
        handleTurnMpPlayerFinish();
      } else {
        handleSoloWin();
      }
    } else if (!isTurnMp) {
      const praise = PRAISE_PHRASES[Math.floor(Math.random() * PRAISE_PHRASES.length)];
      showToast(praise.icon, praise.text, 1400);
      AUDIO.speak(praise.text);
      resetIdleHintTimer();
    }
  }

  function spawnSparklesInto(effectsEl, screenX, screenY) {
    const boardRect = effectsEl.getBoundingClientRect();
    const localX = screenX - boardRect.left;
    const localY = screenY - boardRect.top;
    const icons = ['⭐', '✨', '🌟', '💛', '🎉'];

    for (let i = 0; i < 7; i++) {
      const sp = document.createElement('span');
      sp.className = 'sparkle-star';
      sp.textContent = icons[i % icons.length];
      const angle = (Math.PI * 2 * i) / 7 + (Math.random() - 0.5) * 0.4;
      const dist = 42 + Math.random() * 48;
      sp.style.left = `${localX}px`;
      sp.style.top = `${localY}px`;
      sp.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      sp.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
      effectsEl.appendChild(sp);
      setTimeout(() => sp.remove(), 780);
    }
  }

  /* ==========================================================
     AUTO-HINT SYSTEM (SOLO MODE)
  ========================================================== */
  function resetIdleHintTimer() {
    clearTimeout(idleHintTimer);
    if (isLevelWon || currentScreen !== 'game' || mpMatch) return;
    const diff = getDifficultyObj();
    if (!diff.autoHintMs) return; // Disabled automatically on "Susah Banget" (manual button still works!)

    idleHintTimer = setTimeout(() => {
      if (!isLevelWon && activeDrags.size === 0 && currentScreen === 'game' && !mpMatch) {
        triggerHint(false);
      }
    }, diff.autoHintMs);
  }

  function stopHint() {
    clearTimeout(idleHintTimer);
    clearTimeout(hintAnimTimeout);
    elHintHand.classList.add('hidden');
    elSlotsSvg.querySelectorAll('.slot-hint').forEach(el => el.classList.remove('slot-hint'));
    elPieceTray.querySelectorAll('.hint-highlight').forEach(el => el.classList.remove('hint-highlight'));
  }

  function triggerHint(fromButton = false) {
    if (!currentAnimal || isLevelWon || activeDrags.size > 0) return;
    stopHint();

    const remaining = currentPieces.find(p => !placedPartIds.has(p.id));
    if (!remaining) return;

    const cardEl = elPieceTray.querySelector(`[data-part-id="${remaining.id}"]`);
    const slotEl = elSlotsSvg.querySelector(`[data-slot-id="${remaining.id}"]`);
    if (!cardEl || !slotEl) return;

    cardEl.classList.add('hint-highlight');
    slotEl.classList.add('slot-hint');

    if (fromButton) {
      AUDIO.playClick();
      AUDIO.speak(`Geser ${remaining.label} ke sini ya!`);
    }

    const cardRect = cardEl.getBoundingClientRect();
    const startX = cardRect.left + cardRect.width / 2 - 20;
    const startY = cardRect.top + cardRect.height / 2 - 15;
    const target = getPartScreenCenter(elSlotsSvg, remaining);
    const endX = target.x - 20;
    const endY = target.y - 15;

    elHintHand.classList.remove('hidden');
    elHintHand.style.transition = 'none';
    elHintHand.style.transform = `translate(${startX}px, ${startY}px)`;
    elHintHand.style.opacity = '1';

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        elHintHand.style.transition = 'transform 1.2s cubic-bezier(0.45, 0.05, 0.55, 0.95), opacity 0.25s ease';
        elHintHand.style.transform = `translate(${endX}px, ${endY}px)`;
      });
    });

    hintAnimTimeout = setTimeout(() => {
      elHintHand.style.opacity = '0';
      setTimeout(() => {
        elHintHand.classList.add('hidden');
        slotEl.classList.remove('slot-hint');
        cardEl.classList.remove('hint-highlight');
        resetIdleHintTimer();
      }, 300);
    }, 1700);
  }

  /* ==========================================================
     SOLO VICTORY CELEBRATION & COMBINED REWARDS
  ========================================================== */
  function handleSoloWin() {
    isLevelWon = true;
    stopHint();

    const animal = currentAnimal;
    const diff = getDifficultyObj();
    const isFirstClear = !state.completed[animal.id];
    const coinsEarned = (isFirstClear ? 15 : 10) + diff.coinBonus;

    state.coins += coinsEarned;
    state.completed[animal.id] = {
      stars: 3,
      clears: (state.completed[animal.id]?.clears || 0) + 1
    };

    if (animal.level >= state.unlockedMaxLevel && animal.level < ANIMALS.length) {
      state.unlockedMaxLevel = animal.level + 1;
    }

    const completedIds = getCompletedIds();
    let newlyEarnedBadge = null;
    BADGES.forEach(badge => {
      if (!state.earnedBadges.includes(badge.id)) {
        if (badge.check(completedIds).done) {
          state.earnedBadges.push(badge.id);
          if (!newlyEarnedBadge) newlyEarnedBadge = badge;
        }
      }
    });

    saveState();
    updateGlobalStats();

    elPlacedSvg.classList.add('animal-celebrate');
    launchConfetti(110);
    AUDIO.playVictoryFanfare();
    showToast('🎉', `${animal.name}! ${animal.onomatopoeia}`, 2400);

    setTimeout(() => AUDIO.playAnimalSound(animal.soundType), 520);
    setTimeout(() => openWinModal(animal, coinsEarned, newlyEarnedBadge), 1200);
  }

  function openWinModal(animal, coinsEarned, newBadge) {
    elWinAnimalStage.innerHTML = renderFullAnimalSVG(animal, true);
    elWinTitle.textContent = `${animal.name.toUpperCase()}!`;
    elWinFact.textContent = animal.fact;
    elWinCoins.textContent = coinsEarned;

    if (newBadge) {
      elWinNewBadge.classList.remove('hidden');
      elWinNewBadgeIcon.textContent = newBadge.icon;
      elWinNewBadgeName.textContent = newBadge.title;
    } else {
      elWinNewBadge.classList.add('hidden');
    }

    const nextBtn = document.getElementById('btn-win-next');
    nextBtn.innerHTML = animal.level >= ANIMALS.length
      ? '<span>ALBUM</span><span class="next-arrow">🏆</span>'
      : '<span>LANJUT</span><span class="next-arrow">➡</span>';

    const stars = elOverlayWin.querySelectorAll('.win-star');
    stars.forEach(s => s.classList.remove('pop'));
    elOverlayWin.classList.remove('hidden');

    stars.forEach((s, i) => {
      setTimeout(() => {
        s.classList.add('pop');
        AUDIO.playCoin();
      }, 180 + i * 240);
    });

    setTimeout(() => AUDIO.speak(animal.narrationComplete), 500);
  }

  /* ==========================================================
     MULTIPLAYER SETUP & MATCH ORCHESTRATION
  ========================================================== */
  function renderMpSetupPlayers() {
    const count = mpConfig.mode === 'split' ? 2 : mpConfig.playerCount;
    elMpPlayersCountGroup.classList.toggle('hidden', mpConfig.mode === 'split');
    elMpPlayerBadges.innerHTML = '';

    for (let i = 0; i < count; i++) {
      const preset = PLAYER_PRESETS[i];
      const div = document.createElement('div');
      div.className = 'mp-player-input-card';
      div.style.setProperty('--p-color', preset.color);
      div.innerHTML = `
        <span class="p-emo">${preset.avatar}</span>
        <input type="text" maxlength="14" value="${mpConfig.playerNames[i] || preset.defaultName}" aria-label="Nama Pemain ${i + 1}" />
      `;
      const input = div.querySelector('input');
      input.addEventListener('input', () => {
        mpConfig.playerNames[i] = input.value.trim() || preset.defaultName;
      });
      elMpPlayerBadges.appendChild(div);
    }
    syncDifficultyUI();
  }

  function pickMatchAnimals(roundsCount) {
    // Select distinct animals spread progressively across levels 1-10
    const pool = shuffleArray(ANIMALS).slice(0, roundsCount);
    return pool.sort((a, b) => a.level - b.level);
  }

  function startMultiplayerMatch() {
    AUDIO.unlock();
    AUDIO.playClick();

    const pCount = mpConfig.mode === 'split' ? 2 : mpConfig.playerCount;
    const players = [];
    for (let i = 0; i < pCount; i++) {
      const preset = PLAYER_PRESETS[i];
      players.push({
        index: i,
        avatar: preset.avatar,
        name: mpConfig.playerNames[i] || preset.defaultName,
        color: preset.color,
        points: 0
      });
    }

    mpMatch = {
      mode: mpConfig.mode,
      difficulty: state.difficulty,
      roundsTotal: mpConfig.rounds,
      roundIndex: 0,
      animals: pickMatchAnimals(mpConfig.rounds),
      players,
      // Turn-based runtime
      turnPlayerIndex: 0,
      turnResults: [],
      // Split-screen runtime
      splitLanes: [],
      splitRoundOver: false,
      roundStartTime: 0
    };

    startMpRound();
  }

  function startMpRound() {
    if (!mpMatch) return;
    elOverlayMpRound.classList.add('hidden');
    elOverlayMpFinal.classList.add('hidden');
    elOverlayMpTurn.classList.add('hidden');

    if (mpMatch.mode === 'split') {
      startSplitScreenRound();
    } else {
      mpMatch.turnPlayerIndex = 0;
      mpMatch.turnResults = [];
      promptNextTurnPlayer();
    }
  }

  function stopMpTimer() {
    if (mpTimerInterval) {
      clearInterval(mpTimerInterval);
      mpTimerInterval = null;
    }
  }

  /* --- MODE A: SPLIT-SCREEN 2P SIMULTANEOUS RACE --- */
  function startSplitScreenRound() {
    const animal = mpMatch.animals[mpMatch.roundIndex];
    const diff = DIFFICULTIES[mpMatch.difficulty] || DIFFICULTIES.mudah;
    const pieces = getPuzzlePieces(animal, diff.id);

    mpMatch.splitRoundOver = false;
    mpMatch.roundStartTime = performance.now();
    mpMatch.splitLanes = [0, 1].map(idx => ({
      playerIndex: idx,
      pieces,
      placedSet: new Set(),
      finishMs: null
    }));

    // Update top scoreboard & labels
    document.getElementById('split-p1-avatar').textContent = mpMatch.players[0].avatar;
    document.getElementById('split-p1-name').textContent = mpMatch.players[0].name;
    document.getElementById('split-p1-points').textContent = mpMatch.players[0].points;
    document.getElementById('split-p2-avatar').textContent = mpMatch.players[1].avatar;
    document.getElementById('split-p2-name').textContent = mpMatch.players[1].name;
    document.getElementById('split-p2-points').textContent = mpMatch.players[1].points;

    elSplitRoundLabel.textContent = `Ronde ${mpMatch.roundIndex + 1}/${mpMatch.roundsTotal}`;
    elSplitAnimalLabel.textContent = `${diff.emoji} ${animal.name}`;
    elSplitTimer.textContent = '0.0';

    // Update Lane headers, boards & trays
    [0, 1].forEach(laneIdx => {
      const lane = mpMatch.splitLanes[laneIdx];
      const player = mpMatch.players[laneIdx];
      const laneEl = document.getElementById(`mp-lane-${laneIdx}`);
      laneEl.querySelector('.lane-badge').textContent = `${player.avatar} ${player.name}`;
      document.getElementById(`mp-prog-${laneIdx}`).style.width = '0%';
      document.getElementById(`mp-count-${laneIdx}`).textContent = `0/${pieces.length}`;

      const stampEl = document.getElementById(`mp-stamp-${laneIdx}`);
      stampEl.classList.add('hidden');

      const slotsSvg = document.getElementById(`mp-slots-${laneIdx}`);
      const placedSvg = document.getElementById(`mp-placed-${laneIdx}`);
      const effectsEl = document.getElementById(`mp-effects-${laneIdx}`);
      const trayEl = document.getElementById(`mp-tray-${laneIdx}`);

      placedSvg.innerHTML = '';
      placedSvg.classList.remove('animal-celebrate');
      effectsEl.innerHTML = '';
      renderSlotsInto(slotsSvg, pieces);

      renderTrayInto(trayEl, pieces, (e, part, card) => {
        beginDrag(e, {
          part,
          cardEl: card,
          slotsSvg,
          placedSvg,
          effectsEl,
          dragLayer: elMpDragLayer,
          placedSet: lane.placedSet,
          allPieces: pieces,
          laneIndex: laneIdx,
          onSnap: (p, c, target) => handleSplitLaneSnap(laneIdx, p, c, target),
          onWrongBoardDrop: () => AUDIO.playWrong()
        });
      }, true);
    });

    showScreen('mpSplit');

    // Start live race stopwatch
    stopMpTimer();
    mpMatch.roundStartTime = performance.now();
    mpTimerInterval = setInterval(() => {
      if (!mpMatch || mpMatch.splitRoundOver) return;
      const elapsed = (performance.now() - mpMatch.roundStartTime) / 1000;
      elSplitTimer.textContent = elapsed.toFixed(1);
    }, 100);

    AUDIO.speak(`Ronde ${mpMatch.roundIndex + 1}! Siapa cepat menyusun ${animal.name}! Mulai!`);
  }

  function handleSplitLaneSnap(laneIdx, part, cardEl, targetScreen) {
    if (!mpMatch || mpMatch.splitRoundOver) return;
    const lane = mpMatch.splitLanes[laneIdx];
    lane.placedSet.add(part.id);

    cardEl.classList.remove('dragging-source');
    cardEl.classList.add('placed-done');

    const slotsSvg = document.getElementById(`mp-slots-${laneIdx}`);
    const placedSvg = document.getElementById(`mp-placed-${laneIdx}`);
    const effectsEl = document.getElementById(`mp-effects-${laneIdx}`);

    const slotEl = slotsSvg.querySelector(`[data-slot-id="${part.id}"]`);
    if (slotEl) slotEl.classList.add('slot-filled');

    renderPlacedInto(placedSvg, lane.pieces, lane.placedSet, part.id);
    spawnSparklesInto(effectsEl, targetScreen.x, targetScreen.y);
    AUDIO.playSnap();

    const pct = Math.round((lane.placedSet.size / lane.pieces.length) * 100);
    document.getElementById(`mp-prog-${laneIdx}`).style.width = `${pct}%`;
    document.getElementById(`mp-count-${laneIdx}`).textContent = `${lane.placedSet.size}/${lane.pieces.length}`;

    // Check if THIS player finished first!
    if (lane.placedSet.size >= lane.pieces.length) {
      mpMatch.splitRoundOver = true;
      stopMpTimer();
      clearAllActiveDrags();

      const elapsedMs = performance.now() - mpMatch.roundStartTime;
      lane.finishMs = elapsedMs;

      const diff = DIFFICULTIES[mpMatch.difficulty] || DIFFICULTIES.mudah;
      const speedBonus = Math.max(10, Math.round(diff.mpSpeedBonus - (elapsedMs / 1000) * 1.5));
      const winnerPts = 100 + speedBonus;

      const otherIdx = laneIdx === 0 ? 1 : 0;
      const otherLane = mpMatch.splitLanes[otherIdx];
      const otherPts = Math.max(20, otherLane.placedSet.size * 15);

      mpMatch.players[laneIdx].points += winnerPts;
      mpMatch.players[otherIdx].points += otherPts;

      // Update live scoreboard immediately
      document.getElementById('split-p1-points').textContent = mpMatch.players[0].points;
      document.getElementById('split-p2-points').textContent = mpMatch.players[1].points;

      const stampEl = document.getElementById(`mp-stamp-${laneIdx}`);
      stampEl.textContent = `⚡ TERCEPAT! +${winnerPts}`;
      stampEl.classList.remove('hidden');
      placedSvg.classList.add('animal-celebrate');

      const animal = mpMatch.animals[mpMatch.roundIndex];
      launchConfetti(95);
      AUDIO.playVictoryFanfare();
      setTimeout(() => AUDIO.playAnimalSound(animal.soundType), 450);

      const roundRankings = [
        {
          player: mpMatch.players[laneIdx],
          timeLabel: `${(elapsedMs / 1000).toFixed(1)} dtk`,
          ptsEarned: winnerPts,
          isFastest: true
        },
        {
          player: mpMatch.players[otherIdx],
          timeLabel: `${otherLane.placedSet.size}/${otherLane.pieces.length} potong`,
          ptsEarned: otherPts,
          isFastest: false
        }
      ];

      setTimeout(() => showMpRoundResult(animal, roundRankings), 1150);
    }
  }

  /* --- MODE B: TURN-BASED 2-4P TIME ATTACK --- */
  function promptNextTurnPlayer() {
    const animal = mpMatch.animals[mpMatch.roundIndex];
    const player = mpMatch.players[mpMatch.turnPlayerIndex];

    document.getElementById('mp-turn-round-pill').textContent =
      `RONDE ${mpMatch.roundIndex + 1} / ${mpMatch.roundsTotal}`;
    document.getElementById('mp-turn-avatar').textContent = player.avatar;
    document.getElementById('mp-turn-title').textContent = `Giliran ${player.name}!`;
    document.getElementById('mp-turn-desc').innerHTML =
      `Ayo susun puzzle <strong>${animal.name}</strong> secepat mungkin untuk dapat poin tertinggi!`;

    elOverlayMpTurn.classList.remove('hidden');
    AUDIO.speak(`Giliran ${player.name}! Siap menyusun ${animal.name}!`);
  }

  function startCurrentTurnPlayerRace() {
    elOverlayMpTurn.classList.add('hidden');
    const animal = mpMatch.animals[mpMatch.roundIndex];
    const player = mpMatch.players[mpMatch.turnPlayerIndex];

    elHudMpTurnPill.classList.remove('hidden');
    elHudMpPlayerTag.textContent = `${player.avatar} ${player.name}`;
    elHudMpTimer.textContent = '0.0';
    document.getElementById('btn-game-replay').classList.add('hidden');
    document.getElementById('btn-game-hint').classList.add('hidden');

    setupSingleBoardPuzzle(animal.level, true);

    stopMpTimer();
    mpMatch.roundStartTime = performance.now();
    mpTimerInterval = setInterval(() => {
      if (!mpMatch || isLevelWon) return;
      const elapsed = (performance.now() - mpMatch.roundStartTime) / 1000;
      elHudMpTimer.textContent = elapsed.toFixed(1);
    }, 100);
  }

  function handleTurnMpPlayerFinish() {
    isLevelWon = true;
    stopMpTimer();
    const elapsedMs = performance.now() - mpMatch.roundStartTime;
    const player = mpMatch.players[mpMatch.turnPlayerIndex];

    mpMatch.turnResults.push({
      player,
      elapsedMs
    });

    elPlacedSvg.classList.add('animal-celebrate');
    launchConfetti(60);
    AUDIO.playVictoryFanfare();
    showToast('⏱️', `${player.name}: ${(elapsedMs / 1000).toFixed(1)} detik!`, 1800);

    setTimeout(() => {
      if (mpMatch.turnPlayerIndex + 1 < mpMatch.players.length) {
        mpMatch.turnPlayerIndex++;
        promptNextTurnPlayer();
      } else {
        finalizeTurnBasedRound();
      }
    }, 1250);
  }

  function finalizeTurnBasedRound() {
    const animal = mpMatch.animals[mpMatch.roundIndex];
    const diff = DIFFICULTIES[mpMatch.difficulty] || DIFFICULTIES.mudah;

    // Sort fastest first!
    const sorted = [...mpMatch.turnResults].sort((a, b) => a.elapsedMs - b.elapsedMs);
    const basePts = [100, 65, 45, 30];

    const rankings = sorted.map((entry, idx) => {
      const speedBonus = idx === 0 ? Math.max(10, Math.round(diff.mpSpeedBonus - (entry.elapsedMs / 1000) * 1.2)) : 0;
      const ptsEarned = (basePts[idx] || 25) + speedBonus;
      entry.player.points += ptsEarned;
      return {
        player: entry.player,
        timeLabel: `${(entry.elapsedMs / 1000).toFixed(1)} dtk`,
        ptsEarned,
        isFastest: idx === 0
      };
    });

    AUDIO.playAnimalSound(animal.soundType);
    showMpRoundResult(animal, rankings);
  }

  /* --- ROUND RESULT & GRAND PODIUM --- */
  function showMpRoundResult(animal, rankings) {
    const winner = rankings[0];
    document.getElementById('mp-round-badge').textContent =
      `HASIL RONDE ${mpMatch.roundIndex + 1} / ${mpMatch.roundsTotal}`;
    document.getElementById('mp-round-winner-title').textContent =
      `⚡ ${winner.player.name} Tercepat!`;
    document.getElementById('mp-round-animal').innerHTML = renderFullAnimalSVG(animal, true);

    const medals = ['🥇', '🥈', '🥉', '⭐'];
    document.getElementById('mp-round-rankings').innerHTML = rankings.map((r, i) => `
      <div class="mp-rank-row${i === 0 ? ' rank-1' : ''}">
        <div class="mp-rank-left">
          <span>${medals[i] || '⭐'}</span>
          <span>${r.player.avatar}</span>
          <span>${r.player.name}</span>
        </div>
        <div class="mp-rank-right">
          <span class="mp-rank-time">⏱️ ${r.timeLabel}</span>
          <span class="mp-rank-pts">+${r.ptsEarned} Poin</span>
        </div>
      </div>
    `).join('');

    const nextBtn = document.getElementById('btn-mp-next-round');
    const isLastRound = mpMatch.roundIndex + 1 >= mpMatch.roundsTotal;
    nextBtn.innerHTML = isLastRound
      ? '<span>LIHAT JUARA</span><span class="next-arrow">🏆</span>'
      : '<span>RONDE BERIKUTNYA</span><span class="next-arrow">➡</span>';

    elOverlayMpRound.classList.remove('hidden');
    AUDIO.speak(`Horee! ${winner.player.name} paling cepat dan mendapat ${winner.ptsEarned} poin!`);
  }

  function showMpGrandPodium() {
    elOverlayMpRound.classList.add('hidden');
    const standings = [...mpMatch.players].sort((a, b) => b.points - a.points);
    const champ = standings[0];
    const isTie = standings.length > 1 && standings[0].points === standings[1].points;

    // Award bonus family coins for completing a multiplayer match!
    const bonusCoins = 25;
    state.coins += bonusCoins;
    saveState();
    updateGlobalStats();

    document.getElementById('mp-final-winner-title').textContent = isTie
      ? 'SERI! SEMUA HEBAT!'
      : `JUARA: ${champ.name.toUpperCase()}!`;
    document.getElementById('mp-final-subtitle').textContent =
      `Luar biasa cepat! Bonus +${bonusCoins} Koin masuk ke koleksi!`;

    const medals = ['🥇', '🥈', '🥉', '⭐'];
    document.getElementById('mp-final-standings').innerHTML = standings.map((p, i) => `
      <div class="mp-rank-row${i === 0 ? ' rank-1' : ''}">
        <div class="mp-rank-left">
          <span>${medals[i] || '⭐'}</span>
          <span>${p.avatar}</span>
          <span>${p.name}</span>
        </div>
        <div class="mp-rank-right">
          <span class="mp-rank-pts">${p.points} Poin</span>
        </div>
      </div>
    `).join('');

    elOverlayMpFinal.classList.remove('hidden');
    launchConfetti(150);
    AUDIO.playVictoryFanfare();
    AUDIO.speak(isTie
      ? 'Horee! Hasilnya seri! Kalian semua hebat dan cepat sekali!'
      : `Horee! Selamat untuk ${champ.name} menjadi juara dengan ${champ.points} poin!`);
  }

  /* ==========================================================
     ANIMAL ALBUM, STICKER SHOP & BADGES
  ========================================================== */
  function renderAlbum() {
    const completedIds = getCompletedIds();

    elAlbumAnimalsGrid.innerHTML = '';
    ANIMALS.forEach(animal => {
      const owned = completedIds.includes(animal.id);
      const stickerId = state.animalStickers[animal.id];
      const stickerObj = STICKERS.find(s => s.id === stickerId);

      const card = document.createElement('button');
      card.type = 'button';
      card.className = `album-card${owned ? '' : ' locked'}`;
      card.innerHTML = `
        <div class="album-card-art">
          ${renderFullAnimalSVG(animal, false)}
          ${owned && stickerObj ? `<span class="album-sticker-mini">${stickerObj.emoji}</span>` : ''}
        </div>
        <div class="album-card-name">${owned ? animal.name : '???'}</div>
      `;

      card.addEventListener('click', () => {
        AUDIO.unlock();
        if (!owned) {
          AUDIO.playWrong();
          AUDIO.speak(`Selesaikan puzzle level ${animal.level} untuk membuka hewan ini!`);
          return;
        }
        AUDIO.playClick();
        openShowcaseModal(animal);
      });

      elAlbumAnimalsGrid.appendChild(card);
    });

    elAlbumBadgesGrid.innerHTML = '';
    BADGES.forEach(badge => {
      const prog = badge.check(completedIds);
      const earned = prog.done || state.earnedBadges.includes(badge.id);
      const pct = Math.round((prog.cur / prog.max) * 100);

      const card = document.createElement('div');
      card.className = `badge-card${earned ? '' : ' locked'}`;
      card.innerHTML = `
        <div class="badge-medal-disc">${badge.icon}</div>
        <div class="badge-info">
          <h3 class="badge-title">${badge.title}</h3>
          <p class="badge-desc">${badge.desc}</p>
          <div class="badge-bar">
            <div class="badge-bar-fill" style="width: ${pct}%"></div>
          </div>
        </div>
      `;
      elAlbumBadgesGrid.appendChild(card);
    });
  }

  function openShowcaseModal(animal) {
    activeShowcaseAnimal = animal;
    elShowcaseStage.innerHTML = renderFullAnimalSVG(animal, true);
    elShowcaseName.textContent = animal.name;
    elShowcaseFact.textContent = animal.fact;
    updateShowcaseStickerDisplay();
    renderStickerShopButtons();
    elOverlayShowcase.classList.remove('hidden');

    AUDIO.playAnimalSound(animal.soundType);
    setTimeout(() => AUDIO.speak(`${animal.name}! ${animal.fact}`), 550);
  }

  function updateShowcaseStickerDisplay() {
    if (!activeShowcaseAnimal) return;
    const stickerId = state.animalStickers[activeShowcaseAnimal.id];
    const stickerObj = STICKERS.find(s => s.id === stickerId);
    elShowcaseSticker.textContent = stickerObj ? stickerObj.emoji : '';
  }

  function renderStickerShopButtons() {
    if (!activeShowcaseAnimal) return;
    const currentEquipped = state.animalStickers[activeShowcaseAnimal.id];
    elStickerButtons.innerHTML = '';

    STICKERS.forEach(sticker => {
      const isOwned = state.ownedStickers.includes(sticker.id);
      const isEquipped = currentEquipped === sticker.id;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `sticker-btn${isOwned ? ' owned' : ''}${isEquipped ? ' equipped' : ''}`;
      btn.textContent = sticker.emoji;
      btn.title = isOwned ? 'Pasang Stiker' : `Buka dengan ${sticker.cost} Koin`;

      btn.addEventListener('click', () => {
        AUDIO.unlock();
        if (!isOwned) {
          if (state.coins < sticker.cost) {
            AUDIO.playWrong();
            AUDIO.speak('Koin belum cukup! Ayo main puzzle lagi untuk dapat koin!');
            return;
          }
          state.coins -= sticker.cost;
          state.ownedStickers.push(sticker.id);
          AUDIO.playCoin();
          launchConfetti(40);
        } else {
          AUDIO.playClick();
        }

        if (state.animalStickers[activeShowcaseAnimal.id] === sticker.id) {
          delete state.animalStickers[activeShowcaseAnimal.id];
        } else {
          state.animalStickers[activeShowcaseAnimal.id] = sticker.id;
        }
        saveState();
        updateGlobalStats();
        updateShowcaseStickerDisplay();
        renderStickerShopButtons();
        renderAlbum();
      });

      elStickerButtons.appendChild(btn);
    });
  }

  /* ==========================================================
     PAPERCRAFT CONFETTI CANNON
  ========================================================== */
  const confettiCanvas = document.getElementById('confetti-canvas');
  const confettiCtx = confettiCanvas.getContext('2d');
  let confettiPieces = [];
  let confettiAnimId = null;

  function resizeConfetti() {
    const vw = window.visualViewport ? window.visualViewport.width : window.innerWidth;
    const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    confettiCanvas.width = Math.round(vw);
    confettiCanvas.height = Math.round(vh);
  }
  window.addEventListener('resize', resizeConfetti);
  window.addEventListener('orientationchange', () => {
    clearAllActiveDrags();
    setTimeout(resizeConfetti, 150);
  });
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', resizeConfetti);
  }
  resizeConfetti();

  function launchConfetti(count = 90) {
    const colors = ['#FF4D5E', '#FF9424', '#FFD82E', '#2FD46A', '#29A8FF', '#9C5CFF', '#FF63B8'];
    for (let i = 0; i < count; i++) {
      confettiPieces.push({
        x: Math.random() * confettiCanvas.width,
        y: -20 - Math.random() * 140,
        w: 10 + Math.random() * 12,
        h: 7 + Math.random() * 10,
        vx: (Math.random() - 0.5) * 5,
        vy: 3.2 + Math.random() * 4.5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.22,
        color: colors[i % colors.length],
        shape: i % 3 === 0 ? 'circle' : 'rect'
      });
    }
    if (!confettiAnimId) animateConfetti();
  }

  function animateConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiPieces = confettiPieces.filter(p => p.y < confettiCanvas.height + 40);

    confettiPieces.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      p.vy += 0.05;

      confettiCtx.save();
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate(p.rot);
      confettiCtx.fillStyle = p.color;
      if (p.shape === 'circle') {
        confettiCtx.beginPath();
        confettiCtx.arc(0, 0, p.w * 0.45, 0, Math.PI * 2);
        confettiCtx.fill();
      } else {
        confettiCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }
      confettiCtx.restore();
    });

    if (confettiPieces.length > 0) {
      confettiAnimId = requestAnimationFrame(animateConfetti);
    } else {
      confettiAnimId = null;
    }
  }

  /* ==========================================================
     RESPONSIVE ORIENTATION HANDLER (PORTRAIT & LANDSCAPE SUPPORTED)
  ========================================================== */
  function checkOrientation() {
    // Both mobile landscape and mobile portrait layouts are fully responsive
    elRotateOverlay.classList.add('hidden');
  }
  window.addEventListener('resize', checkOrientation);

  /* ==========================================================
     EVENT WIRING
  ========================================================== */
  function bindEvents() {
    document.getElementById('btn-dismiss-rotate').addEventListener('click', () => {
      rotateDismissed = true;
      elRotateOverlay.classList.add('hidden');
    });

    // Global Audio Mode Buttons
    document.querySelectorAll('.btn-audio-mode').forEach(btn => {
      btn.addEventListener('click', () => {
        AUDIO.unlock();
        const mode = AUDIO.cycleMode();
        state.audioMode = mode.id;
        saveState();
        updateGlobalStats();
        showToast(mode.icon, mode.label, 1600);
      });
    });

    // Global Difficulty Selector Pills (Home, Level Map, MP Setup)
    document.querySelectorAll('.diff-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        AUDIO.unlock();
        AUDIO.playClick();
        setDifficulty(btn.dataset.diff);
      });
    });

    // Home Screen
    document.getElementById('btn-play').addEventListener('click', () => {
      AUDIO.unlock();
      AUDIO.playClick();
      mpMatch = null;
      showScreen('levels');
      AUDIO.speak('Ayo pilih hewan yang ingin kamu susun!');
    });

    document.getElementById('btn-multiplayer').addEventListener('click', () => {
      AUDIO.unlock();
      AUDIO.playClick();
      showScreen('mpSetup');
      AUDIO.speak('Ayo atur balapan adu cepat bersama teman!');
    });

    document.getElementById('btn-home-album').addEventListener('click', () => {
      AUDIO.unlock();
      AUDIO.playClick();
      previousScreenBeforeAlbum = 'home';
      showScreen('album');
    });

    // Level Map Screen
    document.getElementById('btn-levels-home').addEventListener('click', () => {
      AUDIO.playClick();
      showScreen('home');
    });

    document.getElementById('btn-levels-mp').addEventListener('click', () => {
      AUDIO.playClick();
      showScreen('mpSetup');
    });

    document.getElementById('btn-levels-album').addEventListener('click', () => {
      AUDIO.playClick();
      previousScreenBeforeAlbum = 'levels';
      showScreen('album');
    });

    document.querySelectorAll('.cat-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        AUDIO.unlock();
        AUDIO.playClick();
        document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        activeCategory = chip.dataset.cat;
        renderLevelsGrid();
      });
    });

    document.getElementById('btn-unlock-all').addEventListener('click', () => {
      AUDIO.unlock();
      AUDIO.playClick();
      state.teacherUnlockAll = !state.teacherUnlockAll;
      saveState();
      updateGlobalStats();
      renderLevelsGrid();
      showToast(
        state.teacherUnlockAll ? '🌟' : '🔒',
        state.teacherUnlockAll ? `Semua ${ANIMALS.length} Level Terbuka!` : 'Mode Level Bertahap Aktif',
        1800
      );
    });

    // Multiplayer Setup Controls
    document.getElementById('btn-mp-setup-back').addEventListener('click', () => {
      AUDIO.playClick();
      showScreen('home');
    });

    document.querySelectorAll('[data-mp-mode]').forEach(card => {
      card.addEventListener('click', () => {
        AUDIO.playClick();
        document.querySelectorAll('[data-mp-mode]').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        mpConfig.mode = card.dataset.mpMode;
        renderMpSetupPlayers();
      });
    });

    document.querySelectorAll('[data-mp-players]').forEach(btn => {
      btn.addEventListener('click', () => {
        AUDIO.playClick();
        document.querySelectorAll('[data-mp-players]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        mpConfig.playerCount = Number(btn.dataset.mpPlayers);
        renderMpSetupPlayers();
      });
    });

    document.querySelectorAll('[data-mp-rounds]').forEach(btn => {
      btn.addEventListener('click', () => {
        AUDIO.playClick();
        document.querySelectorAll('[data-mp-rounds]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        mpConfig.rounds = Number(btn.dataset.mpRounds);
      });
    });

    document.getElementById('btn-mp-start').addEventListener('click', startMultiplayerMatch);

    // Multiplayer Split-Screen Exit
    document.getElementById('btn-mp-split-exit').addEventListener('click', () => {
      AUDIO.playClick();
      mpMatch = null;
      showScreen('mpSetup');
    });

    // Multiplayer Overlays
    document.getElementById('btn-mp-turn-go').addEventListener('click', () => {
      AUDIO.unlock();
      AUDIO.playClick();
      startCurrentTurnPlayerRace();
    });

    document.getElementById('btn-mp-next-round').addEventListener('click', () => {
      AUDIO.playClick();
      if (!mpMatch) return;
      if (mpMatch.roundIndex + 1 >= mpMatch.roundsTotal) {
        showMpGrandPodium();
      } else {
        mpMatch.roundIndex++;
        startMpRound();
      }
    });

    document.getElementById('btn-mp-final-home').addEventListener('click', () => {
      AUDIO.playClick();
      elOverlayMpFinal.classList.add('hidden');
      mpMatch = null;
      showScreen('home');
    });

    document.getElementById('btn-mp-final-rematch').addEventListener('click', () => {
      AUDIO.playClick();
      elOverlayMpFinal.classList.add('hidden');
      startMultiplayerMatch();
    });

    // Solo / Turn-Based Game HUD
    document.getElementById('btn-game-back').addEventListener('click', () => {
      AUDIO.playClick();
      if (mpMatch) {
        mpMatch = null;
        showScreen('mpSetup');
      } else {
        showScreen('levels');
      }
    });

    document.getElementById('btn-game-replay').addEventListener('click', () => {
      AUDIO.playClick();
      if (currentAnimal && !mpMatch) startSoloLevel(currentAnimal.level);
    });

    document.getElementById('btn-game-hint').addEventListener('click', () => {
      AUDIO.unlock();
      triggerHint(true);
    });

    document.getElementById('btn-animal-sound').addEventListener('click', () => {
      if (!currentAnimal) return;
      AUDIO.unlock();
      AUDIO.playAnimalSound(currentAnimal.soundType);
      AUDIO.speak(`${currentAnimal.name}! ${currentAnimal.onomatopoeia}`);
    });

    // Solo Victory Modal
    elWinAnimalStage.addEventListener('click', () => {
      if (!currentAnimal) return;
      AUDIO.unlock();
      AUDIO.playAnimalSound(currentAnimal.soundType);
      launchConfetti(35);
    });

    document.getElementById('btn-win-listen').addEventListener('click', () => {
      if (!currentAnimal) return;
      AUDIO.unlock();
      AUDIO.playAnimalSound(currentAnimal.soundType);
      setTimeout(() => AUDIO.speak(currentAnimal.narrationComplete), 500);
    });

    document.getElementById('btn-win-replay').addEventListener('click', () => {
      AUDIO.playClick();
      elOverlayWin.classList.add('hidden');
      if (currentAnimal) startSoloLevel(currentAnimal.level);
    });

    document.getElementById('btn-win-next').addEventListener('click', () => {
      AUDIO.playClick();
      elOverlayWin.classList.add('hidden');
      if (!currentAnimal) return;
      if (currentAnimal.level < ANIMALS.length) {
        startSoloLevel(currentAnimal.level + 1);
      } else {
        previousScreenBeforeAlbum = 'levels';
        showScreen('album');
      }
    });

    // Album & Badges
    document.getElementById('btn-album-back').addEventListener('click', () => {
      AUDIO.playClick();
      showScreen(previousScreenBeforeAlbum);
    });

    const tabAnimals = document.getElementById('tab-animals');
    const tabBadges = document.getElementById('tab-badges');

    tabAnimals.addEventListener('click', () => {
      AUDIO.playClick();
      tabAnimals.classList.add('active', 'btn-yellow');
      tabAnimals.classList.remove('btn-cream');
      tabBadges.classList.remove('active', 'btn-yellow');
      tabBadges.classList.add('btn-cream');
      elAlbumAnimalsGrid.classList.add('active');
      elAlbumBadgesGrid.classList.remove('active');
    });

    tabBadges.addEventListener('click', () => {
      AUDIO.playClick();
      tabBadges.classList.add('active', 'btn-yellow');
      tabBadges.classList.remove('btn-cream');
      tabAnimals.classList.remove('active', 'btn-yellow');
      tabAnimals.classList.add('btn-cream');
      elAlbumBadgesGrid.classList.add('active');
      elAlbumAnimalsGrid.classList.remove('active');
    });

    // Showcase Modal
    document.getElementById('btn-showcase-close').addEventListener('click', () => {
      AUDIO.playClick();
      AUDIO.stopSpeech();
      elOverlayShowcase.classList.add('hidden');
    });

    elShowcaseStage.addEventListener('click', () => {
      if (!activeShowcaseAnimal) return;
      AUDIO.unlock();
      AUDIO.playAnimalSound(activeShowcaseAnimal.soundType);
      elShowcaseStage.classList.remove('bounce');
      void elShowcaseStage.offsetWidth;
      elShowcaseStage.classList.add('bounce');
    });

    document.getElementById('btn-showcase-speak').addEventListener('click', () => {
      if (!activeShowcaseAnimal) return;
      AUDIO.unlock();
      AUDIO.playAnimalSound(activeShowcaseAnimal.soundType);
      setTimeout(() => AUDIO.speak(`${activeShowcaseAnimal.name}! ${activeShowcaseAnimal.fact}`), 500);
    });

    elOverlayShowcase.addEventListener('click', (e) => {
      if (e.target === elOverlayShowcase) {
        AUDIO.stopSpeech();
        elOverlayShowcase.classList.add('hidden');
      }
    });
  }

  /* ==========================================================
     INITIALIZE GAME
  ========================================================== */
  function init() {
    AUDIO.setModeById(state.audioMode);
    initHomeMascots();
    bindEvents();
    updateGlobalStats();
    checkOrientation();
  }

  init();
})();
