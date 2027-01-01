// ============================================================================
// storage.js — Persistent LocalStorage Engine (Decks, SRS, Coins, XP, Shop)
// ============================================================================
window.LuyenTuKids = window.LuyenTuKids || {};

(function (App) {
  const KEY = 'luyentu_kids5_v1';

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function defaultState() {
    return {
      profile: {
        name: 'Ca',
        avatar: '🚀',
        title: 'Nhà Thám Hiểm Nhí',
        theme: 'default',
        xp: 0,
        coins: 40,
        streak: 1,
        lastActiveDate: todayStr(),
        dailyReviewed: 0,
        dailyGoal: 10,
        ownedAvatars: ['🚀', '🦊'],
        ownedThemes: ['default'],
        ownedTitles: ['Nhà Thám Hiểm Nhí'],
        ownedMemes: [],
        equippedMeme: null,
        claimedAchievements: [],
        bestScores: {
          quiz: 0,
          matching: 0,
          typing: 0,
          listening: 0,
          blitz: 0
        }
      },
      settings: {
        accent: 'UK',
        sfxEnabled: true,
        showSyllables: true
      },
      // SRS map: cardKey ("deckId::cardId") -> { status, reps, intervalDays, nextDue, lastRating }
      srs: {},
      // Custom / imported decks added by user or lam-flashcard skill
      customDecks: []
    };
  }

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      const merged = {
        profile: Object.assign(base.profile, parsed.profile || {}),
        settings: Object.assign(base.settings, parsed.settings || {}),
        srs: parsed.srs || {},
        customDecks: Array.isArray(parsed.customDecks) ? parsed.customDecks : []
      };
      merged.profile.bestScores = Object.assign(base.profile.bestScores, (parsed.profile && parsed.profile.bestScores) || {});
      merged.profile.ownedMemes = Array.isArray(merged.profile.ownedMemes) ? merged.profile.ownedMemes : [];
      merged.profile.claimedAchievements = Array.isArray(merged.profile.claimedAchievements) ? merged.profile.claimedAchievements : [];
      if (merged.profile.name === 'Bé Lớp 5') {
        merged.profile.name = 'Ca';
      }

      // Daily rollover check
      const today = todayStr();
      if (merged.profile.lastActiveDate !== today) {
        const last = new Date(merged.profile.lastActiveDate);
        const now = new Date(today);
        const diffDays = Math.round((now - last) / 86400000);
        if (diffDays === 1) {
          merged.profile.streak = (merged.profile.streak || 0) + 1;
        } else if (diffDays > 1) {
          merged.profile.streak = 1;
        }
        merged.profile.dailyReviewed = 0;
        merged.profile.lastActiveDate = today;
      }
      return merged;
    } catch {
      return defaultState();
    }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors gracefully
    }
  }

  function cardKey(deckId, cardId) {
    return `${deckId}::${cardId}`;
  }

  function getAllDecks() {
    const builtIn = App.BuiltInDecks || [];
    return [...builtIn, ...state.customDecks];
  }

  function getDeckById(deckId) {
    return getAllDecks().find(d => d.id === deckId) || getAllDecks()[0];
  }

  function isCustomDeck(deckId) {
    return state.customDecks.some(d => d.id === deckId);
  }

  function saveCustomDeck(deck) {
    const idx = state.customDecks.findIndex(d => d.id === deck.id);
    if (idx >= 0) state.customDecks[idx] = deck;
    else state.customDecks.unshift(deck);
    save();
    return deck;
  }

  function addCardToDeck(deckId, card) {
    let deck = state.customDecks.find(d => d.id === deckId);
    if (!deck) {
      // Clone a built-in deck into customDecks if user appends to it, or create a personal deck
      const builtIn = (App.BuiltInDecks || []).find(d => d.id === deckId);
      if (builtIn) {
        deck = JSON.parse(JSON.stringify(builtIn));
        deck.id = `${builtIn.id}-mo-rong`;
        deck.title = `${builtIn.title} (Mở rộng)`;
        state.customDecks.unshift(deck);
      } else {
        deck = {
          id: 'bo-the-cua-be',
          title: 'Bộ Thẻ Của Bé',
          subtitle: 'Các thẻ Flashcard động tự tạo từ Studio',
          topicEmoji: '🌟',
          level: 'Lớp 5 · Tự tạo',
          accentColor: '#4f46e5',
          cards: []
        };
        state.customDecks.unshift(deck);
      }
    }
    const existingIdx = deck.cards.findIndex(c => c.id === card.id);
    if (existingIdx >= 0) deck.cards[existingIdx] = card;
    else deck.cards.push(card);
    save();
    return deck;
  }

  function deleteCustomDeck(deckId) {
    state.customDecks = state.customDecks.filter(d => d.id !== deckId);
    save();
  }

  // SRS Scheduler (Kid-friendly SM-2 inspired intervals)
  function recordSRS(deckId, cardId, rating) {
    const key = cardKey(deckId, cardId);
    const now = Date.now();
    const prev = state.srs[key] || { status: 'new', reps: 0, intervalDays: 0, nextDue: 0, lastRating: null };

    let next = { ...prev, lastRating: rating, updatedAt: now };

    if (rating === 'again') {
      next.status = 'learning';
      next.reps = 0;
      next.intervalDays = 0;
      next.nextDue = now; // Due immediately in this session
    } else if (rating === 'hard') {
      next.status = 'review';
      next.reps = Math.max(1, prev.reps);
      next.intervalDays = 1;
      next.nextDue = now + 12 * 3600 * 1000; // Review again in 12 hours
      addRewards(5, 3, true);
    } else if (rating === 'easy') {
      const steps = [1, 3, 7, 14, 30];
      const nextReps = (prev.reps || 0) + 1;
      const days = steps[Math.min(nextReps - 1, steps.length - 1)];
      next.status = nextReps >= 2 ? 'mastered' : 'review';
      next.reps = nextReps;
      next.intervalDays = days;
      next.nextDue = now + days * 86400 * 1000;
      addRewards(10, 5, true);
    }

    state.srs[key] = next;
    save();
    return next;
  }

  function getCardSRS(deckId, cardId) {
    return state.srs[cardKey(deckId, cardId)] || { status: 'new', reps: 0, intervalDays: 0, nextDue: 0, lastRating: null };
  }

  function getDeckStats(deck) {
    const now = Date.now();
    let total = deck.cards.length;
    let mastered = 0;
    let due = 0;
    let learning = 0;

    deck.cards.forEach(c => {
      const s = getCardSRS(deck.id, c.id);
      if (s.lastRating === 'easy' || s.status === 'mastered') mastered++;
      if (s.status === 'learning' || s.lastRating === 'again') learning++;
      if (s.status === 'new' || s.nextDue <= now) due++;
    });

    return { total, mastered, due, learning, percent: total ? Math.round((mastered / total) * 100) : 0 };
  }

  function getGlobalStats() {
    const decks = getAllDecks();
    const now = Date.now();
    let totalCards = 0;
    let mastered = 0;
    let dueToday = 0;

    decks.forEach(d => {
      d.cards.forEach(c => {
        totalCards++;
        const s = getCardSRS(d.id, c.id);
        if (s.lastRating === 'easy' || s.status === 'mastered') mastered++;
        if (s.status === 'new' || s.nextDue <= now) dueToday++;
      });
    });

    const level = Math.floor((state.profile.xp || 0) / 120) + 1;
    const xpInLevel = (state.profile.xp || 0) % 120;

    return { totalCards, mastered, dueToday, level, xpInLevel, xpForNext: 120 };
  }

  function getDueCardsAllDecks() {
    const now = Date.now();
    const list = [];
    getAllDecks().forEach(d => {
      d.cards.forEach(c => {
        const s = getCardSRS(d.id, c.id);
        if (s.status === 'learning' || s.lastRating === 'again' || s.status === 'new' || s.nextDue <= now) {
          list.push({ deckId: d.id, deckTitle: d.title, card: c, srs: s });
        }
      });
    });
    // Prioritize learning / forgotten cards first
    list.sort((a, b) => {
      const rank = r => (r.srs.lastRating === 'again' ? 0 : r.srs.lastRating === 'hard' ? 1 : r.srs.status === 'new' ? 2 : 3);
      return rank(a) - rank(b);
    });
    return list;
  }

  function addRewards(xp, coins, countDaily) {
    state.profile.xp = (state.profile.xp || 0) + (xp || 0);
    state.profile.coins = (state.profile.coins || 0) + (coins || 0);
    if (countDaily) {
      state.profile.dailyReviewed = (state.profile.dailyReviewed || 0) + 1;
    }
    state.profile.lastActiveDate = todayStr();
    save();
  }

  function updateBestScore(gameId, score) {
    if (score > (state.profile.bestScores[gameId] || 0)) {
      state.profile.bestScores[gameId] = score;
      save();
      return true;
    }
    return false;
  }

  function updateSettings(patch) {
    Object.assign(state.settings, patch);
    save();
  }

  function updateProfile(patch) {
    Object.assign(state.profile, patch);
    save();
  }

  App.Store = {
    getProfile: () => state.profile,
    getSettings: () => state.settings,
    getAllDecks,
    getDeckById,
    isCustomDeck,
    saveCustomDeck,
    addCardToDeck,
    deleteCustomDeck,
    recordSRS,
    getCardSRS,
    getDeckStats,
    getGlobalStats,
    getDueCardsAllDecks,
    addRewards,
    updateBestScore,
    updateSettings,
    updateProfile,
    save
  };
})(window.LuyenTuKids);
