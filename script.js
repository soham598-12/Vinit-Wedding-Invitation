(() => {
  // Configurable Wedding Target Date
  const WEDDING_TARGET_DATE = new Date("2027-02-15T17:00:00+05:30");

  // =========================================
  // 1. HERO CHARACTER-BY-CHARACTER STAGGER
  // =========================================
  function prepareStaggeredNames() {
    const nameEls = document.querySelectorAll("[data-stagger-name]");
    nameEls.forEach((el, groupIdx) => {
      const text = el.getAttribute("data-stagger-name") || el.textContent.trim();
      el.textContent = "";
      const baseDelay = groupIdx === 0 ? 0.16 : 0.42;

      [...text].forEach((ch, idx) => {
        const span = document.createElement("span");
        span.className = "char";
        span.textContent = ch === " " ? "\u00A0" : ch;
        span.style.transitionDelay = `${(baseDelay + idx * 0.055).toFixed(3)}s`;
        el.appendChild(span);
      });
    });
  }

  // =========================================
  // 2. SPLASH ENVELOPE VIDEO & AUDIO UNLOCK
  // =========================================
  const splashOverlay = document.getElementById("splash-overlay");
  const envelopeVideo = document.getElementById("envelope-video");
  const heroContent = document.getElementById("hero-content");
  const bgMusic = document.getElementById("bg-music");
  const audioToggle = document.getElementById("audio-toggle");
  const iconSoundOn = document.getElementById("icon-sound-on");
  const iconSoundOff = document.getElementById("icon-sound-off");

  let splashOpened = false;
  let musicPlaying = false;

  function updateAudioUI(playing) {
    musicPlaying = playing;
    audioToggle.classList.toggle("is-playing", playing);
    audioToggle.setAttribute("aria-pressed", String(playing));
    iconSoundOn.classList.toggle("hidden", !playing);
    iconSoundOff.classList.toggle("hidden", playing);
  }

  function startMusic() {
    if (!bgMusic) return;
    bgMusic.volume = 0.45;
    const promise = bgMusic.play();
    if (promise && typeof promise.then === "function") {
      promise
        .then(() => updateAudioUI(true))
        .catch(() => updateAudioUI(false));
    }
  }

  audioToggle.addEventListener("click", () => {
    if (!bgMusic) return;
    if (musicPlaying) {
      bgMusic.pause();
      updateAudioUI(false);
    } else {
      startMusic();
    }
  });

  function finishSplashTransition() {
    if (!splashOverlay || splashOverlay.classList.contains("is-fading")) return;
    splashOverlay.classList.add("is-fading");
    document.body.classList.remove("splash-locked");
    setTimeout(() => {
      heroContent.classList.add("is-active");
    }, 260);
    setTimeout(() => {
      splashOverlay.style.display = "none";
    }, 1400);
  }

  function handleSplashOpen() {
    if (splashOpened) return;
    splashOpened = true;
    splashOverlay.classList.add("is-playing");
    startMusic();

    if (envelopeVideo) {
      envelopeVideo.currentTime = 0;
      const playPromise = envelopeVideo.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          finishSplashTransition();
        });
      }
      envelopeVideo.addEventListener("ended", finishSplashTransition, { once: true });
      // Safety fallback in case video stalls or finishes cleanly around ~2.6s
      setTimeout(finishSplashTransition, 2600);
    } else {
      finishSplashTransition();
    }
  }

  if (splashOverlay) {
    document.body.classList.add("splash-locked");
    splashOverlay.addEventListener("click", handleSplashOpen);
    splashOverlay.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleSplashOpen();
      }
    });
  }

  // =========================================
  // 3. GLOBAL FALLING PETALS (14 EDGE PETALS)
  // =========================================
  function createFallingPetals() {
    const layer = document.getElementById("petals-layer");
    if (!layer) return;

    const petalConfigs = [
      { left: 3, size: 14, drift: 16, dur: 11, delay: 0.2 },
      { left: 9, size: 12, drift: -14, dur: 14, delay: 2.1 },
      { left: 14, size: 16, drift: 18, dur: 12.5, delay: 4.3 },
      { left: 5, size: 13, drift: 12, dur: 15.2, delay: 5.5 },
      { left: 11, size: 15, drift: -16, dur: 10.4, delay: 1.4 },
      { left: 2, size: 11, drift: 14, dur: 13.8, delay: 3.6 },
      { left: 8, size: 14, drift: -12, dur: 9.8, delay: 0.8 },
      { left: 86, size: 15, drift: -18, dur: 11.6, delay: 0.5 },
      { left: 91, size: 12, drift: 14, dur: 14.5, delay: 2.7 },
      { left: 95, size: 16, drift: -15, dur: 10.8, delay: 4.8 },
      { left: 88, size: 13, drift: -12, dur: 13.2, delay: 1.9 },
      { left: 93, size: 14, drift: 12, dur: 15.8, delay: 3.1 },
      { left: 84, size: 11, drift: -16, dur: 12.0, delay: 5.1 },
      { left: 96, size: 13, drift: -10, dur: 9.5, delay: 1.1 }
    ];

    const svgNS = "http://www.w3.org/2000/svg";
    petalConfigs.forEach((cfg) => {
      const wrap = document.createElement("div");
      wrap.className = "petal";
      wrap.style.left = `${cfg.left}%`;
      wrap.style.width = `${cfg.size}px`;
      wrap.style.height = `${Math.round(cfg.size * 1.35)}px`;
      wrap.style.setProperty("--drift", `${cfg.drift}px`);
      wrap.style.setProperty("--dur", `${cfg.dur}s`);
      wrap.style.setProperty("--delay", `${cfg.delay}s`);

      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("viewBox", "0 0 24 32");
      svg.setAttribute("width", "100%");
      svg.setAttribute("height", "100%");
      svg.setAttribute("fill", "none");

      const p1 = document.createElementNS(svgNS, "path");
      p1.setAttribute("d", "M12 2 C6 7, 3 17, 12 30 C21 17, 18 7, 12 2 Z");
      p1.setAttribute("fill", "#C8195E");
      p1.setAttribute("fill-opacity", "0.75");
      p1.setAttribute("stroke", "#8B1848");
      p1.setAttribute("stroke-width", "0.7");

      const p2 = document.createElementNS(svgNS, "path");
      p2.setAttribute("d", "M12 4 C11 11, 10 19, 12 28");
      p2.setAttribute("stroke", "#8B1848");
      p2.setAttribute("stroke-width", "0.6");
      p2.setAttribute("stroke-linecap", "round");
      p2.setAttribute("opacity", "0.8");

      const p3 = document.createElementNS(svgNS, "path");
      p3.setAttribute("d", "M12 11 Q8 14 6 17");
      p3.setAttribute("stroke", "#8B1848");
      p3.setAttribute("stroke-width", "0.45");
      p3.setAttribute("stroke-linecap", "round");
      p3.setAttribute("opacity", "0.6");

      const p4 = document.createElementNS(svgNS, "path");
      p4.setAttribute("d", "M12 16 Q16 19 18 22");
      p4.setAttribute("stroke", "#8B1848");
      p4.setAttribute("stroke-width", "0.45");
      p4.setAttribute("stroke-linecap", "round");
      p4.setAttribute("opacity", "0.6");

      svg.append(p1, p2, p3, p4);
      wrap.appendChild(svg);
      layer.appendChild(wrap);
    });
  }

  // =========================================
  // 4. SMOOTH SCROLL BUTTONS
  // =========================================
  document.querySelectorAll("[data-scroll-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const selector = btn.getAttribute("data-scroll-target");
      const target = selector ? document.querySelector(selector) : null;
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // =========================================
  // 5. WELCOME SCROLL PULL-DOWN INTERACTION
  // =========================================
  const pullTrigger = document.getElementById("scroll-pull-trigger");
  const parchmentScroll = document.getElementById("parchment-scroll");
  let scrollOpened = false;

  function openWelcomeScroll() {
    if (scrollOpened) return;
    scrollOpened = true;
    pullTrigger.classList.add("is-hidden");
    pullTrigger.setAttribute("aria-expanded", "true");
    parchmentScroll.classList.add("is-open");
  }

  if (pullTrigger && parchmentScroll) {
    pullTrigger.addEventListener("click", openWelcomeScroll);
    pullTrigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openWelcomeScroll();
      }
    });

    // Support drag-down gesture on mobile/desktop
    let dragStartY = null;
    pullTrigger.addEventListener("pointerdown", (e) => {
      dragStartY = e.clientY;
    });
    window.addEventListener("pointermove", (e) => {
      if (dragStartY === null || scrollOpened) return;
      const dy = Math.max(0, Math.min(90, e.clientY - dragStartY));
      pullTrigger.style.transform = `translate(-50%, ${dy}px)`;
      if (dy > 42) {
        dragStartY = null;
        pullTrigger.style.transform = "";
        openWelcomeScroll();
      }
    });
    window.addEventListener("pointerup", () => {
      if (dragStartY !== null) {
        dragStartY = null;
        if (!scrollOpened) {
          pullTrigger.style.transform = "";
        }
      }
    });
  }

  // =========================================
  // 6. VENUE QR CODE SVG (MAGENTA PATTERN)
  // =========================================
  // =========================================
  // 7. FEBRUARY 2027 CALENDAR GRID & POINTER
  // =========================================
  function buildCalendar() {
    const container = document.getElementById("calendar-days");
    if (!container) return;

    // February 1, 2027 is a Monday (1 offset) and has 28 days
    const totalDays = 28;
    const targetDay = 15;
    const ns = "http://www.w3.org/2000/svg";

    const offset = new Date(2027, 1, 1).getDay();
    for (let i = 0; i < offset; i++) {
      const blank = document.createElement("div");
      blank.className = "cal-day";
      blank.setAttribute("aria-hidden", "true");
      container.appendChild(blank);
    }

    for (let day = 1; day <= totalDays; day++) {
      const cell = document.createElement("div");
      cell.className = "cal-day";

      if (day === targetDay) {
        cell.classList.add("is-target");
        cell.id = "cal-target-day";

        const wrap = document.createElement("div");
        wrap.className = "cal-target-wrap";

        const svg = document.createElementNS(ns, "svg");
        svg.setAttribute("viewBox", "0 0 24 24");
        svg.setAttribute("class", "cal-heart-svg");

        const path = document.createElementNS(ns, "path");
        path.setAttribute(
          "d",
          "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        );
        path.setAttribute("class", "cal-heart-path");
        svg.appendChild(path);

        const span = document.createElement("span");
        span.textContent = String(day);
        wrap.append(svg, span);
        cell.appendChild(wrap);
      } else {
        cell.textContent = String(day);
      }
      container.appendChild(cell);
    }
  }

  function positionCalendarArrow() {
    const box = document.getElementById("calendar-grid-box");
    const target = document.getElementById("cal-target-day");
    const pathEl = document.getElementById("calendar-arrow-path");
    const pointerImg = document.getElementById("calendar-pointer-img");
    if (!box || !target || !pathEl || !pointerImg) return;

    const bRect = box.getBoundingClientRect();
    const tRect = target.getBoundingClientRect();
    const startX = bRect.width * 0.56;
    const startY = 30;
    const endX = tRect.left - bRect.left + tRect.width / 2 - 14;
    const endY = tRect.top - bRect.top + tRect.height / 2 - 14;

    const ctrlX = bRect.width * 0.64;
    const ctrlY = (startY + endY) * 0.52;

    pathEl.setAttribute("d", `M ${startX} ${startY} Q ${ctrlX} ${ctrlY} ${endX} ${endY}`);
    pointerImg.style.left = `${startX - 16}px`;
    pointerImg.style.top = `${startY - 12}px`;

    const calCard = document.getElementById("calendar-card");
    if (calCard && calCard.classList.contains("is-visible")) {
      pointerImg.style.opacity = "1";
      pointerImg.style.transform = `translate(${endX - startX}px, ${endY - startY}px) rotate(12deg)`;
    }
  }

  // =========================================
  // 8. INTERSECTION OBSERVER SCROLL REVEALS
  // =========================================
  function setupScrollReveals() {
    const items = document.querySelectorAll(
      ".reveal-on-scroll, .reveal-polaroid, #calendar-card"
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (entry.target.id === "calendar-card") {
              setTimeout(positionCalendarArrow, 120);
            }
          }
        });
      },
      { threshold: 0.06 }
    );

    items.forEach((item) => observer.observe(item));
    window.addEventListener("resize", positionCalendarArrow);
  }

  // =========================================
  // 10. LIVE COUNTDOWN TIMER
  // =========================================
  function startCountdown() {
    const units = ['months','weeks','days','hours'];
    const els = units.map(x => document.getElementById('cd-' + x));
    if (els.some(x => !x)) return;
    function update() {
      const now = Date.now(), target = WEDDING_TARGET_DATE.getTime();
      let months = 0, cursor = target;
      while (cursor > now) {
        const prev = new Date(cursor);
        prev.setUTCMonth(prev.getUTCMonth() - 1);
        if (prev.getTime() < now) break;
        cursor = prev.getTime(); months++;
      }
      const hours = Math.max(0, Math.floor((cursor - now) / 3600000));
      const values = [months, Math.floor(hours / 168), Math.floor(hours / 24) % 7, hours % 24];
      els.forEach((el,i) => el.textContent = String(values[i]).padStart(2,'0'));
    }
    update(); setInterval(update, 1000);
  }

  // =========================================
  // 11. FOOTER SHARE BUTTON
  // =========================================
  function setupShare() {
    const shareBtn = document.getElementById("share-invite-btn");
    const feedback = document.getElementById("share-feedback");
    if (!shareBtn || !feedback) return;

    shareBtn.addEventListener("click", async () => {
      const shareData = {
        title: "Vinit & Hershini — Wedding Invitation",
        text: "You're invited to celebrate the wedding of Vinit & Hershini on 15 February 2027!",
        url: window.location.href
      };
      try {
        if (navigator.share) {
          await navigator.share(shareData);
        } else if (navigator.clipboard) {
          await navigator.clipboard.writeText(window.location.href);
          feedback.textContent = "Invitation link copied!";
          setTimeout(() => {
            feedback.textContent = "";
          }, 2400);
        }
      } catch (_) {
        // User dismissed share dialog
      }
    });
  }

  // =========================================
  // INITIALIZE ALL MODULES
  // =========================================
  prepareStaggeredNames();
  createFallingPetals();
  buildCalendar();
  setupScrollReveals();

  startCountdown();
  setupShare();
})();
