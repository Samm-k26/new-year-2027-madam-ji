/* ==========================================================================
   For My Madam Ji (Teju) — New Year 2027
   Cinematic Story · Symbolic Memories · Instagram-Style Reels Feed · Audio
   ========================================================================== */

(function () {
  "use strict";

  const REELS_BASE = "./reels/";
  const REELS = [
    { id: "reel-01", title: "Blossom Sunset", caption: "Cherry blossom vibes", duration: "0:41", aspect: "9/16" },
    { id: "reel-02", title: "Cozy Library", caption: "Quiet little date", duration: "0:53", aspect: "9/16" },
    { id: "reel-03", title: "Aise", caption: "Soft evening glow", duration: "0:38", aspect: "9/16" },
    { id: "reel-04", title: "forever.ts", caption: "async want(you)", duration: "0:34", aspect: "9/16" },
    { id: "reel-05", title: "Albeli", caption: "Classic mood", duration: "0:28", aspect: "4/3" },
    { id: "reel-06", title: "Pookie Energy", caption: "Pure happiness", duration: "0:13", aspect: "4/3" },
    { id: "reel-07", title: "Apka Arma", caption: "Velvet night edit", duration: "0:46", aspect: "16/9" },
    { id: "reel-08", title: "Hearts", caption: "Rose & burgundy loop", duration: "0:21", aspect: "16/9" },
    { id: "reel-09", title: "Little Star", caption: "Soft pink sparkle", duration: "0:13", aspect: "16/9" }
  ].map((r) => ({
    ...r,
    src: `${REELS_BASE}${r.id}.mp4`,
    poster: `${REELS_BASE}${r.id}.jpg`
  }));

  const NEW_YEAR_EPOCH = window.__nyeGateTarget || Date.parse("2027-01-01T00:00:00+05:30");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("is-show"), 2600);
  }

  /* ========================================================================
     1. MIDNIGHT LOCK GATE (auto-unlocks at 12:00 AM IST, 1 Jan 2027)
        Preserves SHA-256 owner preview bypass (5 rapid taps on star or #<key>)
     ======================================================================== */
  (function initMidnightGate() {
    const gate = $("nye-gate");
    if (!gate || !window.__nyeGateLocked) return;

    const target = NEW_YEAR_EPOCH;
    const PV_HASH = window.__nyePvHash || "";
    const PV_KEY = window.__nyePvKey || "__nye_pv_ok";

    const elDays = $("nye-days");
    const elHours = $("nye-hours");
    const elMins = $("nye-mins");
    const elSecs = $("nye-secs");
    const unitDays = $("nye-unit-days");
    const sepDays = $("nye-sep-days");
    const elHint = $("nye-gate-hint");
    const elTitle = $("nye-gate-title");
    const starBtn = $("nye-gate-star");
    const canvas = $("nye-gate-canvas");
    const ctx = canvas ? canvas.getContext("2d") : null;

    let unlocked = false;
    let timerHandle = null;
    let rafId = null;
    let lastSec = -1;
    let W = 0;
    let H = 0;

    const stars = [];
    const bursts = [];

    function resizeGate() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (stars.length === 0) {
        for (let i = 0; i < 90; i++) {
          stars.push({
            x: Math.random() * W,
            y: Math.random() * H,
            r: 0.6 + Math.random() * 1.6,
            a: Math.random() * Math.PI * 2,
            s: 0.008 + Math.random() * 0.016
          });
        }
      }
    }

    function burstGateStars(x, y, count) {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 1.6 + Math.random() * 5.2;
        bursts.push({
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 1,
          r: 1.5 + Math.random() * 2.5,
          c: i % 2 === 0 ? "#E6B2B6" : "#E5C38A"
        });
      }
    }

    function drawGate() {
      if (!ctx || unlocked) return;
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < stars.length; i++) {
        const st = stars[i];
        st.a += st.s;
        ctx.globalAlpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(st.a));
        ctx.fillStyle = i % 3 === 0 ? "#E5C38A" : "#FBF1F2";
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.06;
        b.life -= 0.018;
        if (b.life <= 0) {
          bursts.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = b.life;
        ctx.fillStyle = b.c;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(drawGate);
    }

    resizeGate();
    window.addEventListener("resize", resizeGate);
    if (!prefersReducedMotion) drawGate();

    function pad(n) { return String(n).padStart(2, "0"); }

    function setUnderlyingInert(inert) {
      ["opening-screen", "site-header", "story-main"].forEach((id) => {
        const el = $(id);
        if (!el) return;
        if (inert) el.setAttribute("inert", "");
        else el.removeAttribute("inert");
      });
    }
    setUnderlyingInert(true);

    function finishUnlock(isPreview) {
      if (unlocked) return;
      unlocked = true;
      clearTimeout(timerHandle);
      if (isPreview) {
        window.__nyePreviewMode = true;
        window.__nyeGateLocked = false;
        try { sessionStorage.setItem(PV_KEY, PV_HASH); } catch (_) {}
      }
      gate.classList.remove("nye-final-ten");
      gate.classList.add("nye-unlocked");
      if (elTitle) elTitle.textContent = isPreview ? "Preview unlocked" : "Midnight has arrived";
      burstGateStars(W * 0.5, H * 0.44, 48);

      const leaveDelay = isPreview ? 450 : 1550;
      setTimeout(() => {
        window.__nyeGateLocked = false;
        setUnderlyingInert(false);
        document.documentElement.classList.remove("nye-gate-locked");
        gate.classList.add("nye-gate-leaving");
        window.dispatchEvent(new Event("resize"));
        setTimeout(() => {
          cancelAnimationFrame(rafId);
          window.removeEventListener("resize", resizeGate);
          if (gate.parentNode) gate.parentNode.removeChild(gate);
        }, 940);
      }, leaveDelay);
    }

    function tick() {
      if (unlocked) return;
      const rem = target - Date.now();
      if (rem <= 0) {
        elDays.textContent = "00";
        elHours.textContent = "00";
        elMins.textContent = "00";
        elSecs.textContent = "00";
        finishUnlock(false);
        return;
      }
      const totalSec = Math.ceil(rem / 1000);
      const d = Math.floor(totalSec / 86400);
      const h = Math.floor((totalSec % 86400) / 3600);
      const m = Math.floor((totalSec % 3600) / 60);
      const s = totalSec % 60;

      if (d > 0) {
        unitDays.hidden = false;
        sepDays.hidden = false;
        elDays.textContent = pad(d);
      } else {
        unitDays.hidden = true;
        sepDays.hidden = true;
      }
      elHours.textContent = pad(h);
      elMins.textContent = pad(m);
      elSecs.textContent = pad(s);

      if (s !== lastSec) {
        lastSec = s;
        elSecs.classList.remove("nye-tick");
        void elSecs.offsetWidth;
        elSecs.classList.add("nye-tick");
      }

      if (rem <= 10000) {
        gate.classList.add("nye-final-ten");
        elHint.textContent = "Bas kuch hi pal... 2027 aa raha hai.";
      }
      const nextDelay = rem <= 1000 ? Math.max(20, rem) : ((rem % 1000) || 1000) + 12;
      timerHandle = setTimeout(tick, Math.min(1020, nextDelay));
    }

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && !unlocked) {
        clearTimeout(timerHandle);
        tick();
      }
    });
    tick();

    // Gentle hint on gate tap
    gate.addEventListener("click", (e) => {
      if (unlocked || e.target.closest("#nye-pv-modal") || e.target.closest("#nye-gate-star")) return;
      elHint.textContent = "Thoda sabar rakho Madam Ji... 12 baje khul jayega.";
      elHint.classList.remove("nye-nudge");
      void elHint.offsetWidth;
      elHint.classList.add("nye-nudge");
      burstGateStars(e.clientX, e.clientY, 12);
    });

    // SHA-256 Owner Private Preview Bypass (supports #<key> or 5 rapid taps on the star)
    function sha256Hex(str) {
      if (!(window.crypto && window.crypto.subtle && window.TextEncoder)) {
        return Promise.reject(new Error("no-subtle"));
      }
      return window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(str)).then((buf) =>
        Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("")
      );
    }

    function checkHashKey(key) {
      if (!key || !PV_HASH) return Promise.resolve(false);
      return sha256Hex(key.trim()).then((h) => h === PV_HASH).catch(() => false);
    }

    const rawHash = (window.location.hash || "").replace(/^#/, "");
    if (rawHash && rawHash !== "reels-feed") {
      checkHashKey(decodeURIComponent(rawHash)).then((ok) => {
        if (ok) {
          history.replaceState(null, "", window.location.pathname + window.location.search);
          finishUnlock(true);
        }
      });
    }

    const pvModal = $("nye-pv-modal");
    const pvForm = $("nye-pv-form");
    const pvInput = $("nye-pv-input");
    const pvErr = $("nye-pv-err");
    const pvCancel = $("nye-pv-cancel");
    let starTaps = 0;
    let starTimer = null;

    if (starBtn && pvModal) {
      starBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        starTaps += 1;
        clearTimeout(starTimer);
        starTimer = setTimeout(() => { starTaps = 0; }, 1600);
        if (starTaps >= 5) {
          starTaps = 0;
          pvErr.textContent = "";
          pvInput.value = "";
          pvModal.hidden = false;
          setTimeout(() => pvInput.focus(), 60);
        }
      });
    }

    if (pvCancel) {
      pvCancel.addEventListener("click", () => { pvModal.hidden = true; });
    }

    if (pvForm) {
      pvForm.addEventListener("submit", (e) => {
        e.preventDefault();
        checkHashKey(pvInput.value).then((ok) => {
          if (ok) {
            pvModal.hidden = true;
            finishUnlock(true);
          } else {
            pvErr.textContent = "Incorrect key";
            pvForm.classList.remove("nye-shake");
            void pvForm.offsetWidth;
            pvForm.classList.add("nye-shake");
          }
        });
      });
    }
  })();

  /* ========================================================================
     2. BACKGROUND MUSIC ENGINE (./music.mp3 + romantic Web Audio fallback)
        Automatically ducks/pauses while full-screen Reels Feed plays!
     ======================================================================== */
  const bgAudio = $("bg-music");
  const audioBtn = $("btn-audio");
  const audioLabel = $("audio-label");
  const MP3_TARGET_VOL = 0.42;

  let audioEnabled = true;
  let audioDuckForReels = false;
  let usingMp3 = false;
  let mp3Failed = false;
  let musicPlaying = false;
  let mp3StartAt = 0;
  let mp3FadeTimer = null;

  let synthCtx = null;
  let synthMaster = null;
  let synthTimer = null;
  let synthStep = 0;
  const CHIME_NOTES = [293.66, 369.99, 440.0, 554.37, 587.33, 440.0, 369.99, 329.63];

  function updateAudioUI() {
    if (!audioBtn) return;
    const active = audioEnabled && musicPlaying && !audioDuckForReels;
    audioBtn.classList.toggle("is-playing", active);
    audioBtn.setAttribute("aria-pressed", String(audioEnabled));
    if (audioLabel) audioLabel.textContent = audioEnabled ? (active ? "Music On" : "Tap Music") : "Muted";
  }

  function ensureSynth() {
    if (!synthCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      synthCtx = new AC();
      synthMaster = synthCtx.createGain();
      synthMaster.gain.value = 0.0001;
      synthMaster.connect(synthCtx.destination);
    }
    return synthCtx;
  }

  function playSynthNote() {
    if (!audioEnabled || audioDuckForReels || !synthCtx || synthCtx.state !== "running") return;
    const now = synthCtx.currentTime;
    const freq = CHIME_NOTES[synthStep % CHIME_NOTES.length];
    synthStep += 1;

    // Soft warm music-box pluck
    const osc = synthCtx.createOscillator();
    const g = synthCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.045, now + 0.06);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
    osc.connect(g);
    g.connect(synthMaster);
    osc.start(now);
    osc.stop(now + 2.5);

    // Gentle low harmony pad every 4 notes
    if (synthStep % 4 === 1) {
      const padOsc = synthCtx.createOscillator();
      const padG = synthCtx.createGain();
      padOsc.type = "triangle";
      padOsc.frequency.setValueAtTime(freq * 0.5, now);
      padG.gain.setValueAtTime(0.0001, now);
      padG.gain.exponentialRampToValueAtTime(0.018, now + 0.6);
      padG.gain.exponentialRampToValueAtTime(0.0001, now + 4.8);
      padOsc.connect(padG);
      padG.connect(synthMaster);
      padOsc.start(now);
      padOsc.stop(now + 4.9);
    }
  }

  function startSynth() {
    if (!audioEnabled || audioDuckForReels) return;
    const ctx = ensureSynth();
    if (!ctx) return;
    const run = () => {
      synthMaster.gain.cancelScheduledValues(ctx.currentTime);
      synthMaster.gain.setTargetAtTime(0.8, ctx.currentTime, 0.35);
      musicPlaying = true;
      if (!synthTimer) {
        playSynthNote();
        synthTimer = setInterval(playSynthNote, 1850);
      }
      updateAudioUI();
    };
    if (ctx.state === "suspended") {
      ctx.resume().then(run).catch(() => {});
    } else {
      run();
    }
  }

  function stopSynth() {
    clearInterval(synthTimer);
    synthTimer = null;
    if (synthCtx && synthMaster) {
      synthMaster.gain.cancelScheduledValues(synthCtx.currentTime);
      synthMaster.gain.setTargetAtTime(0.0001, synthCtx.currentTime, 0.12);
    }
  }

  function fadeMp3(targetVol, pauseOnZero = false) {
    if (!bgAudio) return;
    clearInterval(mp3FadeTimer);
    const step = targetVol > bgAudio.volume ? 0.045 : -0.06;
    mp3FadeTimer = setInterval(() => {
      const next = bgAudio.volume + step;
      if ((step > 0 && next >= targetVol) || (step < 0 && next <= targetVol)) {
        bgAudio.volume = Math.max(0, Math.min(1, targetVol));
        clearInterval(mp3FadeTimer);
        if (pauseOnZero && targetVol <= 0.001) bgAudio.pause();
      } else {
        bgAudio.volume = Math.max(0, Math.min(1, next));
      }
    }, 65);
  }

  function startMusic() {
    if (!audioEnabled || audioDuckForReels) return;
    if (bgAudio && !mp3Failed) {
      if (mp3StartAt > 0 && bgAudio.currentTime < 0.25 && bgAudio.readyState >= 1) {
        try { bgAudio.currentTime = mp3StartAt; } catch (_) {}
      }
      bgAudio.volume = Math.max(0.01, bgAudio.volume || 0.01);
      const p = bgAudio.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          if (!audioEnabled || audioDuckForReels) { bgAudio.pause(); return; }
          usingMp3 = true;
          musicPlaying = true;
          stopSynth();
          fadeMp3(MP3_TARGET_VOL);
          updateAudioUI();
        }).catch((err) => {
          if (err && err.name === "NotAllowedError") {
            musicPlaying = false;
            updateAudioUI();
          } else {
            mp3Failed = true;
            usingMp3 = false;
            startSynth();
          }
        });
      }
    } else {
      startSynth();
    }
  }

  function pauseMusicTemporarily() {
    audioDuckForReels = true;
    clearInterval(mp3FadeTimer);
    if (bgAudio && !bgAudio.paused) bgAudio.pause();
    stopSynth();
    updateAudioUI();
  }

  function resumeMusicAfterReels() {
    audioDuckForReels = false;
    if (audioEnabled) startMusic();
    updateAudioUI();
  }

  function setupMusic() {
    const params = new URLSearchParams(window.location.search);
    const rawMusic = (params.get("music") || "").trim();
    const src = rawMusic && (/^https?:\/\//i.test(rawMusic) || /^\.\.?\//.test(rawMusic)) ? rawMusic : "./music.mp3";
    const rawStart = parseFloat(params.get("start") || "0");
    mp3StartAt = Number.isFinite(rawStart) && rawStart > 0 ? rawStart : 0;

    if (bgAudio) {
      bgAudio.volume = 0.01;
      bgAudio.addEventListener("error", () => {
        mp3Failed = true;
        usingMp3 = false;
        if (audioEnabled && !audioDuckForReels) startSynth();
      });
      bgAudio.addEventListener("loadedmetadata", () => {
        if (mp3StartAt > 0 && mp3StartAt < bgAudio.duration) {
          try { bgAudio.currentTime = mp3StartAt; } catch (_) {}
        }
      });
      bgAudio.src = src;
      bgAudio.load();
    } else {
      mp3Failed = true;
    }

    if (audioBtn) {
      audioBtn.addEventListener("click", () => {
        audioEnabled = !audioEnabled;
        if (audioEnabled) {
          startMusic();
          showToast("Music started");
        } else {
          musicPlaying = false;
          fadeMp3(0, true);
          stopSynth();
          updateAudioUI();
          showToast("Music paused");
        }
      });
    }

    updateAudioUI();
  }

  /* ========================================================================
     3. AMBIENT STARS, ROSE PETALS & GOLDEN DUST CANVAS
     ======================================================================== */
  const ambCanvas = $("ambient-canvas");
  const ambCtx = ambCanvas ? ambCanvas.getContext("2d") : null;
  let aW = 0;
  let aH = 0;
  let ambStars = [];
  let petals = [];

  function resizeAmbient() {
    if (!ambCanvas || !ambCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    aW = window.innerWidth;
    aH = window.innerHeight;
    ambCanvas.width = Math.floor(aW * dpr);
    ambCanvas.height = Math.floor(aH * dpr);
    ambCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ambStars = Array.from({ length: aW < 640 ? 48 : 88 }, (_, i) => ({
      x: Math.random() * aW,
      y: Math.random() * aH,
      r: 0.55 + Math.random() * 1.45,
      phase: Math.random() * Math.PI * 2,
      speed: 0.008 + Math.random() * 0.015,
      color: i % 4 === 0 ? "#E5C38A" : i % 3 === 0 ? "#E6B2B6" : "#FBF1F2"
    }));

    petals = Array.from({ length: aW < 640 ? 12 : 20 }, () => ({
      x: Math.random() * aW,
      y: Math.random() * aH,
      vx: -0.25 + Math.random() * 0.55,
      vy: 0.35 + Math.random() * 0.55,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.016,
      size: 4 + Math.random() * 5.5,
      sway: Math.random() * Math.PI * 2,
      alpha: 0.16 + Math.random() * 0.24,
      color: Math.random() > 0.38 ? "#8F1A33" : "#C94D65"
    }));
  }

  function stepAmbient() {
    if (!ambCtx) return;
    ambCtx.clearRect(0, 0, aW, aH);

    // Twinkling stars
    for (let i = 0; i < ambStars.length; i++) {
      const s = ambStars[i];
      s.phase += s.speed;
      ambCtx.globalAlpha = 0.16 + 0.48 * (0.5 + 0.5 * Math.sin(s.phase));
      ambCtx.fillStyle = s.color;
      ambCtx.beginPath();
      ambCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ambCtx.fill();
    }

    // Soft floating crimson rose petals
    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      p.sway += 0.012;
      p.x += p.vx + Math.sin(p.sway) * 0.35;
      p.y += p.vy;
      p.rot += p.vRot;
      if (p.y > aH + 24) { p.y = -18; p.x = Math.random() * aW; }
      if (p.x > aW + 24) p.x = -18;
      if (p.x < -24) p.x = aW + 18;

      ambCtx.save();
      ambCtx.translate(p.x, p.y);
      ambCtx.rotate(p.rot);
      ambCtx.globalAlpha = p.alpha;
      ambCtx.fillStyle = p.color;
      ambCtx.beginPath();
      ambCtx.ellipse(0, 0, p.size * 1.35, p.size * 0.68, 0, 0, Math.PI * 2);
      ambCtx.fill();
      ambCtx.restore();
    }

    ambCtx.globalAlpha = 1;
    requestAnimationFrame(stepAmbient);
  }

  /* ========================================================================
     4. ROSE-GOLD FOIL BURST (Reels likes & celebratory taps)
     ======================================================================== */
  const foilCanvas = $("foil-canvas");
  const foilCtx = foilCanvas ? foilCanvas.getContext("2d") : null;
  let foilParts = [];
  let foilRaf = null;
  let fW = 0;
  let fH = 0;

  function resizeFoil() {
    if (!foilCanvas || !foilCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fW = window.innerWidth;
    fH = window.innerHeight;
    foilCanvas.width = Math.floor(fW * dpr);
    foilCanvas.height = Math.floor(fH * dpr);
    foilCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function fireFoil(originX, originY, count = 24) {
    if (!foilCtx || prefersReducedMotion) return;
    const colors = ["#E6B2B6", "#E5C38A", "#FBF1F2", "#B52D4A"];
    for (let i = 0; i < count; i++) {
      const ang = -Math.PI / 2 + (Math.random() - 0.5) * 2.5;
      const spd = 3.2 + Math.random() * 8.2;
      foilParts.push({
        x: originX + (Math.random() - 0.5) * 32,
        y: originY,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 2.4,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.2,
        size: 4 + Math.random() * 6,
        color: colors[i % colors.length],
        life: 1,
        decay: 0.011 + Math.random() * 0.008
      });
    }
    if (!foilRaf) stepFoil();
  }

  function stepFoil() {
    if (!foilCtx) return;
    foilCtx.clearRect(0, 0, fW, fH);
    for (let i = foilParts.length - 1; i >= 0; i--) {
      const p = foilParts[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.16;
      p.vx *= 0.985;
      p.rot += p.vRot;
      p.life -= p.decay;
      if (p.life <= 0 || p.y > fH + 30) {
        foilParts.splice(i, 1);
        continue;
      }
      foilCtx.save();
      foilCtx.translate(p.x, p.y);
      foilCtx.rotate(p.rot);
      foilCtx.globalAlpha = Math.max(0, p.life);
      foilCtx.fillStyle = p.color;
      foilCtx.beginPath();
      foilCtx.ellipse(0, 0, p.size * 1.25, p.size * 0.5, 0, 0, Math.PI * 2);
      foilCtx.fill();
      foilCtx.restore();
    }
    if (foilParts.length > 0) {
      foilRaf = requestAnimationFrame(stepFoil);
    } else {
      foilRaf = null;
      foilCtx.clearRect(0, 0, fW, fH);
    }
  }

  /* ========================================================================
     5. OPENING SCREEN, SCROLL PROGRESS & REVEAL CHOREOGRAPHY
     ======================================================================== */
  function initJourneyControls() {
    const opening = $("opening-screen");
    const enterBtn = $("enter-btn");
    const progressEl = $("read-progress");

    if (enterBtn && opening) {
      enterBtn.addEventListener("click", () => {
        opening.classList.add("is-leaving");
        document.body.classList.remove("is-curtain");
        window.scrollTo({ top: 0, behavior: "instant" });
        startMusic();
        setTimeout(() => { opening.hidden = true; }, 960);
      });
    }

    const replayBtn = $("btn-replay-story");
    if (replayBtn && opening) {
      replayBtn.addEventListener("click", () => {
        opening.hidden = false;
        opening.classList.remove("is-leaving");
        document.body.classList.add("is-curtain");
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    }

    window.addEventListener("scroll", () => {
      if (!progressEl) return;
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / docH) * 100));
      progressEl.style.width = `${pct}%`;
    }, { passive: true });

    const revealEls = document.querySelectorAll(".reveal");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    } else {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.14, rootMargin: "0px 0px -40px 0px" });
      revealEls.forEach((el) => obs.observe(el));
    }
  }

  /* ========================================================================
     6. MEMORY 02 DUAL PLATE SWITCHER & LIGHTBOX
     ======================================================================== */
  function initMemoriesUI() {
    const tabs = document.querySelectorAll("[data-mem02-plate]");
    const imgBike = $("mem02-img-bike");
    const imgTemple = $("mem02-img-temple");
    const plateLbl = $("mem02-plate-label");
    const lbBtn = $("mem02-lightbox-btn");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const mode = tab.dataset.mem02Plate;
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        if (mode === "temple") {
          imgBike?.classList.remove("is-active");
          imgTemple?.classList.add("is-active");
          if (plateLbl) plateLbl.textContent = "Golden Diyas • First Temple Visit";
          if (lbBtn) {
            lbBtn.dataset.lightboxSrc = "./assets/temple-visit.jpg";
            lbBtn.dataset.lightboxCap = "First Temple Visit — Pehli baar aapke saath mandir jaane ki chhoti si khwahish.";
          }
        } else {
          imgTemple?.classList.remove("is-active");
          imgBike?.classList.add("is-active");
          if (plateLbl) plateLbl.textContent = "Starry Road • Night Out";
          if (lbBtn) {
            lbBtn.dataset.lightboxSrc = "./assets/night-out.jpg";
            lbBtn.dataset.lightboxCap = "Memory 02 — Our Night Out under the starry sky.";
          }
        }
      });
    });

    // Lightbox modal for full-frame artwork inspection
    const lightbox = $("lightbox");
    const lbImg = $("lightbox-img");
    const lbCap = $("lightbox-cap");
    const lbClose = $("lightbox-close");

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.hidden = true;
      document.body.classList.remove("in-lightbox");
    }

    document.querySelectorAll("[data-lightbox-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!lightbox || !lbImg) return;
        lbImg.src = btn.dataset.lightboxSrc;
        lbImg.alt = btn.dataset.lightboxCap || "Memory illustration";
        if (lbCap) lbCap.textContent = btn.dataset.lightboxCap || "";
        lightbox.hidden = false;
        document.body.classList.add("in-lightbox");
      });
    });

    lbClose?.addEventListener("click", closeLightbox);
    lightbox?.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox && !lightbox.hidden) closeLightbox();
    });
  }

  /* ========================================================================
     7. REELS VAULT + INSTAGRAM-STYLE FULL-SCREEN SWIPEABLE REELS FEED
        Full-screen vertical snap feed with likes, mute & background audio ducking
     ======================================================================== */
  let reelsFeedApi = null;

  function initReelsFeed() {
    const feedEl = $("reels-feed");
    const scroller = $("reels-scroller");
    const closeBtn = $("reels-feed-close");
    const counterEl = $("reels-feed-counter");
    const navBtn = $("nav-reels-btn");
    const ctaBtn = $("open-reels-cta");
    if (!feedEl || !scroller || REELS.length === 0) return null;

    const LIKE_KEY = "madam_ji_reels_likes_v1";
    let likes = {};
    try { likes = JSON.parse(localStorage.getItem(LIKE_KEY) || "{}") || {}; } catch (_) {}
    const saveLikes = () => {
      try { localStorage.setItem(LIKE_KEY, JSON.stringify(likes)); } catch (_) {}
    };

    let isOpen = false;
    let globalMuted = false;
    let activeIdx = 0;
    let observer = null;
    let built = false;
    const slides = [];
    const videos = [];

    const updateMuteIcons = () => {
      scroller.querySelectorAll("[data-role='mute-btn']").forEach((btn) => {
        const wave = btn.querySelector("[data-role='sound-on']");
        const cross = btn.querySelector("[data-role='sound-off']");
        if (wave) wave.style.display = globalMuted ? "none" : "block";
        if (cross) cross.style.display = globalMuted ? "block" : "none";
        btn.setAttribute("aria-label", globalMuted ? "Unmute reels" : "Mute reels");
        const lbl = btn.parentElement.querySelector(".rf-action-lbl");
        if (lbl) lbl.textContent = globalMuted ? "Muted" : "Sound";
      });
      scroller.querySelectorAll(".rf-sound-chip").forEach((chip) => {
        chip.hidden = !globalMuted;
      });
    };

    const syncLikesUI = () => {
      slides.forEach((slide, i) => {
        const liked = Boolean(likes[REELS[i].id]);
        const likeBtn = slide.querySelector("[data-role='like-btn']");
        const likeLbl = slide.querySelector("[data-role='like-lbl']");
        if (likeBtn) {
          likeBtn.classList.toggle("is-liked", liked);
          likeBtn.setAttribute("aria-pressed", String(liked));
        }
        if (likeLbl) likeLbl.textContent = liked ? "Liked" : "Like";
      });
    };

    const toggleLike = (idx, forceLike = false) => {
      const reel = REELS[idx];
      const next = forceLike ? true : !likes[reel.id];
      likes[reel.id] = next;
      saveLikes();
      syncLikesUI();
      if (next) {
        const heartFx = slides[idx].querySelector("[data-role='heart-fx']");
        if (heartFx) {
          heartFx.classList.add("is-show");
          clearTimeout(heartFx._t);
          heartFx._t = setTimeout(() => heartFx.classList.remove("is-show"), 560);
        }
        fireFoil(window.innerWidth * 0.5, window.innerHeight * 0.45, 22);
      }
    };

    const playSlide = (idx) => {
      activeIdx = idx;
      counterEl.textContent = `${idx + 1} / ${REELS.length}`;

      videos.forEach((vid, i) => {
        if (i === idx && isOpen) {
          vid.preload = "auto";
          vid.muted = globalMuted;
          const p = vid.play();
          if (p && typeof p.catch === "function") {
            p.catch(() => {
              globalMuted = true;
              vid.muted = true;
              updateMuteIcons();
              vid.play().catch(() => {});
            });
          }
        } else {
          vid.pause();
          if (Math.abs(i - idx) === 1 && isOpen) vid.preload = "metadata";
        }
      });
    };

    const scrollToSlide = (idx) => {
      const clamped = Math.max(0, Math.min(REELS.length - 1, idx));
      slides[clamped]?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const buildFeed = () => {
      if (built) return;
      built = true;
      scroller.innerHTML = "";

      REELS.forEach((reel, idx) => {
        const slide = document.createElement("article");
        slide.className = "rf-slide";
        slide.dataset.idx = String(idx);
        const isVert = reel.aspect === "9/16";

        slide.innerHTML = `
          <div class="rf-stage">
            ${isVert ? "" : `<img class="rf-ambient" src="${reel.poster}" alt="" aria-hidden="true">`}
            <video
              class="rf-video ${isVert ? "is-vertical" : "is-wide"}"
              loop
              playsinline
              preload="${idx === 0 ? "auto" : "none"}"
              poster="${reel.poster}"
              aria-label="${reel.title}"
            >
              <source src="${reel.src}" type="video/mp4">
            </video>
            <div class="rf-scrim" aria-hidden="true"></div>

            <button type="button" class="rf-sound-chip" hidden aria-label="Tap for sound">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M11 5L6 9H2v6h4l5 4V5z"/>
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
              </svg>
              <span>Tap for sound</span>
            </button>

            <div class="rf-center-fx" data-role="play-fx" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor" data-role="fx-icon"><polygon points="8,5 19,12 8,19"/></svg>
            </div>
            <div class="rf-center-fx is-heart" data-role="heart-fx" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21s-7.5-4.8-9.5-9C.8 8.3 2.8 4.5 6.5 4.5c2 0 3.7 1.1 4.7 2.6h1.6c1-1.5 2.7-2.6 4.7-2.6 3.7 0 5.7 3.8 4 7.5-2 4.2-9.5 9-9.5 9z"/>
              </svg>
            </div>

            <div class="rf-info">
              <span class="rf-handle">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8Z"/>
                </svg>
                <span>@for.madam.ji &middot; ${reel.duration}</span>
              </span>
              <h3 class="rf-title">${reel.title}</h3>
              <p class="rf-caption">${reel.caption}</p>
              ${idx === 0 ? `<p class="rf-swipe-hint">Swipe up for next &uarr;</p>` : ""}
            </div>

            <div class="rf-rail">
              <div class="rf-action-wrap">
                <button type="button" class="rf-action" data-role="like-btn" aria-pressed="false" aria-label="Like ${reel.title}">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 21s-7.5-4.8-9.5-9C.8 8.3 2.8 4.5 6.5 4.5c2 0 3.7 1.1 4.7 2.6h1.6c1-1.5 2.7-2.6 4.7-2.6 3.7 0 5.7 3.8 4 7.5-2 4.2-9.5 9-9.5 9z"/>
                  </svg>
                </button>
                <span class="rf-action-lbl" data-role="like-lbl">Like</span>
              </div>

              <div class="rf-action-wrap">
                <button type="button" class="rf-action" data-role="mute-btn" aria-label="Mute reels">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M11 5L6 9H2v6h4l5 4V5z"/>
                    <path data-role="sound-on" d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/>
                    <path data-role="sound-off" d="M23 9l-6 6M17 9l6 6" style="display:none"/>
                  </svg>
                </button>
                <span class="rf-action-lbl">Sound</span>
              </div>

              ${idx > 0 ? `
                <button type="button" class="rf-action" data-role="prev-btn" aria-label="Previous reel">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M18 15l-6-6-6 6"/>
                  </svg>
                </button>
              ` : ""}

              ${idx < REELS.length - 1 ? `
                <button type="button" class="rf-action" data-role="next-btn" aria-label="Next reel">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M6 9l6 6 6-6"/>
                  </svg>
                </button>
              ` : ""}
            </div>

            <div class="rf-progress" aria-hidden="true">
              <div class="rf-progress-fill" data-role="progress-fill"></div>
            </div>
          </div>
        `;

        const vid = slide.querySelector("video");
        const playFx = slide.querySelector("[data-role='play-fx']");
        const fxIcon = slide.querySelector("[data-role='fx-icon']");
        const progFill = slide.querySelector("[data-role='progress-fill']");
        const soundChip = slide.querySelector(".rf-sound-chip");

        vid.addEventListener("timeupdate", () => {
          if (vid.duration > 0) {
            progFill.style.width = `${(vid.currentTime / vid.duration) * 100}%`;
          }
        });

        let lastTap = 0;
        let tapTimer = null;
        vid.addEventListener("click", () => {
          const now = Date.now();
          if (now - lastTap < 280) {
            clearTimeout(tapTimer);
            lastTap = 0;
            toggleLike(idx, true);
            return;
          }
          lastTap = now;
          tapTimer = setTimeout(() => {
            if (vid.paused) {
              vid.play().catch(() => {});
              fxIcon.innerHTML = `<polygon points="8,5 19,12 8,19"/>`;
            } else {
              vid.pause();
              fxIcon.innerHTML = `<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>`;
            }
            playFx.classList.add("is-show");
            clearTimeout(playFx._t);
            playFx._t = setTimeout(() => playFx.classList.remove("is-show"), 420);
          }, 240);
        });

        slide.querySelector("[data-role='like-btn']").addEventListener("click", () => toggleLike(idx, false));
        slide.querySelector("[data-role='mute-btn']").addEventListener("click", () => {
          globalMuted = !globalMuted;
          videos.forEach((v) => { v.muted = globalMuted; });
          updateMuteIcons();
        });
        soundChip.addEventListener("click", () => {
          globalMuted = false;
          videos.forEach((v) => { v.muted = false; });
          updateMuteIcons();
          vid.play().catch(() => {});
        });

        slide.querySelector("[data-role='prev-btn']")?.addEventListener("click", () => scrollToSlide(idx - 1));
        slide.querySelector("[data-role='next-btn']")?.addEventListener("click", () => scrollToSlide(idx + 1));

        slides.push(slide);
        videos.push(vid);
        scroller.appendChild(slide);
      });

      observer = new IntersectionObserver((entries) => {
        if (!isOpen) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.62) {
            playSlide(Number(entry.target.dataset.idx));
          }
        });
      }, { root: scroller, threshold: [0.62] });

      slides.forEach((s) => observer.observe(s));
      syncLikesUI();
      updateMuteIcons();
    };

    const onKey = (e) => {
      if (!isOpen) return;
      if (e.key === "Escape") { e.preventDefault(); closeFeed(); }
      else if (e.key === "ArrowDown" || e.key === "j") { e.preventDefault(); scrollToSlide(activeIdx + 1); }
      else if (e.key === "ArrowUp" || e.key === "k") { e.preventDefault(); scrollToSlide(activeIdx - 1); }
      else if (e.key === " ") {
        e.preventDefault();
        const v = videos[activeIdx];
        if (v) v.paused ? v.play().catch(() => {}) : v.pause();
      } else if (e.key === "m" || e.key === "M") {
        globalMuted = !globalMuted;
        videos.forEach((v) => { v.muted = globalMuted; });
        updateMuteIcons();
      }
    };

    const openFeed = (startIdx = 0, pushHash = true) => {
      buildFeed();
      isOpen = true;
      globalMuted = false;
      updateMuteIcons();
      pauseMusicTemporarily();

      feedEl.hidden = false;
      document.body.classList.add("in-reels");
      $("site-header")?.setAttribute("inert", "");
      $("story-main")?.setAttribute("inert", "");

      requestAnimationFrame(() => {
        feedEl.classList.add("is-open");
        slides[startIdx]?.scrollIntoView({ behavior: "instant", block: "start" });
        playSlide(startIdx);
        closeBtn.focus();
      });

      if (pushHash && location.hash !== "#reels-feed") {
        history.pushState({ reelsFeed: true }, "", "#reels-feed");
      }
      window.addEventListener("keydown", onKey);
    };

    const closeFeed = (fromPop = false) => {
      if (!isOpen) return;
      isOpen = false;
      videos.forEach((v) => v.pause());
      feedEl.classList.remove("is-open");
      document.body.classList.remove("in-reels");
      $("site-header")?.removeAttribute("inert");
      $("story-main")?.removeAttribute("inert");
      window.removeEventListener("keydown", onKey);

      setTimeout(() => {
        if (!isOpen) feedEl.hidden = true;
      }, 280);

      resumeMusicAfterReels();
      if (!fromPop && location.hash === "#reels-feed") {
        history.back();
      }
    };

    navBtn?.addEventListener("click", () => openFeed(0));
    ctaBtn?.addEventListener("click", () => openFeed(0));
    closeBtn.addEventListener("click", () => closeFeed(false));
    window.addEventListener("popstate", () => {
      if (isOpen && location.hash !== "#reels-feed") closeFeed(true);
    });

    return { openFeed, closeFeed };
  }

  function renderReelsVault() {
    const verticalGrid = $("reels-grid");
    const wideGrid = $("reels-wide-grid");
    const wideHead = $("reels-wide-head");
    if (!verticalGrid) return;

    verticalGrid.innerHTML = "";
    if (wideGrid) wideGrid.innerHTML = "";

    reelsFeedApi = initReelsFeed();

    REELS.forEach((reel, globalIdx) => {
      const num = String(globalIdx + 1).padStart(2, "0");
      const card = document.createElement("article");
      card.className = "reel-card" + (reel.aspect === "9/16" ? "" : " reel-card-wide");
      if (reel.aspect === "4/3") card.classList.add("reel-card-4x3");

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "reel-btn";
      btn.setAttribute("aria-label", `Open ${reel.title} in Reels feed`);
      btn.innerHTML = `
        <img class="reel-poster" src="${reel.poster}" alt="${reel.title}">
        <span class="reel-scrim" aria-hidden="true"></span>
        <span class="reel-media-top">
          <span class="reel-pill">Reel ${num}</span>
          <span class="reel-pill">${reel.duration}</span>
        </span>
        <span class="reel-media-play" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="9,6 19,12 9,18"/></svg>
        </span>
        <span class="reel-media-info">
          <span class="reel-media-title">${reel.title}</span>
          <span class="reel-media-cap">${reel.caption}</span>
        </span>
      `;
      btn.addEventListener("click", () => reelsFeedApi?.openFeed(globalIdx));
      card.appendChild(btn);

      if (reel.aspect === "9/16") verticalGrid.appendChild(card);
      else if (wideGrid) wideGrid.appendChild(card);
    });

    if (wideHead) wideHead.hidden = !REELS.some((r) => r.aspect !== "9/16");
  }

  /* ========================================================================
     8. PRAYER SECTION FIREWORKS & LIVE NEW YEAR 2027 STATUS
     ======================================================================== */
  function initPrayerFireworks() {
    const cdText = $("story-cd-text");
    const updateCd = () => {
      if (!cdText) return;
      const rem = NEW_YEAR_EPOCH - Date.now();
      if (rem <= 0) {
        cdText.textContent = "Happy New Year 2027 • May this year heal & brighten your world";
      } else {
        const s = Math.floor(rem / 1000);
        const h = Math.floor(s / 3600);
        const m = Math.floor((s % 3600) / 60);
        const sec = s % 60;
        cdText.textContent = `${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m ${String(sec).padStart(2, "0")}s until 2027`;
      }
    };
    updateCd();
    setInterval(updateCd, 1000);

    const canvas = $("prayer-fireworks");
    const ctx = canvas ? canvas.getContext("2d") : null;
    const section = $("prayer");
    if (!canvas || !ctx || !section) return;

    let W = 0;
    let H = 0;
    let rockets = [];
    let sparks = [];
    let inView = false;
    let autoTimer = null;

    function resize() {
      const r = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function launchRocket(tx = W * (0.18 + Math.random() * 0.64)) {
      const palette = ["#E5C38A", "#E6B2B6", "#FBF1F2", "#D94D6A"];
      rockets.push({
        x: tx,
        y: H,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -(7.2 + Math.random() * 3.4),
        targetY: H * (0.12 + Math.random() * 0.3),
        color: palette[Math.floor(Math.random() * palette.length)]
      });
    }

    function explode(x, y, color) {
      for (let i = 0; i < 42; i++) {
        const ang = (Math.PI * 2 * i) / 42 + (Math.random() - 0.5) * 0.14;
        const spd = 1.6 + Math.random() * 4.2;
        sparks.push({
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 1,
          decay: 0.012 + Math.random() * 0.01,
          r: 1.2 + Math.random() * 1.8,
          color: i % 4 === 0 ? "#FBF1F2" : color
        });
      }
    }

    function step() {
      if (inView || rockets.length > 0 || sparks.length > 0) {
        ctx.clearRect(0, 0, W, H);
        for (let i = rockets.length - 1; i >= 0; i--) {
          const rk = rockets[i];
          rk.x += rk.vx;
          rk.y += rk.vy;
          rk.vy += 0.06;
          ctx.fillStyle = rk.color;
          ctx.globalAlpha = 0.9;
          ctx.beginPath();
          ctx.arc(rk.x, rk.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
          if (rk.y <= rk.targetY || rk.vy >= 0) {
            explode(rk.x, rk.y, rk.color);
            rockets.splice(i, 1);
          }
        }
        for (let i = sparks.length - 1; i >= 0; i--) {
          const sp = sparks[i];
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.vy += 0.045;
          sp.vx *= 0.98;
          sp.life -= sp.decay;
          if (sp.life <= 0) {
            sparks.splice(i, 1);
            continue;
          }
          ctx.globalAlpha = sp.life;
          ctx.fillStyle = sp.color;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      requestAnimationFrame(step);
    }

    resize();
    window.addEventListener("resize", resize);
    if (!prefersReducedMotion) {
      step();
      if ("IntersectionObserver" in window) {
        new IntersectionObserver((entries) => {
          inView = entries[0].isIntersecting;
          if (inView && !autoTimer) {
            launchRocket();
            autoTimer = setInterval(() => {
              if (inView) launchRocket();
            }, 2400);
          }
        }, { threshold: 0.2 }).observe(section);
      }
    }

    $("btn-launch-fireworks")?.addEventListener("click", () => {
      launchRocket(W * 0.28);
      setTimeout(() => launchRocket(W * 0.52), 180);
      setTimeout(() => launchRocket(W * 0.72), 360);
      showToast("Here’s to your brightest year yet, Madam Ji");
    });
  }

  /* ========================================================================
     9. FINALE: 3D VELVET ROSE TILT, ORBITING PARTICLES, WA & KEEPSAKE CARD
     ======================================================================== */
  function initFinale() {
    const stage = $("finale-rose-stage");
    const tilt = $("finale-rose-tilt");
    if (stage && tilt && !prefersReducedMotion) {
      const updateTilt = (clientX, clientY) => {
        const r = stage.getBoundingClientRect();
        const nx = (clientX - (r.left + r.width / 2)) / (r.width / 2);
        const ny = (clientY - (r.top + r.height / 2)) / (r.height / 2);
        tilt.style.transform = `rotateY(${nx * 14}deg) rotateX(${-ny * 12}deg)`;
      };
      stage.addEventListener("pointermove", (e) => updateTilt(e.clientX, e.clientY));
      stage.addEventListener("pointerleave", () => { tilt.style.transform = "rotateY(0deg) rotateX(0deg)"; });
    }

    // Orbiting golden & rose-gold dust around the moon and rose
    const canvas = $("finale-particles");
    const ctx = canvas ? canvas.getContext("2d") : null;
    const section = $("finale");
    if (canvas && ctx && section && !prefersReducedMotion) {
      let W = 0;
      let H = 0;
      const dots = Array.from({ length: 42 }, (_, i) => ({
        ang: (Math.PI * 2 * i) / 42,
        radX: 110 + Math.random() * 190,
        radY: 80 + Math.random() * 150,
        spd: 0.002 + Math.random() * 0.0038,
        r: 1 + Math.random() * 2,
        color: i % 2 === 0 ? "#E6B2B6" : "#E5C38A"
      }));
      const resize = () => {
        const r = section.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = Math.max(1, r.width);
        H = Math.max(1, r.height);
        canvas.width = Math.floor(W * dpr);
        canvas.height = Math.floor(H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();
      window.addEventListener("resize", resize);
      const draw = () => {
        ctx.clearRect(0, 0, W, H);
        const cx = W * 0.5;
        const cy = H * 0.34;
        for (let i = 0; i < dots.length; i++) {
          const d = dots[i];
          d.ang += d.spd;
          const x = cx + Math.cos(d.ang) * d.radX;
          const y = cy + Math.sin(d.ang) * d.radY;
          ctx.globalAlpha = 0.25 + 0.5 * (0.5 + 0.5 * Math.sin(d.ang * 2.5));
          ctx.fillStyle = d.color;
          ctx.beginPath();
          ctx.arc(x, y, d.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        requestAnimationFrame(draw);
      };
      draw();
    }

    // Wire optional WhatsApp reply parameter (?wa=91XXXXXXXXXX)
    const waBtn = $("btn-reply-wa");
    if (waBtn) {
      const params = new URLSearchParams(window.location.search);
      const phone = (params.get("wa") || "").replace(/\D/g, "");
      const msg = "Happy New Year 2027 Samyak! Maine website poori dekhi...";
      waBtn.href = phone ? `https://wa.me/${phone}?text=${encodeURIComponent(msg)}` : `https://wa.me/?text=${encodeURIComponent(msg)}`;
    }

    // Downloadable 1080x1350 Keepsake Card PNG
    $("btn-save-card")?.addEventListener("click", () => {
      const cv = document.createElement("canvas");
      cv.width = 1080;
      cv.height = 1350;
      const c = cv.getContext("2d");

      const grad = c.createRadialGradient(540, 420, 60, 540, 675, 920);
      grad.addColorStop(0, "#440C1F");
      grad.addColorStop(0.55, "#19060E");
      grad.addColorStop(1, "#070306");
      c.fillStyle = grad;
      c.fillRect(0, 0, 1080, 1350);

      // Subtle golden inner border
      c.strokeStyle = "rgba(230, 178, 182, 0.38)";
      c.lineWidth = 2;
      c.strokeRect(64, 64, 952, 1222);
      c.strokeStyle = "rgba(229, 195, 138, 0.22)";
      c.strokeRect(82, 82, 916, 1186);

      // Glowing moon crest
      const moonG = c.createRadialGradient(540, 290, 10, 540, 290, 110);
      moonG.addColorStop(0, "#FFF6E6");
      moonG.addColorStop(0.45, "rgba(242, 220, 192, 0.65)");
      moonG.addColorStop(1, "rgba(230, 178, 182, 0)");
      c.fillStyle = moonG;
      c.beginPath();
      c.arc(540, 290, 110, 0, Math.PI * 2);
      c.fill();

      c.textAlign = "center";
      c.fillStyle = "#E5C38A";
      c.font = '600 24px "Plus Jakarta Sans", sans-serif';
      c.fillText("NEW YEAR 2027", 540, 470);

      c.fillStyle = "#FBF1F2";
      c.font = '500 76px "Cormorant Garamond", Georgia, serif';
      c.fillText("For My Madam Ji", 540, 570);

      c.fillStyle = "#E6B2B6";
      c.font = 'italic 38px "Cormorant Garamond", Georgia, serif';
      const lines = [
        "“Some people enter our lives unexpectedly...",
        "And slowly become a beautiful part",
        "of our hearts.”"
      ];
      lines.forEach((ln, i) => c.fillText(ln, 540, 690 + i * 54));

      c.fillStyle = "rgba(251, 241, 242, 0.84)";
      c.font = '400 32px "Cormorant Garamond", Georgia, serif';
      c.fillText("May 2027 heal your heart, bring peace", 540, 930);
      c.fillText("to your mind, and give you countless", 540, 976);
      c.fillText("reasons to smile.", 540, 1022);

      c.fillStyle = "#E5C38A";
      c.font = 'italic 34px "Cormorant Garamond", Georgia, serif';
      c.fillText("With lots of love & prayers,", 540, 1140);
      c.fillStyle = "#FBF1F2";
      c.font = '600 40px "Cormorant Garamond", Georgia, serif';
      c.fillText("Yours, Samyak.", 540, 1196);

      const url = cv.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = url;
      a.download = "for-madam-ji-new-year-2027.png";
      a.click();
      showToast("Keepsake card saved!");
    });
  }

  /* ========================================================================
     10. BOOT
     ======================================================================== */
  window.addEventListener("resize", () => {
    resizeAmbient();
    resizeFoil();
  });

  setupMusic();
  resizeAmbient();
  resizeFoil();
  if (!prefersReducedMotion) stepAmbient();
  initJourneyControls();
  initMemoriesUI();
  renderReelsVault();
  initPrayerFireworks();
  initFinale();
})();
