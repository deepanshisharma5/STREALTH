(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Enable progressive reveal only when JS runs
  document.documentElement.classList.add("js-enabled");

  /* ------------------------------------------------------------------
     1. Mobile Navigation Toggle
  ------------------------------------------------------------------ */
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  function setMenuOpen(open) {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute("aria-expanded", String(open));
    primaryNav.classList.toggle("is-open", open);
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------
     2. Active Nav Highlight on Scroll
  ------------------------------------------------------------------ */
  const trackedSections = navLinks
    .map((link) => {
      const id = link.getAttribute("href")?.slice(1);
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  function updateActiveNav() {
    const scrollPos = window.scrollY + 130;
    let currentId = "";

    for (const section of trackedSections) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    }

    navLinks.forEach((link) => {
      const matches = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("is-active", matches);
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  /* ------------------------------------------------------------------
     3. Fade-in on Scroll
  ------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------
     4. Features Tabbed Explorer
  ------------------------------------------------------------------ */
  const featureData = {
    gather: {
      title: "Gather",
      badgeText: "Demo data",
      badgeClass: "status-demo",
      description:
        "Feed, 24-hour stories, posts, care reactions, and comments for sharing wellness moments with your circle.",
      highlights: [
        "24-hour wellness stories",
        "Posts with care reactions and comments",
        "Social sharing built around everyday wellbeing"
      ],
      image: "images/app-gather.png",
      alt: "Gather module prototype screenshot showing wellness feed and 24-hour stories"
    },
    checkin: {
      title: "Daily Check-in",
      badgeText: "Working prototype",
      badgeClass: "status-proto",
      description:
        "Log mood, sleep, hydration, and activity in one place and review 7-day trends.",
      highlights: [
        "Quick daily logging for mood, sleep, water, and activity",
        "7-day trend overview to spot habits over time",
        "Feeds directly into your Health Twin score"
      ],
      image: "images/app-home.png",
      alt: "Daily Check-in module prototype screenshot showing mood, sleep, water, activity, and 7-day trends"
    },
    twin: {
      title: "Health Twin / Twin AI",
      badgeText: "Working prototype, offline demo",
      badgeClass: "status-proto",
      description:
        "One companion you can talk or type to (with Voice ON/OFF and English, Hindi, or Hinglish support) that summarises only the data you permit.",
      highlights: [
        "Conversational companion grounded in your check-ins",
        "Voice narration and English / Hindi / Hinglish support",
        "Reads only the data categories you explicitly allow"
      ],
      image: "images/app-twin.png",
      alt: "Health Twin / Twin AI module prototype screenshot showing companion conversation and permitted data summary"
    },
    whisper: {
      title: "Whisper",
      badgeText: "Demo data",
      badgeClass: "status-demo",
      description:
        "Camera snaps with live filter lenses, streaks, and anonymous peer-support rooms (18+, moderation is planned before real launch).",
      highlights: [
        "Camera snaps with filter lenses and wellness streaks",
        "Anonymous peer-support rooms for 18+ users",
        "Moderation is planned before real launch"
      ],
      image: "images/app-whisper.png",
      alt: "Whisper module prototype screenshot showing snaps, streaks, and anonymous peer-support rooms"
    },
    bloom: {
      title: "Bloom (Pictorial Edition)",
      badgeText: "Working prototype",
      badgeClass: "status-proto",
      description:
        "Optional cycle tracking with a personalized setup, interactive Lotus Cycle Wheel, pictorial flow/symptom cards, and PCOS/PCOD balance gauges. Not contraception.",
      highlights: [
        "Optional module you can enable or keep off",
        "Interactive Lotus Cycle Wheel, hormonal curve, and pictorial symptom cards",
        "Clearly scoped for wellness tracking, not contraception"
      ],
      image: "images/app-bloom.png",
      alt: "Bloom module prototype screenshot showing optional cycle tracking, symptoms, and estimates"
    },
    profile: {
      title: "Profile",
      badgeText: "Working prototype",
      badgeClass: "status-proto",
      description:
        "Your personal STREALTh identity with Health Twin stage badge, bio, followers/following, and your Gather posts grid.",
      highlights: [
        "Shows your @handle, bio, and current Health Twin stage",
        "Manage followers, following, and discover friends",
        "Direct access to settings, account controls, and Gather posts"
      ],
      image: "images/app-profile.png",
      alt: "STREALTh Profile screen showing @aanya_sharma, followers, following, and Gather posts"
    }
  };

  const tabButtons = Array.from(document.querySelectorAll(".feature-tab"));
  const featureBadge = document.getElementById("feature-badge");
  const featureTitle = document.getElementById("feature-title");
  const featureDescription = document.getElementById("feature-description");
  const featureHighlights = document.getElementById("feature-highlights");
  const featureImage = document.getElementById("feature-image");
  const featurePanel = document.getElementById("panel-feature");

  function selectFeature(key) {
    const data = featureData[key];
    if (!data) return;

    tabButtons.forEach((btn) => {
      const isSelected = btn.dataset.feature === key;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-selected", String(isSelected));
      if (isSelected && featurePanel) {
        featurePanel.setAttribute("aria-labelledby", btn.id);
      }
    });

    if (featureBadge) {
      featureBadge.textContent = data.badgeText;
      featureBadge.className = `status-badge ${data.badgeClass}`;
    }
    if (featureTitle) featureTitle.textContent = data.title;
    if (featureDescription) featureDescription.textContent = data.description;
    if (featureHighlights) {
      featureHighlights.innerHTML = data.highlights.map((item) => `<li>${item}</li>`).join("");
    }
    if (featureImage) {
      featureImage.src = data.image;
      featureImage.alt = data.alt;
    }
  }

  tabButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => selectFeature(btn.dataset.feature));

    btn.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const dir = event.key === "ArrowRight" ? 1 : -1;
      const nextIndex = (index + dir + tabButtons.length) % tabButtons.length;
      tabButtons[nextIndex].focus();
      selectFeature(tabButtons[nextIndex].dataset.feature);
    });
  });

  /* ------------------------------------------------------------------
     5. Health Twin Interactive Demo
  ------------------------------------------------------------------ */
  const sliderDays = document.getElementById("slider-days");
  const sliderSleep = document.getElementById("slider-sleep");
  const sliderWater = document.getElementById("slider-water");
  const sliderActivity = document.getElementById("slider-activity");
  const sliderTotalDays = document.getElementById("slider-total-days");

  const valDays = document.getElementById("val-days");
  const valSleep = document.getElementById("val-sleep");
  const valWater = document.getElementById("val-water");
  const valActivity = document.getElementById("val-activity");
  const valTotalDays = document.getElementById("val-total-days");

  const twinScoreEl = document.getElementById("twin-score");
  const twinStageBadge = document.getElementById("twin-stage-badge");
  const twinStageSummary = document.getElementById("twin-stage-summary");
  const twinSvgWrap = document.getElementById("twin-svg-wrap");

  const scoreConsistencyEl = document.getElementById("score-consistency");
  const scoreSleepEl = document.getElementById("score-sleep");
  const scoreWaterEl = document.getElementById("score-water");
  const scoreActivityEl = document.getElementById("score-activity");

  const wingLeft = document.getElementById("bird-wing-left");
  const wingRight = document.getElementById("bird-wing-right");
  const birdTail = document.getElementById("bird-tail");
  const birdAura = document.getElementById("bird-aura");
  const birdRing = document.getElementById("bird-ring");
  const birdSparkles = document.getElementById("bird-sparkles");
  const stageSteps = Array.from(document.querySelectorAll(".stage-step"));

  const stageSpecs = {
    hatchling: {
      label: "Stage 1 · Hatchling",
      summary: "Just hatched! Log habits and reach score 40+ with 3 total days to grow into Fledgling.",
      wingLeft: "M90 122 C76 122 76 136 90 138 Z",
      wingRight: "M170 122 C184 122 184 136 170 138 Z",
      tail: "M125 154 L122 164 L130 160 L138 164 L135 154 Z",
      auraOpacity: "0.18",
      ringOpacity: "0",
      sparklesOpacity: "0"
    },
    fledgling: {
      label: "Stage 2 · Fledgling",
      summary: "Growing stronger! Reach score 65+ and 7 total days logged to unlock Flyer.",
      wingLeft: "M88 118 C62 112 56 135 86 142 Z",
      wingRight: "M172 118 C198 112 204 135 174 142 Z",
      tail: "M122 152 L114 170 L130 163 L146 170 L138 152 Z",
      auraOpacity: "0.35",
      ringOpacity: "0",
      sparklesOpacity: "0"
    },
    flyer: {
      label: "Stage 3 · Flyer",
      summary: "Wings spread wide! Reach score 85+ and 14 total days logged to become Radiant.",
      wingLeft: "M88 116 C48 86 36 126 84 144 Z",
      wingRight: "M172 116 C212 86 224 126 176 144 Z",
      tail: "M120 152 L106 176 L130 165 L154 176 L140 152 Z",
      auraOpacity: "0.55",
      ringOpacity: "0.35",
      sparklesOpacity: "0"
    },
    radiant: {
      label: "Stage 4 · Radiant",
      summary: "Full wingspan and radiant glow! Your consistent habits keep your Health Twin thriving.",
      wingLeft: "M88 114 C36 62 20 120 84 146 Z",
      wingRight: "M172 114 C224 62 240 120 176 146 Z",
      tail: "M118 150 L98 182 L130 168 L162 182 L142 150 Z",
      auraOpacity: "0.9",
      ringOpacity: "0.75",
      sparklesOpacity: "1"
    }
  };

  function updateTwinDemo() {
    if (!sliderDays || !sliderSleep || !sliderWater || !sliderActivity || !sliderTotalDays) return;

    const daysLogged = Number(sliderDays.value);
    const sleepPct = Number(sliderSleep.value);
    const glasses = Number(sliderWater.value);
    const activePct = Number(sliderActivity.value);
    const totalDays = Number(sliderTotalDays.value);

    if (valDays) valDays.textContent = `${daysLogged} / 7 days`;
    if (valSleep) valSleep.textContent = `${sleepPct}%`;
    if (valWater) valWater.textContent = `${glasses} / 8 glasses`;
    if (valActivity) valActivity.textContent = `${activePct}%`;
    if (valTotalDays) valTotalDays.textContent = `${totalDays} ${totalDays === 1 ? "day" : "days"}`;

    const consistency = (daysLogged / 7) * 25;
    const sleep = (sleepPct / 100) * 25;
    const water = Math.min(glasses / 8, 1) * 25;
    const activity = (activePct / 100) * 25;

    const totalScore = daysLogged === 0 ? 0 : Math.round(consistency + sleep + water + activity);

    if (twinScoreEl) twinScoreEl.textContent = String(totalScore);
    if (scoreConsistencyEl) scoreConsistencyEl.textContent = `${daysLogged === 0 ? 0 : Math.round(consistency)} / 25`;
    if (scoreSleepEl) scoreSleepEl.textContent = `${daysLogged === 0 ? 0 : Math.round(sleep)} / 25`;
    if (scoreWaterEl) scoreWaterEl.textContent = `${daysLogged === 0 ? 0 : Math.round(water)} / 25`;
    if (scoreActivityEl) scoreActivityEl.textContent = `${daysLogged === 0 ? 0 : Math.round(activity)} / 25`;

    let stageKey = "hatchling";
    if (totalScore >= 85 && totalDays >= 14) {
      stageKey = "radiant";
    } else if (totalScore >= 65 && totalDays >= 7) {
      stageKey = "flyer";
    } else if (totalScore >= 40 && totalDays >= 3) {
      stageKey = "fledgling";
    }

    const spec = stageSpecs[stageKey];
    if (twinSvgWrap) twinSvgWrap.dataset.stage = stageKey;
    if (twinStageBadge) twinStageBadge.textContent = spec.label;
    if (twinStageSummary) twinStageSummary.textContent = spec.summary;

    if (wingLeft) wingLeft.setAttribute("d", spec.wingLeft);
    if (wingRight) wingRight.setAttribute("d", spec.wingRight);
    if (birdTail) birdTail.setAttribute("d", spec.tail);
    if (birdAura) birdAura.setAttribute("opacity", spec.auraOpacity);
    if (birdRing) birdRing.setAttribute("opacity", spec.ringOpacity);
    if (birdSparkles) birdSparkles.setAttribute("opacity", spec.sparklesOpacity);

    stageSteps.forEach((step) => {
      step.classList.toggle("is-current", step.dataset.stageStep === stageKey);
    });
  }

  [sliderDays, sliderSleep, sliderWater, sliderActivity, sliderTotalDays].forEach((slider) => {
    if (slider) slider.addEventListener("input", updateTwinDemo);
  });
  updateTwinDemo();

  /* ------------------------------------------------------------------
     6. Animated Counters (Why Now)
  ------------------------------------------------------------------ */
  const counters = document.querySelectorAll("[data-counter]");

  function formatCounter(el, value) {
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const decimals = Number(el.dataset.decimals || 0);
    return `${prefix}${value.toFixed(decimals)}${suffix}`;
  }

  function animateCounter(el) {
    const target = Number(el.dataset.target);
    if (Number.isNaN(target)) return;

    if (prefersReducedMotion) {
      el.textContent = formatCounter(el, target);
      return;
    }

    const duration = 1100;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = formatCounter(el, target * eased);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = formatCounter(el, target);
      }
    }

    requestAnimationFrame(step);
  }

  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    counters.forEach((counter) => counterObserver.observe(counter));
  }

  /* ------------------------------------------------------------------
     7. Guided Walkthrough Demo Player (Twin Avatar + App Screens)
  ------------------------------------------------------------------ */
  const demoScenes = [
    {
      label: "Scene 1 of 6 · Gather",
      text: "Hi! I'm your Health Twin. STREALTh opens on Gather, your social wellness feed with 24-hour stories, posts, and care reactions from your circle.",
      image: "images/app-gather.png",
      alt: "STREALTh Gather feed and 24-hour stories interface"
    },
    {
      label: "Scene 2 of 6 · Daily Check-in",
      text: "In Check-in, you log mood, sleep, hydration, and activity — growing your Health Twin from Hatchling to Radiant and seeing friends' live health wins.",
      image: "images/app-home.png",
      alt: "STREALTh Daily Check-in interface"
    },
    {
      label: "Scene 3 of 6 · Whisper",
      text: "Whisper brings camera snaps with filter lenses, streaks, and 18+ anonymous peer-support rooms, with moderation planned before real launch.",
      image: "images/app-whisper.png",
      alt: "STREALTh Whisper snaps and anonymous rooms interface"
    },
    {
      label: "Scene 4 of 6 · Health Twin AI",
      text: "Twin AI lets you talk or type in English, Hindi, or Hinglish with Voice ON or OFF, summarising only the data you permit.",
      image: "images/app-twin.png",
      alt: "STREALTh Health Twin AI conversation interface"
    },
    {
      label: "Scene 5 of 6 · Bloom & Privacy",
      text: "Bloom offers optional pictorial cycle tracking, symptom cards, and PCOS wellness logs — never contraception. Your data stays yours, never used for ads.",
      image: "images/app-bloom.png",
      alt: "STREALTh Bloom optional cycle tracking interface"
    },
    {
      label: "Scene 6 of 6 · Profile",
      text: "Your Profile brings together your Health Twin stage, followers, following, and Gather moments under one roof — with full control over your account.",
      image: "images/app-profile.png",
      alt: "STREALTh Profile screen showing @aanya_sharma, followers, and Gather posts"
    }
  ];

  const SCENE_DURATION = 9; // seconds per scene
  const TOTAL_DURATION = demoScenes.length * SCENE_DURATION;

  const demoAvatarWrap = document.getElementById("demo-avatar-wrap");
  const demoSpeakingPill = document.getElementById("demo-speaking-pill");
  const demoSceneLabel = document.getElementById("demo-scene-label");
  const demoCaptionText = document.getElementById("demo-caption-text");
  const demoScreenImg = document.getElementById("demo-screen-img");
  const demoChapters = Array.from(document.querySelectorAll(".demo-chapter"));
  const demoPlayBtn = document.getElementById("demo-play-btn");
  const demoPlayIcon = document.getElementById("demo-play-icon");
  const demoPlayLabel = document.getElementById("demo-play-label");
  const demoRestartBtn = document.getElementById("demo-restart-btn");
  const demoVoiceBtn = document.getElementById("demo-voice-btn");
  const demoVoiceLabel = document.getElementById("demo-voice-label");
  const demoProgressBar = document.getElementById("demo-progress-bar");
  const demoProgressFill = document.getElementById("demo-progress-fill");
  const demoTimeEl = document.getElementById("demo-time");

  let demoElapsed = 0;
  let demoPlaying = false;
  let demoTimer = null;
  let activeSceneIndex = 0;
  let voiceEnabled = true;
  let currentUtterance = null;
  let speechAdvanceTimeout = null;

  function formatSeconds(sec) {
    const whole = Math.floor(sec);
    const m = Math.floor(whole / 60);
    const s = String(whole % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function stopSpeech() {
    if (speechAdvanceTimeout) {
      clearTimeout(speechAdvanceTimeout);
      speechAdvanceTimeout = null;
    }
    currentUtterance = null;
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  function speakScene(index) {
    if (!voiceEnabled || !("speechSynthesis" in window)) return;
    stopSpeech();
    const utterance = new SpeechSynthesisUtterance(demoScenes[index].text);
    utterance.lang = "en-US";
    utterance.rate = 0.98;
    utterance.pitch = 1.04;
    currentUtterance = utterance;

    utterance.onend = () => {
      if (!demoPlaying || !voiceEnabled || currentUtterance !== utterance) return;
      speechAdvanceTimeout = setTimeout(() => {
        if (!demoPlaying || !voiceEnabled) return;
        const nextIndex = index + 1;
        if (nextIndex < demoScenes.length) {
          demoElapsed = nextIndex * SCENE_DURATION;
          renderScene(nextIndex, true);
          updateDemoProgress();
        } else {
          demoElapsed = TOTAL_DURATION;
          updateDemoProgress();
          pauseDemo();
        }
      }, 350);
    };

    window.speechSynthesis.speak(utterance);
  }

  function renderScene(index, shouldSpeak) {
    const scene = demoScenes[index];
    if (!scene) return;
    activeSceneIndex = index;

    if (demoSceneLabel) demoSceneLabel.textContent = scene.label;
    if (demoCaptionText) demoCaptionText.textContent = `"${scene.text}"`;
    if (demoScreenImg) {
      demoScreenImg.src = scene.image;
      demoScreenImg.alt = scene.alt;
    }

    demoChapters.forEach((btn, i) => {
      btn.classList.toggle("is-active", i === index);
    });

    if (shouldSpeak && demoPlaying) {
      speakScene(index);
    }
  }

  function updateDemoProgress() {
    const pct = Math.min((demoElapsed / TOTAL_DURATION) * 100, 100);
    if (demoProgressFill) demoProgressFill.style.width = `${pct}%`;
    if (demoProgressBar) demoProgressBar.setAttribute("aria-valuenow", String(Math.round(pct)));
    if (demoTimeEl) demoTimeEl.textContent = `${formatSeconds(demoElapsed)} / ${formatSeconds(TOTAL_DURATION)}`;

    if (!voiceEnabled || !("speechSynthesis" in window)) {
      const newScene = Math.min(Math.floor(demoElapsed / SCENE_DURATION), demoScenes.length - 1);
      if (newScene !== activeSceneIndex) {
        renderScene(newScene, true);
      }
    }
  }

  function setPlayingState(playing) {
    demoPlaying = playing;
    if (demoAvatarWrap) demoAvatarWrap.classList.toggle("is-speaking", playing);
    if (demoSpeakingPill) demoSpeakingPill.textContent = playing ? "Speaking" : (demoElapsed >= TOTAL_DURATION ? "Finished" : "Paused");
    if (demoPlayIcon) demoPlayIcon.innerHTML = playing ? "&#10074;&#10074;" : "&#9654;";
    if (demoPlayLabel) demoPlayLabel.textContent = playing ? "Pause" : (demoElapsed >= TOTAL_DURATION ? "Replay Demo" : "Play Demo");
  }

  function pauseDemo() {
    if (demoTimer) {
      clearInterval(demoTimer);
      demoTimer = null;
    }
    stopSpeech();
    setPlayingState(false);
  }

  function playDemo() {
    if (demoElapsed >= TOTAL_DURATION) {
      demoElapsed = 0;
      renderScene(0, false);
    }
    setPlayingState(true);
    speakScene(activeSceneIndex);

    demoTimer = setInterval(() => {
      if (voiceEnabled && ("speechSynthesis" in window)) {
        // Let utterance.onend advance to the next scene so speech never cuts off mid-sentence
        const sceneCap = (activeSceneIndex + 0.96) * SCENE_DURATION;
        demoElapsed = Math.min(demoElapsed + 0.2, sceneCap);
        updateDemoProgress();
      } else {
        demoElapsed = Math.min(demoElapsed + 0.2, TOTAL_DURATION);
        updateDemoProgress();
        if (demoElapsed >= TOTAL_DURATION) {
          pauseDemo();
        }
      }
    }, 200);
  }

  if (demoPlayBtn) {
    demoPlayBtn.addEventListener("click", () => {
      if (demoPlaying) {
        pauseDemo();
      } else {
        playDemo();
      }
    });
  }

  if (demoRestartBtn) {
    demoRestartBtn.addEventListener("click", () => {
      pauseDemo();
      demoElapsed = 0;
      renderScene(0, false);
      updateDemoProgress();
      playDemo();
    });
  }

  if (demoVoiceBtn) {
    demoVoiceBtn.addEventListener("click", () => {
      voiceEnabled = !voiceEnabled;
      demoVoiceBtn.setAttribute("aria-pressed", String(voiceEnabled));
      if (demoVoiceLabel) demoVoiceLabel.textContent = voiceEnabled ? "Voice: On" : "Voice: Off";
      if (!voiceEnabled) {
        stopSpeech();
      } else if (demoPlaying) {
        speakScene(activeSceneIndex);
      }
    });
  }

  demoChapters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.scene);
      if (Number.isNaN(idx)) return;
      demoElapsed = idx * SCENE_DURATION;
      renderScene(idx, demoPlaying);
      updateDemoProgress();
    });
  });

  if (demoProgressBar) {
    demoProgressBar.addEventListener("click", (event) => {
      const rect = demoProgressBar.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      demoElapsed = ratio * TOTAL_DURATION;
      const idx = Math.min(Math.floor(demoElapsed / SCENE_DURATION), demoScenes.length - 1);
      renderScene(idx, demoPlaying);
      updateDemoProgress();
    });
  }
})();
