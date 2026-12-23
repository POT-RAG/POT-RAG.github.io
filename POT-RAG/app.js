(function () {
  "use strict";

  const DATA = window.POT_RAG_DATA;
  const TIMESTAMPS = [5, 15, 25, 35, 45, 55];

  /* ========================================================================
     1. Theme Toggle (Light default, persisted in localStorage)
     ======================================================================== */
  const htmlEl = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const moonIcon = document.getElementById("theme-icon-moon");
  const sunIcon = document.getElementById("theme-icon-sun");

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    moonIcon.style.display = isDark ? "none" : "block";
    sunIcon.style.display = isDark ? "block" : "none";
    try { localStorage.setItem("potrag-theme", theme); } catch (_) {}
  }

  let savedTheme = "light";
  try { savedTheme = localStorage.getItem("potrag-theme") || "light"; } catch (_) {}
  applyTheme(savedTheme);

  themeBtn.addEventListener("click", () => {
    applyTheme(htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  /* ========================================================================
     2. Accurate ScrollSpy Top Navigation
     ======================================================================== */
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const spySections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  function updateScrollSpy() {
    const scrollY = window.scrollY + 120;
    let currentId = spySections[0]?.id || "overview";
    for (const sec of spySections) {
      if (sec.offsetTop <= scrollY) {
        currentId = sec.id;
      }
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
      currentId = spySections[spySections.length - 1]?.id || currentId;
    }
    navLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === "#" + currentId);
    });
  }
  window.addEventListener("scroll", updateScrollSpy, { passive: true });
  updateScrollSpy();

  /* ========================================================================
     3. Above-the-Fold Hero Before/After Curtain Slider
     ======================================================================== */
  const teaserTabsRoot = document.getElementById("teaser-tabs");
  const teaserTimeRoot = document.getElementById("teaser-time-bar");
  const teaserStage = document.getElementById("teaser-compare");
  const teaserImgBefore = document.getElementById("teaser-img-before");
  const teaserImgAfter = document.getElementById("teaser-img-after");
  const teaserBadgeLeft = document.getElementById("teaser-badge-left");
  const teaserBadgeRight = document.getElementById("teaser-badge-right");
  const teaserPrompt = document.getElementById("teaser-prompt");

  let activeTeaserIdx = 0;
  let activeTeaserTime = DATA.teaserCases[0].defaultTime;
  let splitPct = 50;
  let userTouchedSlider = false;

  function setSplit(pct) {
    splitPct = Math.max(2, Math.min(98, pct));
    teaserStage.style.setProperty("--split", splitPct.toFixed(2) + "%");
    teaserStage.setAttribute("aria-valuenow", String(Math.round(splitPct)));
  }

  function renderTeaser() {
    const c = DATA.teaserCases[activeTeaserIdx];
    teaserImgBefore.src = `${c.folder}/base_${activeTeaserTime}s.webp`;
    teaserImgAfter.src = `${c.folder}/ours_${activeTeaserTime}s.webp`;
    teaserImgBefore.alt = `${c.shortTitle} — ${c.backbone} at ${activeTeaserTime}s`;
    teaserImgAfter.alt = `${c.shortTitle} — POT-RAG at ${activeTeaserTime}s`;
    teaserBadgeLeft.textContent = `${c.backbone} · ${activeTeaserTime}s`;
    teaserBadgeRight.textContent = `+ POT-RAG · ${activeTeaserTime}s`;
    teaserPrompt.textContent = `"${c.prompt}"`;

    teaserTabsRoot.querySelectorAll(".pill-btn").forEach((btn, idx) => {
      btn.classList.toggle("active", idx === activeTeaserIdx);
    });
    teaserTimeRoot.querySelectorAll(".time-chip").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.time) === activeTeaserTime);
    });
  }

  DATA.teaserCases.forEach((c, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pill-btn" + (idx === 0 ? " active" : "");
    btn.textContent = c.shortTitle;
    btn.addEventListener("click", () => {
      activeTeaserIdx = idx;
      activeTeaserTime = c.defaultTime;
      renderTeaser();
    });
    teaserTabsRoot.appendChild(btn);
  });

  TIMESTAMPS.forEach((t) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "time-chip" + (t === activeTeaserTime ? " active" : "");
    btn.dataset.time = String(t);
    btn.textContent = `${t}s`;
    btn.addEventListener("click", () => {
      activeTeaserTime = t;
      renderTeaser();
    });
    teaserTimeRoot.appendChild(btn);
  });
  renderTeaser();

  function updateSplitFromClientX(clientX) {
    const rect = teaserStage.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(pct);
  }

  let isDragging = false;
  teaserStage.addEventListener("pointerdown", (e) => {
    userTouchedSlider = true;
    isDragging = true;
    teaserStage.classList.add("dragging");
    teaserStage.setPointerCapture(e.pointerId);
    updateSplitFromClientX(e.clientX);
  });
  teaserStage.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    updateSplitFromClientX(e.clientX);
  });
  function stopDrag() {
    isDragging = false;
    teaserStage.classList.remove("dragging");
  }
  teaserStage.addEventListener("pointerup", stopDrag);
  teaserStage.addEventListener("pointercancel", stopDrag);
  teaserStage.addEventListener("keydown", (e) => {
    userTouchedSlider = true;
    if (e.key === "ArrowLeft") { e.preventDefault(); setSplit(splitPct - 4); }
    if (e.key === "ArrowRight") { e.preventDefault(); setSplit(splitPct + 4); }
  });

  // Gentle intro glide (yields instantly on pointer/key interaction)
  setTimeout(() => {
    if (userTouchedSlider) return;
    const start = performance.now();
    const dur = 1600;
    function step(now) {
      if (userTouchedSlider) return;
      const p = Math.min(1, (now - start) / dur);
      const offset = Math.sin(p * Math.PI * 2) * 14 * (1 - p * 0.25);
      setSplit(50 + offset);
      if (p < 1) requestAnimationFrame(step);
      else setSplit(50);
    }
    requestAnimationFrame(step);
  }, 600);

  /* ========================================================================
     4. Synchronized 3-Way 60s Video Comparison Player
     ======================================================================== */
  const videoEl = document.getElementById("comparison-video");
  const videoDemoTabs = document.getElementById("video-demo-tabs");
  const vidNativeLabel = document.getElementById("vid-native-label");
  const vidRagLabel = document.getElementById("vid-rag-label");
  const vidOursLabel = document.getElementById("vid-ours-label");
  const bufferingEl = document.getElementById("video-buffering");
  const videoCaptionPanel = document.getElementById("video-caption-panel");
  const breakdownToggle = document.getElementById("breakdown-toggle");
  const promptLiveText = document.getElementById("prompt-live-text");
  const bdNativeKey = document.getElementById("bd-native-key");
  const bdNativeBody = document.getElementById("bd-native-body");
  const bdRagBody = document.getElementById("bd-rag-body");
  const bdOursBody = document.getElementById("bd-ours-body");
  const videoPlayBtn = document.getElementById("video-play-btn");

  if (breakdownToggle && videoCaptionPanel) {
    // 006 Sculpted Fluid Bezier Curve Trigger (continuous curvature + spring physics)
    const curveFill = document.getElementById("curve-fill");
    const curveStroke = document.getElementById("curve-stroke");
    const dot1 = document.getElementById("curve-dot-1");
    const dot2 = document.getElementById("curve-dot-2");
    const dot3 = document.getElementById("curve-dot-3");

    function buildCurve(span, depth, k1 = 0.25, k2 = 0.63, mask = false) {
      const cx = 130, y0 = 0.5, half = span / 2;
      const x0 = cx - half, x1 = cx + half, ay = y0 + depth;
      const seg = `C ${x0 + half * k1},${y0} ${cx - half * k2},${ay} ${cx},${ay} ` +
                  `C ${cx + half * k2},${ay} ${x1 - half * k1},${y0} ${x1},${y0}`;
      return mask ? `M ${x0},-1.5 L ${x0},${y0} ${seg} L ${x1},-1.5 Z` : `M ${x0},${y0} ${seg}`;
    }

    const spring = {
      span: 150, vSpan: 0, tSpan: 150,
      depth: 11, vDepth: 0, tDepth: 11,
      arc: 1, vArc: 0, tArc: 1, // +1 = expanded (downward 3-dot arc), -1 = collapsed (upward 3-dot arc)
      raf: null
    };

    function renderCurve() {
      if (curveFill) curveFill.setAttribute("d", buildCurve(spring.span, spring.depth, 0.25, 0.63, true));
      if (curveStroke) curveStroke.setAttribute("d", buildCurve(spring.span, spring.depth, 0.25, 0.63, false));
      const baseY = 0.5 + spring.depth * 0.50;
      const spreadX = 8.5 + (spring.span - 150) * 0.08;
      const archAmp = 1.65 * spring.arc;
      if (dot1 && dot2 && dot3) {
        dot1.setAttribute("cx", (130 - spreadX).toFixed(2));
        dot2.setAttribute("cx", "130");
        dot3.setAttribute("cx", (130 + spreadX).toFixed(2));
        dot1.setAttribute("cy", (baseY - archAmp * 0.5).toFixed(2));
        dot2.setAttribute("cy", (baseY + archAmp).toFixed(2));
        dot3.setAttribute("cy", (baseY - archAmp * 0.5).toFixed(2));
      }
    }

    function stepSpring() {
      const k = 0.16, damp = 0.72;
      spring.vSpan = (spring.vSpan + (spring.tSpan - spring.span) * k) * damp;
      spring.span += spring.vSpan;
      spring.vDepth = (spring.vDepth + (spring.tDepth - spring.depth) * k) * damp;
      spring.depth += spring.vDepth;
      spring.vArc = (spring.vArc + (spring.tArc - spring.arc) * k) * damp;
      spring.arc += spring.vArc;
      renderCurve();

      const settled =
        Math.abs(spring.tSpan - spring.span) < 0.05 && Math.abs(spring.vSpan) < 0.05 &&
        Math.abs(spring.tDepth - spring.depth) < 0.02 && Math.abs(spring.vDepth) < 0.02 &&
        Math.abs(spring.tArc - spring.arc) < 0.01 && Math.abs(spring.vArc) < 0.01;
      if (!settled) {
        spring.raf = requestAnimationFrame(stepSpring);
      } else {
        spring.span = spring.tSpan;
        spring.depth = spring.tDepth;
        spring.arc = spring.tArc;
        renderCurve();
        spring.raf = null;
      }
    }

    function kickSpring() {
      if (!spring.raf) spring.raf = requestAnimationFrame(stepSpring);
    }

    renderCurve();

    breakdownToggle.addEventListener("pointerenter", () => {
      spring.tSpan = 175;
      spring.tDepth = 14;
      kickSpring();
    });
    breakdownToggle.addEventListener("pointerleave", () => {
      spring.tSpan = 150;
      spring.tDepth = 11;
      kickSpring();
    });
    breakdownToggle.addEventListener("click", () => {
      const collapsed = videoCaptionPanel.classList.toggle("is-collapsed");
      breakdownToggle.setAttribute("aria-expanded", String(!collapsed));
      breakdownToggle.title = collapsed ? "Expand breakdown" : "Collapse breakdown";
      spring.tArc = collapsed ? -1 : 1;
      spring.vDepth += 2.2;
      kickSpring();
    });
  }
  const videoRestartBtn = document.getElementById("video-restart-btn");
  const videoScrubber = document.getElementById("video-scrubber");
  const videoTime = document.getElementById("video-time");
  const speedSelect = document.getElementById("playback-speed");
  const videoStagesRoot = document.getElementById("video-stages");

  function getMilestones(duration) {
    if (duration <= 35) {
      return [
        { time: 0,  label: "0:00" },
        { time: 8,  label: "0:08" },
        { time: 15, label: "0:15" },
        { time: 22, label: "0:22" },
        { time: 28, label: "0:28" }
      ];
    }
    return [
      { time: 0,  label: "0:00" },
      { time: 15, label: "0:15" },
      { time: 30, label: "0:30" },
      { time: 45, label: "0:45" },
      { time: 55, label: "0:55" }
    ];
  }

  let activeDemoIdx = 0;
  let pendingSeekTime = null;
  let userPaused = false;

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r < 10 ? "0" : ""}${r}`;
  }

  function updateVideoUI(timeSec) {
    const demo = DATA.videoDemos[activeDemoIdx];
    const dur = Number.isFinite(videoEl.duration) && videoEl.duration > 0 ? videoEl.duration : demo.duration;
    const t = Math.max(0, Math.min(dur, timeSec));
    videoScrubber.max = dur.toFixed(2);
    videoScrubber.value = t.toFixed(2);
    videoTime.textContent = `${fmtTime(t)} / ${fmtTime(dur)}`;

    const milestones = getMilestones(demo.duration);
    let activeMs = milestones[0].time;
    for (const ms of milestones) {
      if (t >= ms.time - 0.5) activeMs = ms.time;
    }
    videoStagesRoot.querySelectorAll(".stage-btn").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.msTime) === activeMs);
    });
  }

  function seekTo(seconds) {
    const demo = DATA.videoDemos[activeDemoIdx];
    const target = Math.max(0, Math.min(demo.duration - 0.2, seconds));
    bufferingEl.classList.add("active");
    if (videoEl.readyState >= 1) {
      videoEl.currentTime = target;
      pendingSeekTime = null;
    } else {
      pendingSeekTime = target;
      videoEl.load();
    }
    if (videoEl.paused && !userPaused) {
      videoEl.play().catch(() => {});
    }
  }

  function loadVideoDemo(idx, autoPlay) {
    activeDemoIdx = idx;
    const demo = DATA.videoDemos[idx];
    const startSec = demo.defaultStart || 0;

    videoDemoTabs.querySelectorAll(".pill-btn").forEach((b, i) => {
      b.classList.toggle("active", i === idx);
    });

    vidNativeLabel.textContent = demo.nativeLabel;
    vidRagLabel.textContent = demo.ragLabel;
    vidOursLabel.textContent = demo.oursLabel;
    promptLiveText.textContent = demo.prompt;

    // Render segmented 3-way breakdown (Native | LongLive-RAG | POT-RAG)
    bdNativeKey.textContent = `${demo.backbone}:`;
    const renderSegments = (container, segments) => {
      container.innerHTML = "";
      (segments || []).forEach((seg) => {
        const span = document.createElement("span");
        span.className = "bd-seg";

        const timeBtn = document.createElement("button");
        timeBtn.type = "button";
        timeBtn.className = "bd-time";
        timeBtn.textContent = seg.range;
        timeBtn.title = `Jump to ${seg.range}`;
        timeBtn.addEventListener("click", () => {
          userPaused = false;
          seekTo(seg.seek);
        });

        const txt = document.createElement("span");
        txt.className = "bd-text";
        txt.textContent = seg.text;

        span.appendChild(timeBtn);
        span.appendChild(txt);
        container.appendChild(span);
      });
    };
    renderSegments(bdNativeBody, demo.breakdown?.native);
    renderSegments(bdRagBody, demo.breakdown?.rag);
    renderSegments(bdOursBody, demo.breakdown?.ours);

    videoStagesRoot.innerHTML = "";
    getMilestones(demo.duration).forEach((ms) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "stage-btn";
      btn.dataset.msTime = String(ms.time);
      btn.textContent = ms.label;
      btn.addEventListener("click", () => {
        userPaused = false;
        seekTo(ms.time);
      });
      videoStagesRoot.appendChild(btn);
    });

    bufferingEl.classList.add("active");
    pendingSeekTime = startSec;
    videoEl.poster = demo.poster;
    videoEl.src = demo.src;
    videoEl.playbackRate = Number(speedSelect.value);
    videoEl.load();
    updateVideoUI(startSec);

    if (autoPlay && !userPaused) {
      videoEl.play().catch(() => {});
    }
  }

  DATA.videoDemos.forEach((demo, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pill-btn" + (idx === 0 ? " active" : "");
    btn.textContent = demo.shortLabel;
    btn.addEventListener("click", () => {
      userPaused = false;
      loadVideoDemo(idx, true);
    });
    videoDemoTabs.appendChild(btn);
  });

  videoEl.addEventListener("loadedmetadata", () => {
    if (pendingSeekTime !== null) {
      videoEl.currentTime = pendingSeekTime;
      pendingSeekTime = null;
    }
    updateVideoUI(videoEl.currentTime);
  });
  videoEl.addEventListener("canplay", () => {
    bufferingEl.classList.remove("active");
  });
  videoEl.addEventListener("waiting", () => {
    bufferingEl.classList.add("active");
  });
  videoEl.addEventListener("seeked", () => {
    bufferingEl.classList.remove("active");
    updateVideoUI(videoEl.currentTime);
  });
  videoEl.addEventListener("timeupdate", () => {
    if (!bufferingEl.classList.contains("active")) {
      updateVideoUI(videoEl.currentTime);
    }
  });
  videoEl.addEventListener("play", () => {
    videoPlayBtn.textContent = "Pause";
  });
  videoEl.addEventListener("pause", () => {
    videoPlayBtn.textContent = "Play";
  });

  function togglePlay() {
    if (videoEl.paused) {
      userPaused = false;
      videoEl.play().catch(() => {});
    } else {
      userPaused = true;
      videoEl.pause();
    }
  }
  videoPlayBtn.addEventListener("click", togglePlay);
  videoEl.addEventListener("click", togglePlay);
  videoRestartBtn.addEventListener("click", () => {
    userPaused = false;
    seekTo(0);
  });
  videoScrubber.addEventListener("input", () => {
    seekTo(Number(videoScrubber.value));
  });
  speedSelect.addEventListener("change", () => {
    videoEl.playbackRate = Number(speedSelect.value);
  });

  if ("IntersectionObserver" in window) {
    const vidObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (!userPaused) videoEl.play().catch(() => {});
        } else {
          if (!videoEl.paused) videoEl.pause();
        }
      });
    }, { threshold: 0.25 });
    vidObserver.observe(videoEl);
  }

  loadVideoDemo(0, false);

  /* ========================================================================
     5. Multi-Backbone 60s Qualitative Gallery (9 clean visual cards)
     ======================================================================== */
  const galleryGrid = document.getElementById("gallery-grid");
  const filterBtns = Array.from(document.querySelectorAll("#gallery-filters .pill-btn"));
  const globalTimeBtns = Array.from(document.querySelectorAll(".gallery-global-t"));
  const cardControllers = [];

  function buildGallery() {
    galleryGrid.innerHTML = "";
    cardControllers.length = 0;

    DATA.galleryCases.forEach((item) => {
      const card = document.createElement("article");
      card.className = "gal-card";
      card.dataset.backbone = item.backboneKey;

      card.innerHTML = `
        <div class="gal-card-head">
          <h3 class="gal-title">${item.title}</h3>
          <span class="backbone-badge">${item.backbone} · 60s</span>
        </div>
        <div class="gal-media-sbs">
          <div class="gal-frame-box">
            <img class="gal-img-base" src="${item.folder}/base_55s.webp" alt="${item.title} ${item.backbone}" loading="lazy" />
            <span class="gal-mini-tag">${item.backbone}</span>
            <span class="gal-time-pill gal-t-readout">55s</span>
          </div>
          <div class="gal-frame-box">
            <img class="gal-img-ours" src="${item.folder}/ours_55s.webp" alt="${item.title} POT-RAG" loading="lazy" />
            <span class="gal-mini-tag ours">+ POT-RAG</span>
            <span class="gal-time-pill gal-t-readout">55s</span>
          </div>
        </div>
        <div class="gal-controls">
          <button class="gal-play-btn" type="button">▶ Play</button>
          <div class="gal-stamps">
            ${TIMESTAMPS.map((t) => `<button class="gal-stamp${t === 55 ? " active" : ""}" data-time="${t}" type="button">${t}s</button>`).join("")}
          </div>
        </div>
        <div class="gal-card-body">
          <button class="gal-prompt-toggle" type="button">Prompt ▾</button>
          <p class="gal-prompt-text">"${item.prompt}"</p>
        </div>
      `;

      const imgBase = card.querySelector(".gal-img-base");
      const imgOurs = card.querySelector(".gal-img-ours");
      const tReadouts = card.querySelectorAll(".gal-t-readout");
      const stampBtns = Array.from(card.querySelectorAll(".gal-stamp"));
      const playBtn = card.querySelector(".gal-play-btn");
      const promptToggle = card.querySelector(".gal-prompt-toggle");
      const promptText = card.querySelector(".gal-prompt-text");

      let curIdx = TIMESTAMPS.length - 1;
      let timer = null;

      function setTimeIndex(idx) {
        curIdx = idx % TIMESTAMPS.length;
        const t = TIMESTAMPS[curIdx];
        imgBase.src = `${item.folder}/base_${t}s.webp`;
        imgOurs.src = `${item.folder}/ours_${t}s.webp`;
        tReadouts.forEach((el) => { el.textContent = `${t}s`; });
        stampBtns.forEach((b, i) => b.classList.toggle("active", i === curIdx));
      }

      function stopReel() {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
        playBtn.classList.remove("playing");
        playBtn.textContent = "▶ Play";
      }

      playBtn.addEventListener("click", () => {
        if (timer) {
          stopReel();
        } else {
          if (curIdx === TIMESTAMPS.length - 1) setTimeIndex(0);
          playBtn.classList.add("playing");
          playBtn.textContent = "❚❚ Pause";
          timer = setInterval(() => {
            setTimeIndex(curIdx + 1);
          }, 950);
        }
      });

      stampBtns.forEach((btn, i) => {
        btn.addEventListener("click", () => {
          stopReel();
          setTimeIndex(i);
        });
      });

      promptToggle.addEventListener("click", () => {
        const open = promptText.classList.toggle("open");
        promptToggle.textContent = open ? "Prompt ▴" : "Prompt ▾";
      });

      cardControllers.push({ card, setTimeBySec: (t) => { stopReel(); setTimeIndex(TIMESTAMPS.indexOf(t)); }, stopReel });
      galleryGrid.appendChild(card);
    });
  }
  buildGallery();

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      cardControllers.forEach(({ card, stopReel }) => {
        const show = f === "all" || card.dataset.backbone === f;
        card.style.display = show ? "flex" : "none";
        if (!show) stopReel();
      });
    });
  });

  globalTimeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const t = Number(btn.dataset.time);
      globalTimeBtns.forEach((b) => b.classList.toggle("active", b === btn));
      cardControllers.forEach((c) => c.setTimeBySec(t));
    });
  });

  /* ========================================================================
     6. Quantitative Benchmark Tables & MLLM Visual Bars
     ======================================================================== */
  const vbenchTbody = document.getElementById("vbench-tbody");
  const vbenchCaption = document.getElementById("vbench-caption");
  const horizonBtns = Array.from(document.querySelectorAll("#vbench-horizon-tabs .seg-btn"));

  function formatCell([val, flag]) {
    if (flag === "best") return `<span class="val-best">${val}</span>`;
    if (flag === "second") return `<span class="val-second">${val}</span>`;
    return val;
  }

  function renderVBench(horizon) {
    const spec = DATA.vbench[horizon];
    const rowsHtml = [];
    spec.blocks.forEach((blk) => {
      rowsHtml.push(`<tr class="group-row"><td colspan="8">${blk.backbone} (${horizon})</td></tr>`);
      blk.rows.forEach((r) => {
        rowsHtml.push(
          `<tr class="${r.ours ? "ours-row" : ""}">
            <td>${r.method}</td>
            ${r.vals.map((v) => `<td>${formatCell(v)}</td>`).join("")}
          </tr>`
        );
      });
    });
    vbenchTbody.innerHTML = rowsHtml.join("");
    vbenchCaption.textContent = spec.caption;
  }

  horizonBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      horizonBtns.forEach((b) => b.classList.toggle("active", b === btn));
      renderVBench(btn.dataset.horizon);
    });
  });
  renderVBench("30s");

  // Query Aggregation Ablation Table
  const ablationTbody = document.getElementById("ablation-tbody");
  const ablRows = [];
  DATA.ablationAggregation.forEach((blk) => {
    ablRows.push(`<tr class="group-row"><td colspan="11">${blk.backbone} (30s)</td></tr>`);
    blk.rows.forEach((r) => {
      const ck = (on) => (on ? "✓" : "—");
      ablRows.push(
        `<tr class="${r.ours ? "ours-row" : ""}">
          <td>${r.method}</td>
          <td>${ck(r.ot)}</td>
          <td>${ck(r.seq)}</td>
          <td>${ck(r.gi)}</td>
          ${r.vals.map((v) => `<td>${formatCell(v)}</td>`).join("")}
        </tr>`
      );
    });
  });
  ablationTbody.innerHTML = ablRows.join("");

  // Segment-wise CLIP Table
  const clipTbody = document.getElementById("clip-tbody");
  const clipRows = [];
  DATA.clipAlignment.forEach((blk) => {
    clipRows.push(`<tr class="group-row"><td colspan="8">${blk.backbone}</td></tr>`);
    blk.rows.forEach((r) => {
      clipRows.push(
        `<tr class="${r.ours ? "ours-row" : ""}">
          <td>${r.method}</td>
          ${r.scores.map(([val, best]) => `<td>${best ? `<span class="val-best">${val}</span>` : val}</td>`).join("")}
        </tr>`
      );
    });
  });
  clipTbody.innerHTML = clipRows.join("");

  // MLLM Exposure Score Bars
  const mllmRoot = document.getElementById("mllm-bars-root");
  mllmRoot.innerHTML = DATA.mllmExposure.map((grp) => `
    <div class="mllm-horizon">
      <div class="mllm-horizon-title">${grp.horizon}</div>
      ${grp.items.map((it) => {
        const diff = (it.ours - it.baseline).toFixed(2);
        const sign = Number(diff) > 0 ? `+${diff}` : diff;
        return `
          <div class="mllm-row">
            <div class="mllm-row-head">
              <span>${it.backbone}</span>
              <span style="font-family:var(--font-mono);">${it.baseline.toFixed(2)} → <strong style="color:var(--ours);">${it.ours.toFixed(2)}</strong> (${sign})</span>
            </div>
            <div class="mllm-bars">
              <div class="bar-track"><div class="bar-fill base" style="width:${(it.baseline / 5) * 100}%"></div></div>
              <div class="bar-track"><div class="bar-fill ours" style="width:${(it.ours / 5) * 100}%"></div></div>
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `).join("");

  // Analysis sub-panel tabs
  const analysisBtns = Array.from(document.querySelectorAll("#analysis-tabs .seg-btn"));
  const subPanels = Array.from(document.querySelectorAll(".sub-panel"));
  analysisBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.panel;
      analysisBtns.forEach((b) => b.classList.toggle("active", b === btn));
      subPanels.forEach((p) => p.classList.toggle("active", p.id === targetId));
    });
  });

  /* ========================================================================
     7. Full-Resolution Figure Lightbox (with formatted HTML math captions)
     ======================================================================== */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCap = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  document.querySelectorAll("[data-lightbox]").forEach((el) => {
    el.addEventListener("click", () => {
      lightboxImg.src = el.dataset.lightbox;
      lightboxCap.innerHTML = el.dataset.captionHtml || el.dataset.caption || "";
      lightbox.classList.add("open");
    });
  });

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightboxImg.src = "";
  }
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
  });

  /* ========================================================================
     8. One-Click BibTeX Copy Button
     ======================================================================== */
  const copyBibBtn = document.getElementById("copy-bibtex-btn");
  const copyBibText = document.getElementById("copy-bibtex-text");
  const bibCode = document.getElementById("bibtex-code");

  if (copyBibBtn && bibCode) {
    const copyIcon = copyBibBtn.querySelector(".copy-icon");
    const checkIcon = copyBibBtn.querySelector(".check-icon");
    let copyResetTimer = null;

    function showCopiedState() {
      copyBibBtn.classList.add("copied");
      if (copyIcon) copyIcon.style.display = "none";
      if (checkIcon) checkIcon.style.display = "block";
      if (copyBibText) copyBibText.textContent = "Copied";
      clearTimeout(copyResetTimer);
      copyResetTimer = setTimeout(() => {
        copyBibBtn.classList.remove("copied");
        if (copyIcon) copyIcon.style.display = "block";
        if (checkIcon) checkIcon.style.display = "none";
        if (copyBibText) copyBibText.textContent = "Copy";
      }, 2000);
    }

    copyBibBtn.addEventListener("click", async () => {
      const text = bibCode.textContent.trim();
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }
        showCopiedState();
      } catch (_) {}
    });
  }
})();
