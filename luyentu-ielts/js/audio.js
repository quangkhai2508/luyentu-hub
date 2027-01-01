// ============================================================================
// audio.js — IELTS Native UK/US Pronunciation (Normal + Slow 0.65x), SFX & Toast
// ============================================================================
window.LuyenTuIELTS = window.LuyenTuIELTS || {};

(function (App) {
  let audioCtx = null;
  let cachedVoices = [];

  function loadVoices() {
    if ('speechSynthesis' in window) cachedVoices = window.speechSynthesis.getVoices() || [];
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
    } catch { return null; }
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
    gain.gain.exponentialRampToValueAtTime(gainVal || 0.07, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  const sfx = {
    flip()     { playTone(380, 0.06, 'triangle', 0.05, 0); playTone(540, 0.08, 'sine', 0.045, 0.04); },
    scene()    { playTone(523.25, 0.08, 'sine', 0.06, 0); playTone(659.25, 0.09, 'sine', 0.06, 0.06); playTone(783.99, 0.12, 'triangle', 0.06, 0.12); },
    correct()  { playTone(523.25, 0.09, 'sine', 0.07, 0); playTone(659.25, 0.09, 'sine', 0.07, 0.07); playTone(783.99, 0.11, 'sine', 0.07, 0.14); playTone(1046.5, 0.20, 'triangle', 0.08, 0.21); },
    wrong()    { playTone(250, 0.12, 'sawtooth', 0.04, 0); playTone(200, 0.16, 'sawtooth', 0.035, 0.09); },
    mastered() { [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => playTone(f, 0.14, 'triangle', 0.065, i * 0.06)); },
    coin()     { playTone(987.77, 0.07, 'sine', 0.07, 0); playTone(1318.51, 0.16, 'sine', 0.07, 0.06); }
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
      utter.pitch = 1.0;

      if (!cachedVoices.length) loadVoices();
      const exact = cachedVoices.find(v => v.lang && v.lang.toLowerCase() === langCode.toLowerCase());
      const fallback = cachedVoices.find(v => v.lang && v.lang.toLowerCase().startsWith('en'));
      if (exact) utter.voice = exact;
      else if (fallback) utter.voice = fallback;
      window.speechSynthesis.speak(utter);
    } catch {}
  }

  function confetti(count) {
    let layer = document.getElementById('globalConfetti');
    if (!layer) {
      layer = document.createElement('div');
      layer.id = 'globalConfetti';
      layer.className = 'confetti-layer';
      document.body.appendChild(layer);
    }
    const colors = ['#1d4ed8', '#0d9488', '#38bdf8', '#f59e0b', '#10b981', '#8b5cf6'];
    const total = count || 26;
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
})(window.LuyenTuIELTS);
