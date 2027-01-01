// ============================================================================
// audio.js — Native UK/US TTS (normal + slow 0.65x), Web Audio SFX & Confetti
// ============================================================================
window.LuyenTuKids = window.LuyenTuKids || {};

(function (App) {
  let audioCtx = null;
  let cachedVoices = [];

  function loadVoices() {
    if ('speechSynthesis' in window) {
      cachedVoices = window.speechSynthesis.getVoices() || [];
    }
  }
  loadVoices();
  if ('speechSynthesis' in window && window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function getAudioCtx() {
    if (!App.Store.getSettings().sfxEnabled) return null;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch {
      return null;
    }
  }

  function playTone(freq, duration, type, gainVal, delay) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal || 0.08, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  const sfx = {
    flip() {
      playTone(360, 0.07, 'triangle', 0.06, 0);
      playTone(520, 0.09, 'sine', 0.05, 0.04);
    },
    scene() {
      playTone(523.25, 0.09, 'sine', 0.07, 0);
      playTone(659.25, 0.10, 'sine', 0.07, 0.07);
      playTone(783.99, 0.14, 'triangle', 0.07, 0.14);
    },
    correct() {
      playTone(523.25, 0.10, 'sine', 0.08, 0);
      playTone(659.25, 0.10, 'sine', 0.08, 0.08);
      playTone(783.99, 0.12, 'sine', 0.08, 0.16);
      playTone(1046.5, 0.22, 'triangle', 0.09, 0.24);
    },
    wrong() {
      playTone(255, 0.13, 'sawtooth', 0.045, 0);
      playTone(205, 0.17, 'sawtooth', 0.04, 0.10);
    },
    mastered() {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
        playTone(f, 0.16, 'triangle', 0.07, i * 0.065);
      });
    },
    coin() {
      playTone(987.77, 0.08, 'sine', 0.08, 0);
      playTone(1318.51, 0.18, 'sine', 0.08, 0.07);
    }
  };

  function speak(text, slow) {
    if (!text || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      const accent = App.Store.getSettings().accent || 'UK';
      const langCode = accent === 'UK' ? 'en-GB' : 'en-US';
      utter.lang = langCode;
      utter.rate = slow ? 0.65 : 0.94;
      utter.pitch = 1.04;

      if (!cachedVoices.length) loadVoices();
      const exact = cachedVoices.find(v => v.lang && v.lang.toLowerCase() === langCode.toLowerCase());
      const fallback = cachedVoices.find(v => v.lang && v.lang.toLowerCase().startsWith('en'));
      if (exact) utter.voice = exact;
      else if (fallback) utter.voice = fallback;

      window.speechSynthesis.speak(utter);
    } catch {
      // Safe fallback
    }
  }

  function confetti(count) {
    let layer = document.getElementById('globalConfetti');
    if (!layer) {
      layer = document.createElement('div');
      layer.id = 'globalConfetti';
      layer.className = 'confetti-layer';
      document.body.appendChild(layer);
    }
    const colors = ['#f97316', '#10b981', '#6366f1', '#facc15', '#ec4899', '#38bdf8'];
    const total = count || 28;
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('span');
      dot.className = 'confetti-dot';
      dot.style.left = (25 + Math.random() * 50) + 'vw';
      dot.style.top = (25 + Math.random() * 25) + 'vh';
      dot.style.background = colors[i % colors.length];
      dot.style.setProperty('--tx', ((Math.random() - 0.5) * 420) + 'px');
      dot.style.setProperty('--ty', ((Math.random() - 0.6) * 380) + 'px');
      dot.style.setProperty('--rot', ((Math.random() - 0.5) * 620) + 'deg');
      layer.appendChild(dot);
      setTimeout(() => dot.remove(), 950);
    }
  }

  let toastTimer = null;
  function showToast(message) {
    let el = document.getElementById('globalToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'globalToast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2800);
  }

  App.Audio = { sfx, speak, confetti, showToast };
})(window.LuyenTuKids);
