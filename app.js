// 시계토끼 × 토익스피킹 전 유형 랜덤 트레이너 핵심 엔진
(function () {
  const STORAGE_KEY = "toss_rabbit_progress_v1";

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return {
      practicedSubTypes: {}, // { subTypeId: count }
      totalPracticed: 0,
      completedMocks: 0,
      completedMockNumbers: [], // [1, 2, ...]
      starredGolden: [], // ["G01", ...]
      wrongQuizIds: [], // ["QZ-...", ...]
      history: [] // [{ date, mode, partLabel, subTypeName, title }]
    };
  }

  function saveProgress(p) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
    } catch (e) {}
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Web Audio Beep
  let audioCtx = null;
  function playBeep(freq = 880, duration = 0.18, count = 1) {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      for (let i = 0; i < count; i++) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.14, audioCtx.currentTime + i * 0.22);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + i * 0.22 + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime + i * 0.22);
        osc.stop(audioCtx.currentTime + i * 0.22 + duration);
      }
    } catch (e) {}
  }

  // TTS Engine
  function stopTTS() {
    try {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    } catch (e) {}
  }

  function speakText(text, onEnd) {
    stopTTS();
    if (!window.speechSynthesis || !text) {
      if (onEnd) onEnd();
      return;
    }
    try {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-US";
      const rateEl = document.getElementById("tts-rate");
      utter.rate = rateEl ? parseFloat(rateEl.value) : 0.95;
      const voices = window.speechSynthesis.getVoices();
      const enVoice =
        voices.find((v) => /en-US/i.test(v.lang) && /Google|Natural|Aria|Guy|Zira|David/i.test(v.name)) ||
        voices.find((v) => /en-US/i.test(v.lang)) ||
        voices.find((v) => /^en/i.test(v.lang));
      if (enVoice) utter.voice = enVoice;
      utter.onend = () => { if (onEnd) onEnd(); };
      utter.onerror = () => { if (onEnd) onEnd(); };
      window.speechSynthesis.speak(utter);
    } catch (e) {
      if (onEnd) onEnd();
    }
  }

  // Build unified flat pool of all drillable items across Part 1 ~ Part 5
  function buildAllItemsPool() {
    const items = [];
    const Q = window.TOSS_QUESTIONS;

    // Part 1
    Q.part1.forEach((p) => {
      items.push({
        part: 1,
        qNumLabel: "Q1~2",
        id: p.id,
        subType: p.subType,
        subTypeName: p.subTypeName,
        title: p.title,
        prepTime: 45,
        speakTime: 45,
        data: p
      });
    });

    // Part 2
    Q.part2.forEach((p) => {
      items.push({
        part: 2,
        qNumLabel: "Q3~4",
        id: p.id,
        subType: p.subType,
        subTypeName: p.subTypeName,
        title: p.title,
        prepTime: 45,
        speakTime: 30,
        data: p
      });
    });

    // Part 3 (individual Q5, Q6, Q7 items so every subType is drillable!)
    Q.part3.forEach((set) => {
      set.questions.forEach((q) => {
        items.push({
          part: 3,
          qNumLabel: `Q${q.qNum}`,
          id: `${set.id}-Q${q.qNum}`,
          subType: q.subType,
          subTypeName: q.subTypeName,
          title: `${set.topic} (${q.subTypeName})`,
          prepTime: 3,
          speakTime: q.speakTime,
          data: { ...q, topic: set.topic, intro: set.intro }
        });
      });
    });

    // Part 4 (each table set's Q8, Q9, Q10)
    Q.part4.forEach((set) => {
      set.questions.forEach((q) => {
        items.push({
          part: 4,
          qNumLabel: `Q${q.qNum}`,
          id: `${set.id}-Q${q.qNum}`,
          subType: set.subType,
          subTypeName: `${set.subTypeName} · ${q.qType}`,
          baseSubType: set.subType,
          title: `${set.title} (Q${q.qNum})`,
          tableReadTime: q.qNum === 8 ? 45 : 0,
          prepTime: 3,
          speakTime: q.speakTime,
          repeatTwice: q.qNum === 10,
          data: { ...q, table: set }
        });
      });
    });

    // Part 5
    Q.part5.forEach((p) => {
      items.push({
        part: 5,
        qNumLabel: "Q11",
        id: p.id,
        subType: p.subType,
        subTypeName: p.subTypeName,
        title: p.subTypeName,
        prepTime: 45,
        speakTime: 60,
        data: p
      });
    });

    return items;
  }

  // Generate an authentic 11-question TOEIC Speaking Mock Test
  function generateFullMockQueue() {
    const Q = window.TOSS_QUESTIONS;
    const queue = [];

    // Part 1: 2 passages from DIFFERENT sub-types
    const p1Shuffled = shuffle(Q.part1);
    const p1First = p1Shuffled[0];
    const p1Second = p1Shuffled.find((x) => x.subType !== p1First.subType) || p1Shuffled[1];
    [p1First, p1Second].forEach((p, idx) => {
      queue.push({
        part: 1, qNumLabel: `Q${idx + 1}`, id: p.id,
        subType: p.subType, subTypeName: p.subTypeName, title: p.title,
        prepTime: 45, speakTime: 45, data: p
      });
    });

    // Part 2: 2 photos from DIFFERENT sub-types
    const p2Shuffled = shuffle(Q.part2);
    const p2First = p2Shuffled[0];
    const p2Second = p2Shuffled.find((x) => x.subType !== p2First.subType) || p2Shuffled[1];
    [p2First, p2Second].forEach((p, idx) => {
      queue.push({
        part: 2, qNumLabel: `Q${idx + 3}`, id: p.id,
        subType: p.subType, subTypeName: p.subTypeName, title: p.title,
        prepTime: 45, speakTime: 30, data: p
      });
    });

    // Part 3: 1 random full set (Q5, Q6, Q7)
    const p3Set = shuffle(Q.part3)[0];
    p3Set.questions.forEach((q) => {
      queue.push({
        part: 3, qNumLabel: `Q${q.qNum}`, id: `${p3Set.id}-Q${q.qNum}`,
        subType: q.subType, subTypeName: q.subTypeName, title: `${p3Set.topic} (Q${q.qNum})`,
        prepTime: 3, speakTime: q.speakTime,
        data: { ...q, topic: p3Set.topic, intro: p3Set.intro }
      });
    });

    // Part 4: 1 random full schedule set (Q8 with 45s reading, Q9, Q10 x2 read)
    const p4Set = shuffle(Q.part4)[0];
    p4Set.questions.forEach((q) => {
      queue.push({
        part: 4, qNumLabel: `Q${q.qNum}`, id: `${p4Set.id}-Q${q.qNum}`,
        subType: p4Set.subType, subTypeName: `${p4Set.subTypeName} · ${q.qType}`,
        baseSubType: p4Set.subType, title: `${p4Set.title} (Q${q.qNum})`,
        tableReadTime: q.qNum === 8 ? 45 : 0,
        prepTime: 3, speakTime: q.speakTime, repeatTwice: q.qNum === 10,
        data: { ...q, table: p4Set }
      });
    });

    // Part 5: 1 random opinion question (Q11)
    const p5 = shuffle(Q.part5)[0];
    queue.push({
      part: 5, qNumLabel: "Q11", id: p5.id,
      subType: p5.subType, subTypeName: p5.subTypeName, title: p5.subTypeName,
      prepTime: 45, speakTime: 60, data: p5
    });

    return queue;
  }

  // Generate deterministic Mock Test #1 ~ #30 (Part 3, 4, 5 guaranteed 100% unique across all 30 tests!)
  function generateNumberedMockQueue(testNum) {
    const Q = window.TOSS_QUESTIONS;
    const idx = Math.max(0, Math.min(29, testNum - 1));
    const queue = [];

    // Part 1: 2 distinct passages rotating across 30 passages
    const p1A = Q.part1[idx % Q.part1.length];
    const p1B = Q.part1[(idx + 7) % Q.part1.length];
    [p1A, p1B].forEach((p, i) => {
      queue.push({
        part: 1, qNumLabel: `Q${i + 1}`, id: p.id,
        subType: p.subType, subTypeName: p.subTypeName, title: p.title,
        prepTime: 45, speakTime: 45, data: p
      });
    });

    // Part 2: 2 distinct photos rotating across 12 real photos
    const p2A = Q.part2[idx % Q.part2.length];
    const p2B = Q.part2[(idx + 5) % Q.part2.length];
    [p2A, p2B].forEach((p, i) => {
      queue.push({
        part: 2, qNumLabel: `Q${i + 3}`, id: p.id,
        subType: p.subType, subTypeName: p.subTypeName, title: p.title,
        prepTime: 45, speakTime: 30, data: p
      });
    });

    // Part 3: unique set #idx (30 sets total -> 0 overlap!)
    const p3Set = Q.part3[idx % Q.part3.length];
    p3Set.questions.forEach((q) => {
      queue.push({
        part: 3, qNumLabel: `Q${q.qNum}`, id: `${p3Set.id}-Q${q.qNum}`,
        subType: q.subType, subTypeName: q.subTypeName, title: `${p3Set.topic} (Q${q.qNum})`,
        prepTime: 3, speakTime: q.speakTime,
        data: { ...q, topic: p3Set.topic, intro: p3Set.intro }
      });
    });

    // Part 4: unique table #idx (30 tables total -> 0 overlap!)
    const p4Set = Q.part4[idx % Q.part4.length];
    p4Set.questions.forEach((q) => {
      queue.push({
        part: 4, qNumLabel: `Q${q.qNum}`, id: `${p4Set.id}-Q${q.qNum}`,
        subType: p4Set.subType, subTypeName: `${p4Set.subTypeName} · ${q.qType}`,
        baseSubType: p4Set.subType, title: `${p4Set.title} (Q${q.qNum})`,
        tableReadTime: q.qNum === 8 ? 45 : 0,
        prepTime: 3, speakTime: q.speakTime, repeatTwice: q.qNum === 10,
        data: { ...q, table: p4Set }
      });
    });

    // Part 5: unique opinion #idx (30 questions total -> 0 overlap!)
    const p5 = Q.part5[idx % Q.part5.length];
    queue.push({
      part: 5, qNumLabel: "Q11", id: p5.id,
      subType: p5.subType, subTypeName: p5.subTypeName, title: p5.subTypeName,
      prepTime: 45, speakTime: 60, data: p5
    });

    return queue;
  }

  // Main App Object
  const app = {
    progress: loadProgress(),
    allItems: buildAllItemsPool(),
    allQuizzes: window.TOSS_QUIZ ? window.TOSS_QUIZ.getAll() : [],
    allBlankFills: window.TOSS_BLANKFILL ? window.TOSS_BLANKFILL.getAll() : [],
    mode: "drill", // "mock" | "drill"
    currentMockNumber: null,
    queue: [],
    currentIndex: 0,
    drillPool: [],
    drillCount: 0,
    currentItem: null,

    // Blank-fill state
    bfPool: [],
    currentBF: null,
    bfValues: [],
    bfWordBank: [],
    bfChecked: false,

    // Free-writing (Full-sentence) state
    fwPool: [],
    currentFW: null,

    // 1-Second Tense Reflex state (PDF p.14)
    rxIndex: 0,
    rxStreak: 0,
    rxPrompts: [
      { q: "Have you ever grown potted plants at home?", type: "경험(Have you ever)", regex: /yes.*i\s+have|no.*i\s+haven/i, model: "Yes, I have. I grew some potted plants last year.", pron: "예스, 아이 해브. / 아이 그루 썸 파리드 플랜츠 라스트 이어.", tip: "Yes, I have. 로 마침표 찍고, 다음 문장은 과거형(grew)!" },
      { q: "When was the last time you went shopping?", type: "마지막 경험(When was)", regex: /last\s+time.*was|went|bought|yesterday|last\s+(week|month|year)/i, model: "The last time I went shopping was last weekend.", pron: "더 라스트 타임 아이 웬트 쇼핑 / 워즈 라스트 위켄드.", tip: "질문 동사(went)를 그대로 과거형 복사 + was + 과거시간!" },
      { q: "Did you meet your friends last weekend?", type: "과거(Did you)", regex: /yes.*i\s+did|no.*i\s+didn|met|had|went/i, model: "Yes, I did. I met my friends and had dinner together.", pron: "예스, 아이 디드. / 아이 멧 마이 프렌즈 앤 해드 디너 투게더.", tip: "Did you로 물으면 Yes, I did. + 끝까지 과거형 유지!" },
      { q: "How long have you lived in your city?", type: "기간(How long have you)", regex: /have\s+(lived|been).*\bfor\b|\bfor\s+\w+/i, model: "I have lived in Seoul for five years.", pron: "아이 해브 리브드 인 서울 / 포 파이브 이어즈.", tip: "숫자 기간 앞에는 반드시 for (for 5 years)!" },
      { q: "How often do you play mobile games?", type: "빈도(How often)", regex: /every\s+day|twice|once|three\s+times|usually|often/i, model: "I play mobile games almost every day.", pron: "아이 플레이 모바일 게임즈 / 올모스트 에브리 데이.", tip: "질문 표현(play mobile games) 복사 + 빈도(almost every day / twice a week)!" },
      { q: "Would you be willing to download paid mobile games?", type: "가정(Would you)", regex: /would|willing/i, model: "Yes, I would be willing to download paid mobile games because they relieve my stress.", pron: "예스, 아이 우드 비 윌링 투 다운로드 페이드 모바일 게임즈.", tip: "Would로 물으면 무조건 would로 받아치기!" },
      { q: "Are you planning to travel next month?", type: "미래(Are you planning)", regex: /planning\s+to|will|going\s+to/i, model: "Yes, I am planning to travel to Jeju Island next month.", pron: "예스, 아이 엠 플래닝 투 트래블 투 제주 아일랜드 넥스트 먼쓰.", tip: "Yes, I am planning to ~ 또는 I will ~!" },
      { q: "Is it true that the workshop is in Room 204?", type: "Part 4 오답정정(Is it true)", regex: /actually|wrong|change|moved|canceled|no/i, model: "No, I'm afraid you have the wrong information. Actually, it has been moved to Room 305.", pron: "노, 아임 어프레이드 유 해브 더 롱 인포메이션. / 액추얼리, 잇 해즈 빈 무브드 투 룸 305.", tip: "Part 4 Q9 초단골! Actually, ~ 로 바로 정정!" },
      { q: "Do you agree or disagree that remote work is better?", type: "Part 5 서론(Agree/Disagree)", regex: /agree|disagree|think|believe/i, model: "I completely agree with the statement that remote work is better. Let me explain why I think this way.", pron: "아이 컴플리틀리 어그리 위드 더 스테이트먼트 댓 ~ / 렛 미 익스플레인 와이 아이 띵크 디스 웨이.", tip: "서론 입장 못 박기 + 연결 문장(Let me explain why I think this way)!" }
    ],

    // Quiz state
    quizPool: [],
    currentQuiz: null,
    currentShuffledOptions: [],
    quizAnswered: false,
    quizScore: { correct: 0, total: 0, streak: 0 },

    // Timer state
    timerHandle: null,
    phase: "ready", // ready | reading | prep | speak | done
    timeLeft: 0,
    phaseTotal: 0,
    paused: false,

    // Recording state
    mediaRecorder: null,
    audioChunks: [],
    recognition: null,
    isRecording: false,

    // Vault filter state
    vaultCategory: "전체",

    init() {
      const warn = document.getElementById("js-warning-banner");
      if (warn) warn.style.display = "none";
      if (!Array.isArray(this.progress.wrongQuizIds)) this.progress.wrongQuizIds = [];
      if (!Array.isArray(this.progress.completedMockNumbers)) this.progress.completedMockNumbers = [];
      this.renderHome();
      this.renderVault();
      this.renderHistory();
      this.populateSubTypeFilter("all");
      this.populateQuizSubTypeFilter("all");
      // Pre-load drill, quiz, and blank-fill so every tab is immediately ready
      this.prepareDrillPool("all", "all");
      this.loadNextFromDrillPool(false);
      this.prepareQuizPool("all", "all");
      this.nextQuizQuestion();
      this.prepareBlankFillPool("2");
      this.nextBlankFill();
      this.prepareFreeWritePool("2");
      this.nextFreeWrite();
      this.renderReflex();
    },

    switchView(viewName) {
      this.stopTimer();
      stopTTS();
      this.stopRecordingIfActive();

      document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
      const target = document.getElementById(`view-${viewName}`);
      if (target) target.classList.add("active");

      document.querySelectorAll(".nav-btn, .mobile-nav-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.view === viewName);
      });

      if (viewName === "home") this.renderHome();
      if (viewName === "vault") this.renderVault();
      if (viewName === "history") this.renderHistory();
      try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) { window.scrollTo(0, 0); }
    },

    // ==================== HOME & COVERAGE MATRIX ====================
    getAllSubTypes() {
      const list = [];
      Object.values(window.TOSS_TEMPLATES.parts).forEach((p) => {
        p.subTypes.forEach((st) => list.push({ part: p.id, ...st }));
      });
      return list;
    },

    renderHome() {
      const allSubTypes = this.getAllSubTypes();
      const covered = allSubTypes.filter((st) => (this.progress.practicedSubTypes[st.id] || 0) > 0).length;
      const pct = Math.round((covered / allSubTypes.length) * 100);

      document.getElementById("stat-coverage").innerHTML = `${pct}% <span>(${covered}/${allSubTypes.length})</span>`;
      document.getElementById("stat-practiced").innerHTML = `${this.progress.totalPracticed} <span>문항</span>`;
      document.getElementById("stat-mocks").innerHTML = `${this.progress.completedMocks} <span>/ 30회</span>`;
      document.getElementById("stat-bookmarks").innerHTML = `${this.progress.starredGolden.length} <span>/ 50</span>`;

      // Render 30 Full Mock Tests Grid
      const mockGrid = document.getElementById("mock30-grid");
      if (mockGrid) {
        const doneSet = new Set(this.progress.completedMockNumbers || []);
        let mHtml = "";
        for (let i = 1; i <= 30; i++) {
          const isDone = doneSet.has(i);
          mHtml += `<button class="mock30-btn ${isDone ? "done" : ""}" onclick="app.startMockNumber(${i})">${isDone ? "✓ " : ""}제${i}회</button>`;
        }
        mockGrid.innerHTML = mHtml;
      }

      const matrixEl = document.getElementById("parts-matrix");
      matrixEl.innerHTML = Object.values(window.TOSS_TEMPLATES.parts)
        .map((p) => {
          const timeInfo =
            p.id === 3
              ? "준비 3초 / 답변 15·15·30초"
              : p.id === 4
              ? "표 읽기 45초 + 각 3초 / 답변 15·15·30초"
              : `준비 ${p.prepTime}초 / 답변 ${p.speakTime}초`;

          const rows = p.subTypes
            .map((st) => {
              const cnt = this.progress.practicedSubTypes[st.id] || 0;
              return `
                <div class="subtype-row" onclick="app.startRandomDrill('${p.id}', '${st.id}')">
                  <div>
                    <div class="subtype-name">${escapeHtml(st.name)}</div>
                    <div class="subtype-desc">${escapeHtml(st.desc)}</div>
                  </div>
                  <span class="subtype-badge ${cnt > 0 ? "done" : "todo"}">
                    ${cnt > 0 ? `✓ ${cnt}회` : "미연습"}
                  </span>
                </div>
              `;
            })
            .join("");

          return `
            <div class="part-card">
              <div class="part-card-head">
                <div>
                  <span class="part-pill">${p.code} · ${p.questionsLabel}</span>
                  <div style="font-weight:800; font-size:15.5px;">${escapeHtml(p.name)}</div>
                  <div class="part-meta">${timeInfo}</div>
                </div>
                <div style="display:flex; gap:6px; flex-wrap:wrap;">
                  <button class="btn btn-sm btn-accent" onclick="app.startQuizMode('${p.id}', 'all')">📝 4지선다</button>
                  <button class="btn btn-sm btn-primary" onclick="app.startRandomDrill('${p.id}', 'all')">🎙️ 말하기</button>
                </div>
              </div>
              <div class="subtype-list">${rows}</div>
            </div>
          `;
        })
        .join("");
    },

    // ==================== MOCK TEST & DRILL LAUNCHERS ====================
    startFullMock() {
      this.mode = "mock";
      this.currentMockNumber = null;
      this.queue = generateFullMockQueue();
      this.currentIndex = 0;
      document.getElementById("drill-bar").style.display = "none";
      this.switchView("arena");
      this.renderCurrentItem(this.queue[0]);
    },

    startMockNumber(testNum) {
      this.mode = "mock";
      this.currentMockNumber = testNum;
      this.queue = generateNumberedMockQueue(testNum);
      this.currentIndex = 0;
      document.getElementById("drill-bar").style.display = "none";
      this.switchView("arena");
      this.renderCurrentItem(this.queue[0]);
    },

    startRandomDrill(partFilter = "all", subTypeFilter = "all") {
      this.mode = "drill";
      this.drillCount = 0;
      document.getElementById("drill-bar").style.display = "flex";
      document.getElementById("filter-part").value = String(partFilter);
      this.populateSubTypeFilter(String(partFilter));
      document.getElementById("filter-subtype").value = String(subTypeFilter);
      this.prepareDrillPool(String(partFilter), String(subTypeFilter));
      this.switchView("arena");
      this.loadNextFromDrillPool(true);
    },

    startUncoveredDrill() {
      const allSubTypes = this.getAllSubTypes();
      const uncoveredIds = new Set(
        allSubTypes.filter((st) => !(this.progress.practicedSubTypes[st.id] > 0)).map((st) => st.id)
      );
      if (uncoveredIds.size === 0) {
        alert("축하합니다! 토스 25개 전 세부유형을 모두 1회 이상 연습하셨습니다. 전체 랜덤 셔플로 시작합니다!");
        this.startRandomDrill("all", "all");
        return;
      }
      this.mode = "drill";
      this.drillCount = 0;
      document.getElementById("drill-bar").style.display = "flex";
      document.getElementById("filter-part").value = "all";
      this.populateSubTypeFilter("all");
      this.drillPool = shuffle(
        this.allItems.filter((item) => uncoveredIds.has(item.baseSubType || item.subType))
      );
      this.switchView("arena");
      this.loadNextFromDrillPool(true);
    },

    populateSubTypeFilter(partVal) {
      const sel = document.getElementById("filter-subtype");
      let html = `<option value="all">전체 세부유형</option>`;
      const parts =
        partVal === "all"
          ? Object.values(window.TOSS_TEMPLATES.parts)
          : [window.TOSS_TEMPLATES.parts[Number(partVal)]].filter(Boolean);
      parts.forEach((p) => {
        p.subTypes.forEach((st) => {
          html += `<option value="${st.id}">[${p.code}] ${escapeHtml(st.name)}</option>`;
        });
      });
      sel.innerHTML = html;
    },

    onPartFilterChange() {
      const pVal = document.getElementById("filter-part").value;
      this.populateSubTypeFilter(pVal);
      this.applyDrillFilter();
    },

    applyDrillFilter() {
      const pVal = document.getElementById("filter-part").value;
      const stVal = document.getElementById("filter-subtype").value;
      this.mode = "drill";
      this.prepareDrillPool(pVal, stVal);
      this.loadNextFromDrillPool(true);
    },

    prepareDrillPool(partVal, subTypeVal) {
      let filtered = this.allItems;
      if (partVal !== "all") {
        filtered = filtered.filter((it) => String(it.part) === String(partVal));
      }
      if (subTypeVal !== "all") {
        filtered = filtered.filter(
          (it) => it.subType === subTypeVal || it.baseSubType === subTypeVal
        );
      }
      this.drillPool = shuffle(filtered);
    },

    nextRandomDrill() {
      this.loadNextFromDrillPool(true);
    },

    loadNextFromDrillPool(countIncrement) {
      if (this.drillPool.length === 0) {
        const pVal = document.getElementById("filter-part").value;
        const stVal = document.getElementById("filter-subtype").value;
        this.prepareDrillPool(pVal, stVal);
      }
      const next = this.drillPool.shift();
      if (countIncrement) this.drillCount += 1;
      this.renderCurrentItem(next);
    },

    // ==================== RENDER ARENA QUESTION ====================
    renderCurrentItem(item) {
      if (!item) return;
      this.stopTimer();
      stopTTS();
      this.stopRecordingIfActive();
      this.currentItem = item;
      this.phase = "ready";
      this.paused = false;

      // Badges
      const isMock = this.mode === "mock";
      document.getElementById("arena-mode-badge").textContent = isMock
        ? this.currentMockNumber
          ? `📅 제 ${this.currentMockNumber}회 실전 모의고사`
          : "🚀 실전 랜덤 모의고사 (Q1~Q11)"
        : "🎲 랜덤 집중 드릴";
      document.getElementById("arena-part-badge").textContent = `Part ${item.part} (${item.qNumLabel})`;
      document.getElementById("arena-subtype-badge").textContent = item.subTypeName;
      document.getElementById("arena-progress-badge").textContent = isMock
        ? `${this.currentIndex + 1} / ${this.queue.length}`
        : `드릴 #${Math.max(1, this.drillCount)}`;

      document.getElementById("btn-next-q").textContent = isMock
        ? this.currentIndex + 1 < this.queue.length
          ? "다음 문항 (Q" + (this.currentIndex + 2) + ") ➔"
          : "모의고사 완료 🎉"
        : "다음 랜덤 문제 ➔";

      // Reset timer display
      const initialSec = item.tableReadTime ? item.tableReadTime : item.prepTime;
      this.updateTimerUI("ready", initialSec, initialSec);
      document.getElementById("btn-timer-start").disabled = false;
      document.getElementById("btn-timer-pause").disabled = true;
      document.getElementById("btn-skip-phase").disabled = true;
      document.getElementById("playback-audio").style.display = "none";
      document.getElementById("stt-transcript").innerHTML =
        `<span style="color:var(--text-muted);">[실시간 음성인식 텍스트] 녹음을 시작하면 영어 발화가 여기에 표시됩니다 (Chrome/Edge 지원).</span>`;

      // Direction & Body
      const dirEl = document.getElementById("q-direction");
      const bodyEl = document.getElementById("q-body");

      if (item.part === 1) {
        dirEl.textContent =
          "Directions: In this part of the test, you will read aloud the text on the screen. You will have 45 seconds to prepare. Then you will have 45 seconds to read the text aloud.";
        bodyEl.innerHTML = `
          <div style="font-size:13px; color:var(--accent); font-weight:700; margin-bottom:8px;">📄 ${escapeHtml(item.data.title)}</div>
          <div class="p1-text">${escapeHtml(item.data.text)}</div>
          <div style="margin-top:12px;">
            <button class="btn btn-sm btn-outline" onclick="app.toggleP1Phrasing()">✂️ 시계토끼 끊어읽기(/) &amp; 억양(↗↘) 가이드 토글</button>
          </div>
          <div id="p1-phrasing-box" class="p1-phrasing" style="display:none;">
            <div style="font-weight:800; margin-bottom:6px;">🐰 끊어읽기 &amp; 억양 가이드:</div>
            <div>${escapeHtml(item.data.phrasing)}</div>
            <div style="margin-top:8px; font-size:12.5px; color:#fcd34d;">
              <strong>강세 포인트:</strong> ${item.data.stressWords.map(escapeHtml).join(" · ")}
            </div>
          </div>
        `;
      } else if (item.part === 2) {
        dirEl.textContent =
          "Directions: In this part of the test, you will describe the picture on your screen in as much detail as you can. You will have 45 seconds to prepare. Then you will have 30 seconds to speak about the picture.";
        bodyEl.innerHTML = `
          <div class="p2-photo-wrap">
            <img src="${escapeHtml(item.data.image)}" alt="${escapeHtml(item.data.title)}" />
          </div>
          <div style="font-size:12.5px; color:var(--text-muted);">📷 ${escapeHtml(item.data.title)}</div>
        `;
      } else if (item.part === 3) {
        dirEl.textContent =
          `Directions: ${item.data.intro} (Prep: 3 seconds / Response: ${item.speakTime} seconds)`;
        bodyEl.innerHTML = `
          <div class="badge badge-amber" style="margin-bottom:10px;">주제: ${escapeHtml(item.data.topic)}</div>
          <div class="q-prompt-box">
            <div style="font-size:12.5px; color:#60a5fa; margin-bottom:6px;">Question ${item.data.qNum}</div>
            ${escapeHtml(item.data.question)}
          </div>
        `;
      } else if (item.part === 4) {
        const tbl = item.data.table;
        dirEl.textContent =
          `Directions: Respond to the question using the information provided. ${
            item.tableReadTime ? "You have 45 seconds to read the table first. " : ""
          }Prep: 3 seconds / Response: ${item.speakTime} seconds${
            item.repeatTwice ? " (Question 10 is read TWICE!)" : ""
          }`;
        const ths = tbl.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join("");
        const trs = tbl.rows
          .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
          .join("");
        bodyEl.innerHTML = `
          <div class="p4-table-card">
            <div class="p4-table-title">${escapeHtml(tbl.title)}</div>
            <div class="p4-table-sub">${escapeHtml(tbl.subtitle)}</div>
            <div class="p4-table-scroll">
              <table class="p4-table">
                <thead><tr>${ths}</tr></thead>
                <tbody>${trs}</tbody>
              </table>
            </div>
            ${tbl.footnote ? `<div class="p4-footnote">${escapeHtml(tbl.footnote)}</div>` : ""}
          </div>
          <div class="q-prompt-box">
            <div style="font-size:12.5px; color:#60a5fa; margin-bottom:6px;">
              Question ${item.data.qNum} (${escapeHtml(item.data.qType)}) ${item.repeatTwice ? "🔁 2회 재생" : ""}
            </div>
            ${escapeHtml(item.data.question)}
          </div>
        `;
      } else if (item.part === 5) {
        dirEl.textContent =
          "Directions: In this part of the test, you will give your opinion about a specific topic. Be sure to say as much as you can in the time allowed. You will have 45 seconds to prepare. Then you will have 60 seconds to speak.";
        bodyEl.innerHTML = `
          <div class="q-prompt-box">
            <div style="font-size:12.5px; color:#60a5fa; margin-bottom:6px;">Question 11 · ${escapeHtml(item.data.subTypeName)}</div>
            ${escapeHtml(item.data.question)}
          </div>
          <div style="margin-top:12px; background:rgba(245,158,11,0.1); border:1px solid rgba(245,158,11,0.35); border-radius:10px; padding:12px;">
            <div style="font-size:12.5px; font-weight:800; color:var(--accent); margin-bottom:6px;">📝 45초 핵심 단어 메모장 (긴 문장 X · 키워드만 빠르게 메모!)</div>
            <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(160px,1fr)); gap:6px;">
              <input class="text-input" style="font-size:12.5px;" placeholder="1. 입장 (Agree / A 선택)" />
              <input class="text-input" style="font-size:12.5px;" placeholder="2. 이유1 + 과거 개인경험" />
              <input class="text-input" style="font-size:12.5px;" placeholder="3. 이유2 + 보도자료 예시" />
            </div>
          </div>
        `;
      }

      this.renderHintPanel(item);
      this.toggleHints();
    },

    toggleP1Phrasing() {
      const box = document.getElementById("p1-phrasing-box");
      if (box) box.style.display = box.style.display === "none" ? "block" : "none";
    },

    toggleHints() {
      const show = document.getElementById("toggle-hints").checked;
      document.getElementById("arena-grid").classList.toggle("exam-hidden-hints", !show);
    },

    renderHintPanel(item) {
      const partMeta = window.TOSS_TEMPLATES.parts[item.part];
      const goldMap = {};
      window.TOSS_TEMPLATES.goldenSentences.forEach((g) => (goldMap[g.id] = g));

      let html = "";

      // 1. Part-specific 시계토끼 Skeleton
      html += `
        <div class="hint-block">
          <h4>📐 ${partMeta.code} 시계토끼 뼈대 공식</h4>
          ${partMeta.skeleton
            .map(
              (s) => `
            <div class="skeleton-item">
              <div class="skeleton-step">${escapeHtml(s.step)}</div>
              <div>${escapeHtml(s.expr)}</div>
            </div>`
            )
            .join("")}
        </div>
      `;

      // 2. Question-specific tip & outline
      if (item.part === 1) {
        html += `
          <div class="hint-block">
            <h4>💡 이 지문 시계토끼 공략 팁</h4>
            <div style="font-size:13.5px;">${escapeHtml(item.data.rabbitTip)}</div>
            <div style="margin-top:10px;">
              <button class="btn btn-sm btn-accent" onclick="app.speakPassageModel()">🔊 원어민 모범 낭독 듣기</button>
            </div>
          </div>
        `;
      } else if (item.part === 2) {
        const sk = item.data.rabbitSkeleton;
        html += `
          <div class="hint-block">
            <h4>🖼️ 이 사진 5단계 시계토끼 묘사</h4>
            <div class="skeleton-item"><span class="skeleton-step">1. 장소:</span> ${escapeHtml(sk.place)}</div>
            <div class="skeleton-item"><span class="skeleton-step">2. 인원:</span> ${escapeHtml(sk.people)}</div>
            <div class="skeleton-item"><span class="skeleton-step">3. 메인 인물:</span> ${escapeHtml(sk.main)}</div>
            <div class="skeleton-item"><span class="skeleton-step">4. 주변/배경:</span> ${escapeHtml(sk.details)}</div>
            <div class="skeleton-item"><span class="skeleton-step">5. 마무리:</span> ${escapeHtml(sk.closing)}</div>
            <div style="margin-top:8px; font-size:12px; color:#93c5fd;">
              <strong>핵심 표현:</strong> ${item.data.keyVocab.map(escapeHtml).join(" · ")}
            </div>
          </div>
        `;
      } else if (item.part === 3 || item.part === 5) {
        if (item.part === 5) {
          const ol = item.data.rabbitOutline;
          html += `
            <div class="hint-block">
              <h4>🎯 추천 입장: ${escapeHtml(item.data.recommendedStance)}</h4>
              <div class="skeleton-item"><span class="skeleton-step">서론:</span> ${escapeHtml(ol.intro)}</div>
              <div class="skeleton-item"><span class="skeleton-step">본론 1:</span> ${escapeHtml(ol.body1)}</div>
              <div class="skeleton-item"><span class="skeleton-step">본론 2:</span> ${escapeHtml(ol.body2)}</div>
              <div class="skeleton-item"><span class="skeleton-step">결론:</span> ${escapeHtml(ol.conclusion)}</div>
            </div>
          `;
        } else {
          html += `
            <div class="hint-block">
              <h4>💡 시계토끼 즉답 포인트</h4>
              <div style="font-size:13.5px;">${escapeHtml(item.data.rabbitTip)}</div>
            </div>
          `;
        }

        // Linked Golden Sentences!
        const gIds = item.data.goldenIds || [];
        if (gIds.length) {
          html += `
            <div class="hint-block">
              <h4>✨ 바로 갖다 붙이는 시계토끼 만능문장</h4>
              ${gIds
                .map((gid) => {
                  const g = goldMap[gid];
                  if (!g) return "";
                  return `
                    <div class="golden-chip-card">
                      <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                        <span class="badge badge-amber" style="font-size:10.5px;">${g.id} · ${escapeHtml(g.category)}</span>
                        <button class="btn btn-sm btn-outline" style="padding:3px 8px; font-size:11px;" onclick="app.speakGolden('${g.id}')">🔊 듣기</button>
                      </div>
                      <div class="golden-en" style="margin-top:5px;">${escapeHtml(g.en)}</div>
                      <div class="golden-ko">${escapeHtml(g.ko)}</div>
                    </div>
                  `;
                })
                .join("")}
            </div>
          `;
        }
      } else if (item.part === 4) {
        html += `
          <div class="hint-block">
            <h4>💡 시계토끼 표 공략 포인트</h4>
            <div style="font-size:13.5px;">${escapeHtml(item.data.rabbitTip)}</div>
          </div>
        `;
      }

      // 3. Model Answer (for Part 2, 3, 4, 5)
      if (item.data.modelAnswer) {
        html += `
          <div class="hint-block">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <h4 style="margin-bottom:0;">✅ 시계토끼 모범 답안</h4>
              <button class="btn btn-sm btn-success" style="padding:4px 10px; font-size:11.5px;" onclick="app.speakModelAnswer()">🔊 모범답안 듣기</button>
            </div>
            <div class="model-answer-box">${escapeHtml(item.data.modelAnswer)}</div>
          </div>
        `;
      }

      document.getElementById("hint-content").innerHTML = html;
    },

    // ==================== TIMER & AUTHENTIC EXAM FLOW ====================
    startQuestionFlow() {
      if (!this.currentItem) return;
      this.stopTimer();
      stopTTS();
      this.paused = false;
      document.getElementById("btn-timer-start").disabled = true;
      document.getElementById("btn-timer-pause").disabled = false;
      document.getElementById("btn-skip-phase").disabled = false;

      const item = this.currentItem;

      // Part 4 Q8 starts with 45s table reading
      if (item.tableReadTime && item.tableReadTime > 0) {
        speakText("Begin reading the information on the screen now.", () => {
          playBeep(660, 0.16, 1);
          this.runPhase("reading", item.tableReadTime, () => {
            this.announceAndPrep();
          });
        });
      } else {
        this.announceAndPrep();
      }
    },

    announceAndPrep() {
      const item = this.currentItem;
      const readPrompt = (cb) => {
        if (item.part === 3) {
          speakText(item.data.question, cb);
        } else if (item.part === 4) {
          if (item.repeatTwice) {
            speakText(item.data.question, () => {
              setTimeout(() => speakText(item.data.question, cb), 700);
            });
          } else {
            speakText(item.data.question, cb);
          }
        } else if (item.part === 5) {
          speakText(item.data.question, cb);
        } else {
          cb();
        }
      };

      readPrompt(() => {
        speakText("Begin preparing now.", () => {
          playBeep(784, 0.15, 1);
          this.runPhase("prep", item.prepTime, () => {
            speakText("Begin speaking now.", () => {
              playBeep(1046, 0.14, 2);
              this.runPhase("speak", item.speakTime, () => {
                playBeep(523, 0.25, 1);
                this.finishCurrentQuestion();
              });
            });
          });
        });
      });
    },

    runPhase(phaseName, seconds, onComplete) {
      this.stopTimer();
      this.phase = phaseName;
      this.timeLeft = seconds;
      this.phaseTotal = seconds;
      this.onPhaseComplete = onComplete;
      this.updateTimerUI(phaseName, this.timeLeft, this.phaseTotal);

      this.timerHandle = setInterval(() => {
        if (this.paused) return;
        this.timeLeft -= 1;
        this.updateTimerUI(phaseName, Math.max(0, this.timeLeft), this.phaseTotal);
        if (this.timeLeft <= 0) {
          this.stopTimer();
          if (onComplete) onComplete();
        }
      }, 1000);
    },

    stopTimer() {
      if (this.timerHandle) {
        clearInterval(this.timerHandle);
        this.timerHandle = null;
      }
    },

    togglePause() {
      this.paused = !this.paused;
      document.getElementById("btn-timer-pause").textContent = this.paused ? "▶ 재개" : "⏸ 일시정지";
    },

    skipPhase() {
      if (!this.onPhaseComplete) return;
      this.stopTimer();
      stopTTS();
      const cb = this.onPhaseComplete;
      this.onPhaseComplete = null;
      cb();
    },

    finishCurrentQuestion() {
      this.phase = "done";
      this.updateTimerUI("done", 0, 1);
      document.getElementById("btn-timer-start").disabled = false;
      document.getElementById("btn-timer-pause").disabled = true;
      document.getElementById("btn-skip-phase").disabled = true;
      this.stopRecordingIfActive();
      this.recordPractice(this.currentItem);

      const autoAdvance = document.getElementById("toggle-auto").checked;
      if (autoAdvance && this.mode === "mock" && this.currentIndex + 1 < this.queue.length) {
        setTimeout(() => {
          if (this.phase === "done") this.goNextQuestion(true);
        }, 2500);
      }
    },

    goNextQuestion(autoStart = false) {
      this.stopTimer();
      stopTTS();
      this.stopRecordingIfActive();

      // Count as practiced if user moved on after interacting or reviewing
      if (this.currentItem && this.phase !== "done") {
        this.recordPractice(this.currentItem);
      }

      if (this.mode === "mock") {
        if (this.currentIndex + 1 < this.queue.length) {
          this.currentIndex += 1;
          this.renderCurrentItem(this.queue[this.currentIndex]);
          if (autoStart) this.startQuestionFlow();
        } else {
          this.progress.completedMocks += 1;
          if (this.currentMockNumber && !this.progress.completedMockNumbers.includes(this.currentMockNumber)) {
            this.progress.completedMockNumbers.push(this.currentMockNumber);
          }
          saveProgress(this.progress);
          alert(
            this.currentMockNumber
              ? `🎉 제 ${this.currentMockNumber}회 실전 모의고사(Q1~Q11)를 완료했습니다!`
              : "🎉 실전 랜덤 모의고사(Q1~Q11)를 완료했습니다! 홈 대시보드에서 유형 커버리지를 확인해보세요."
          );
          this.switchView("home");
        }
      } else {
        this.loadNextFromDrillPool(true);
      }
    },

    recordPractice(item) {
      if (!item) return;
      const stKey = item.baseSubType || item.subType;
      this.progress.practicedSubTypes[stKey] = (this.progress.practicedSubTypes[stKey] || 0) + 1;
      this.progress.totalPracticed += 1;
      this.progress.history.unshift({
        date: new Date().toLocaleString("ko-KR"),
        mode: this.mode === "mock" ? "실전 모의고사" : "랜덤 드릴",
        partLabel: `Part ${item.part} (${item.qNumLabel})`,
        subTypeName: item.subTypeName,
        title: item.title
      });
      if (this.progress.history.length > 60) this.progress.history.pop();
      saveProgress(this.progress);
    },

    updateTimerUI(phase, sec, total) {
      const mins = String(Math.floor(sec / 60)).padStart(2, "0");
      const rem = String(sec % 60).padStart(2, "0");
      document.getElementById("timer-digits").textContent = `${mins}:${rem}`;

      const dot = document.getElementById("phase-dot");
      const bar = document.getElementById("timer-progress-bar");
      const label = document.getElementById("phase-label");
      const sub = document.getElementById("phase-sub");

      dot.className = "phase-dot";
      bar.className = "timer-progress-bar";
      const pct = total > 0 ? (sec / total) * 100 : 0;
      bar.style.width = `${Math.max(0, Math.min(100, pct))}%`;

      if (phase === "ready") {
        label.textContent = "준비 대기 중 (READY)";
        sub.textContent = "▶ 실전 시작 버튼을 누르면 실제 토스처럼 안내음·비프음과 함께 시작됩니다.";
      } else if (phase === "reading") {
        dot.classList.add("prep");
        bar.classList.add("prep");
        label.textContent = "📋 표 읽기 시간 (READING 45초)";
        sub.textContent = "제목, 날짜/시간, 별표(*) 취소·변경 주석, 중복 담당자를 빠르게 스캔하세요!";
      } else if (phase === "prep") {
        dot.classList.add("prep");
        bar.classList.add("prep");
        label.textContent = "⏱️ 준비 시간 (PREPARATION)";
        sub.textContent = "시계토끼 뼈대 공식과 만능문장 키워드를 머릿속으로 배치하세요!";
      } else if (phase === "speak") {
        dot.classList.add("speak");
        bar.classList.add("speak");
        label.textContent = "🔴 답변 시간 (SPEAKING NOW)";
        sub.textContent = "자신감 있게 끝까지 말하세요! (내 답변 녹음 버튼으로 녹음 가능)";
      } else if (phase === "done") {
        dot.classList.add("done");
        bar.classList.add("done");
        label.textContent = "✅ 답변 완료 (REVIEW)";
        sub.textContent = "우측 시계토끼 모범답안과 비교해보고 다음 문항으로 넘어가세요.";
      }
    },

    // ==================== TTS HELPERS ====================
    speakCurrentPrompt() {
      if (!this.currentItem) return;
      const it = this.currentItem;
      if (it.part === 1) speakText(it.data.text);
      else if (it.part === 2) speakText("Describe the picture on your screen in as much detail as you can.");
      else speakText(it.data.question);
    },

    speakPassageModel() {
      if (this.currentItem && this.currentItem.part === 1) {
        speakText(this.currentItem.data.text);
      }
    },

    speakModelAnswer() {
      if (this.currentItem && this.currentItem.data.modelAnswer) {
        speakText(this.currentItem.data.modelAnswer);
      }
    },

    speakGolden(id) {
      const found = window.TOSS_TEMPLATES.goldenSentences.find((g) => g.id === id);
      if (found) speakText(found.en);
    },

    // ==================== VOICE RECORDER & STT ====================
    async toggleRecording() {
      if (this.isRecording) {
        this.stopRecordingIfActive();
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        this.audioChunks = [];
        this.mediaRecorder = new MediaRecorder(stream);
        this.mediaRecorder.ondataavailable = (e) => {
          if (e.data.size > 0) this.audioChunks.push(e.data);
        };
        this.mediaRecorder.onstop = () => {
          const blob = new Blob(this.audioChunks, { type: "audio/webm" });
          const url = URL.createObjectURL(blob);
          const audioEl = document.getElementById("playback-audio");
          audioEl.src = url;
          audioEl.style.display = "inline-block";
          stream.getTracks().forEach((t) => t.stop());
        };
        this.mediaRecorder.start();
        this.isRecording = true;
        document.getElementById("btn-rec").textContent = "⏹ 녹음 중지";
        document.getElementById("rec-status").textContent = "🔴 녹음 중입니다... 영어로 말해보세요!";

        // Optional Web Speech Recognition
        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRec) {
          this.recognition = new SpeechRec();
          this.recognition.lang = "en-US";
          this.recognition.continuous = true;
          this.recognition.interimResults = true;
          let finalTxt = "";
          this.recognition.onresult = (event) => {
            let interim = "";
            for (let i = event.resultIndex; i < event.results.length; i++) {
              if (event.results[i].isFinal) finalTxt += event.results[i][0].transcript + " ";
              else interim += event.results[i][0].transcript;
            }
            document.getElementById("stt-transcript").innerHTML =
              `<strong>${escapeHtml(finalTxt)}</strong><span style="color:var(--text-muted);">${escapeHtml(interim)}</span>`;
          };
          this.recognition.start();
        }
      } catch (err) {
        document.getElementById("rec-status").textContent =
          "⚠️ 마이크 권한이 없거나 브라우저에서 지원되지 않습니다.";
      }
    },

    stopRecordingIfActive() {
      if (this.mediaRecorder && this.isRecording) {
        try { this.mediaRecorder.stop(); } catch (e) {}
      }
      if (this.recognition) {
        try { this.recognition.stop(); } catch (e) {}
        this.recognition = null;
      }
      this.isRecording = false;
      const btn = document.getElementById("btn-rec");
      if (btn) btn.textContent = "🎙️ 내 답변 녹음";
      const st = document.getElementById("rec-status");
      if (st && st.textContent.includes("녹음 중")) {
        st.textContent = "✅ 녹음 완료! 재생 버튼으로 내 발화를 확인하세요.";
      }
    },

    // ==================== VAULT (시계토끼 만능도감 50선) ====================
    renderVault() {
      // 1. Part formulas
      const formulasEl = document.getElementById("vault-part-formulas");
      formulasEl.innerHTML = Object.values(window.TOSS_TEMPLATES.parts)
        .map(
          (p) => `
          <div class="part-card">
            <div>
              <span class="part-pill">${p.code} · ${p.questionsLabel}</span>
              <div style="font-weight:800; font-size:15px;">${escapeHtml(p.name)}</div>
            </div>
            <div style="font-size:12.5px; color:#cbd5e1;">
              ${p.rabbitStrategy.map((s) => `<div style="margin-bottom:4px;">• ${escapeHtml(s)}</div>`).join("")}
            </div>
            <div class="hint-block" style="margin-top:auto;">
              <h4>만능 뼈대</h4>
              ${p.skeleton
                .map(
                  (sk) =>
                    `<div class="skeleton-item"><span class="skeleton-step">${escapeHtml(sk.step)}:</span> ${escapeHtml(sk.expr)}</div>`
                )
                .join("")}
            </div>
          </div>`
        )
        .join("");

      // 1.5. 1-Second Tense Reflex Cheat Sheet (PDF p.14)
      const rxGrid = document.getElementById("vault-reflex-grid");
      if (rxGrid && window.TOSS_TEMPLATES.tenseReflex) {
        rxGrid.innerHTML = window.TOSS_TEMPLATES.tenseReflex
          .map(
            (r) => `
            <div class="golden-card">
              <div style="font-size:12px; color:#93c5fd; font-weight:700;">Q: ${escapeHtml(r.q)}</div>
              <div class="golden-en">${escapeHtml(r.answer)}</div>
              <div style="font-size:12px; color:#fbbf24; font-weight:700;">🔊 ${escapeHtml(r.pron)}</div>
              <div class="golden-ko">💡 ${escapeHtml(r.hint)}</div>
            </div>`
          )
          .join("");
      }

      // 2. Category chips
      const categories = ["전체", ...new Set(window.TOSS_TEMPLATES.goldenSentences.map((g) => g.category))];
      document.getElementById("vault-category-chips").innerHTML = categories
        .map(
          (cat) => `
          <button class="chip ${this.vaultCategory === cat ? "active" : ""}" onclick="app.setVaultCategory('${escapeHtml(cat)}')">
            ${escapeHtml(cat)}
          </button>`
        )
        .join("");

      this.renderVaultSentences();
    },

    setVaultCategory(cat) {
      this.vaultCategory = cat;
      this.renderVault();
    },

    toggleStar(id) {
      const idx = this.progress.starredGolden.indexOf(id);
      if (idx >= 0) this.progress.starredGolden.splice(idx, 1);
      else this.progress.starredGolden.push(id);
      saveProgress(this.progress);
      this.renderVaultSentences();
    },

    renderVaultSentences() {
      const q = (document.getElementById("vault-search").value || "").trim().toLowerCase();
      const onlyStarred = document.getElementById("vault-only-starred").checked;

      const list = window.TOSS_TEMPLATES.goldenSentences.filter((g) => {
        if (this.vaultCategory !== "전체" && g.category !== this.vaultCategory) return false;
        if (onlyStarred && !this.progress.starredGolden.includes(g.id)) return false;
        if (q) {
          const hay = `${g.id} ${g.category} ${g.en} ${g.ko} ${g.tip}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      document.getElementById("vault-golden-grid").innerHTML = list.length
        ? list
            .map((g) => {
              const starred = this.progress.starredGolden.includes(g.id);
              return `
                <div class="golden-card">
                  <div class="golden-card-top">
                    <span class="badge badge-amber">${g.id} · ${escapeHtml(g.category)}</span>
                    <div style="display:flex; align-items:center; gap:6px;">
                      <button class="btn btn-sm btn-outline" style="padding:3px 9px; font-size:11.5px;" onclick="app.speakGolden('${g.id}')">🔊 발음</button>
                      <button class="star-btn ${starred ? "starred" : ""}" onclick="app.toggleStar('${g.id}')" title="즐겨찾기">
                        ${starred ? "★" : "☆"}
                      </button>
                    </div>
                  </div>
                  <div class="golden-en">${escapeHtml(g.en)}</div>
                  ${g.pron ? `<div style="font-size:12px; color:#fbbf24; font-weight:700;">🔊 ${escapeHtml(g.pron)}</div>` : ""}
                  <div class="golden-ko">${escapeHtml(g.ko)}</div>
                  <div style="font-size:11.5px; color:#93c5fd;">💡 ${escapeHtml(g.tip)}</div>
                </div>
              `;
            })
            .join("")
        : `<div class="card" style="grid-column:1/-1; text-align:center; color:var(--text-muted);">검색 결과가 없습니다.</div>`;
    },

    // ==================== 4-CHOICE RANDOM QUIZ ENGINE ====================
    startQuizMode(partFilter = "all", subTypeFilter = "all") {
      document.getElementById("quiz-filter-part").value = String(partFilter);
      this.populateQuizSubTypeFilter(String(partFilter));
      document.getElementById("quiz-filter-subtype").value = String(subTypeFilter);
      this.prepareQuizPool(String(partFilter), String(subTypeFilter));
      this.switchView("quiz");
      this.nextQuizQuestion();
    },

    populateQuizSubTypeFilter(partVal) {
      const sel = document.getElementById("quiz-filter-subtype");
      if (!sel) return;
      let html = `<option value="all">전체 세부유형</option>`;
      const parts =
        partVal === "all"
          ? Object.values(window.TOSS_TEMPLATES.parts)
          : [window.TOSS_TEMPLATES.parts[Number(partVal)]].filter(Boolean);
      parts.forEach((p) => {
        p.subTypes.forEach((st) => {
          html += `<option value="${st.id}">[${p.code}] ${escapeHtml(st.name)}</option>`;
        });
      });
      sel.innerHTML = html;
    },

    onQuizPartChange() {
      const pVal = document.getElementById("quiz-filter-part").value;
      this.populateQuizSubTypeFilter(pVal);
      this.applyQuizFilter();
    },

    applyQuizFilter() {
      const pVal = document.getElementById("quiz-filter-part").value;
      const stVal = document.getElementById("quiz-filter-subtype").value;
      this.prepareQuizPool(pVal, stVal);
      this.nextQuizQuestion();
    },

    prepareQuizPool(partVal, subTypeVal) {
      let list = this.allQuizzes;
      if (partVal !== "all") {
        list = list.filter((q) => String(q.part) === String(partVal));
      }
      if (subTypeVal !== "all") {
        list = list.filter((q) => q.subType === subTypeVal || q.baseSubType === subTypeVal);
      }
      this.quizPool = shuffle(list);
    },

    startWrongQuizReview() {
      const wrongSet = new Set(this.progress.wrongQuizIds || []);
      const wrongs = this.allQuizzes.filter((q) => wrongSet.has(q.id));
      if (!wrongs.length) {
        alert("아직 틀린 문제가 없습니다! 랜덤 퀴즈를 먼저 풀어보세요.");
        return;
      }
      this.quizPool = shuffle(wrongs);
      this.switchView("quiz");
      this.nextQuizQuestion();
    },

    nextQuizQuestion() {
      stopTTS();
      if (!this.quizPool.length) {
        const pVal = document.getElementById("quiz-filter-part")
          ? document.getElementById("quiz-filter-part").value
          : "all";
        const stVal = document.getElementById("quiz-filter-subtype")
          ? document.getElementById("quiz-filter-subtype").value
          : "all";
        this.prepareQuizPool(pVal, stVal);
      }
      const q = this.quizPool.shift();
      if (!q) return;
      this.currentQuiz = q;
      this.currentShuffledOptions = shuffle(q.options);
      this.quizAnswered = false;
      this.renderQuizQuestion();
    },

    renderQuizQuestion() {
      const q = this.currentQuiz;
      if (!q) return;

      document.getElementById("quiz-part-badge").textContent = `Part ${q.part} (${q.qNumLabel})`;
      document.getElementById("quiz-subtype-badge").textContent = q.subTypeName;
      document.getElementById("quiz-streak-badge").textContent = `🔥 ${this.quizScore.streak}연속 정답`;
      const pct = this.quizScore.total > 0 ? Math.round((this.quizScore.correct / this.quizScore.total) * 100) : 0;
      document.getElementById("quiz-score-text").textContent =
        `점수: ${this.quizScore.correct} / ${this.quizScore.total} (${pct}%)`;

      const wrongBtn = document.getElementById("btn-quiz-wrong-only");
      if (wrongBtn) {
        const wc = (this.progress.wrongQuizIds || []).length;
        wrongBtn.textContent = `🔁 틀린 문제만 다시 풀기 (${wc})`;
      }

      // Render context (Part 1 text, Part 2 photo, Part 3 topic, Part 4 table, Part 5 badge)
      const ctxEl = document.getElementById("quiz-context");
      if (q.promptType === "part1") {
        ctxEl.innerHTML = `
          <div style="font-size:13px; color:var(--accent); font-weight:700; margin-bottom:8px;">📄 Part 1 지문: ${escapeHtml(q.sourceData.title)}</div>
          <div class="p1-text">${escapeHtml(q.sourceData.text)}</div>
        `;
      } else if (q.promptType === "part2") {
        ctxEl.innerHTML = `
          <div class="p2-photo-wrap">
            <img src="${escapeHtml(q.sourceData.image)}" alt="${escapeHtml(q.sourceData.title)}" />
          </div>
          <div style="font-size:12.5px; color:var(--text-muted);">📷 ${escapeHtml(q.sourceData.title)}</div>
        `;
      } else if (q.promptType === "part3") {
        ctxEl.innerHTML = `
          <div class="q-direction">${escapeHtml(q.sourceData.intro)}</div>
          <span class="badge badge-amber">주제: ${escapeHtml(q.sourceData.topic)}</span>
        `;
      } else if (q.promptType === "part4") {
        const tbl = q.sourceData.table;
        const ths = tbl.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join("");
        const trs = tbl.rows
          .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
          .join("");
        ctxEl.innerHTML = `
          <div class="p4-table-card">
            <div class="p4-table-title">${escapeHtml(tbl.title)}</div>
            <div class="p4-table-sub">${escapeHtml(tbl.subtitle)}</div>
            <div class="p4-table-scroll">
              <table class="p4-table">
                <thead><tr>${ths}</tr></thead>
                <tbody>${trs}</tbody>
              </table>
            </div>
            ${tbl.footnote ? `<div class="p4-footnote">${escapeHtml(tbl.footnote)}</div>` : ""}
          </div>
        `;
      } else {
        ctxEl.innerHTML = `<span class="badge badge-amber">Part 5 · ${escapeHtml(q.subTypeName)} (60초 의견 제시)</span>`;
      }

      document.getElementById("quiz-question-box").innerHTML = `
        <div style="font-size:12px; color:#60a5fa; margin-bottom:6px;">아래 4개 보기 중 토익스피킹 최고 득점 답변을 선택하세요</div>
        ${escapeHtml(q.questionText)}
      `;

      const letters = ["A", "B", "C", "D"];
      document.getElementById("quiz-options").innerHTML = this.currentShuffledOptions
        .map(
          (opt, idx) => `
          <button class="quiz-opt-btn" id="quiz-opt-${idx}" onclick="app.selectQuizOption(${idx})">
            <span class="quiz-opt-letter">${letters[idx]}</span>
            <span>${escapeHtml(opt.label)}</span>
          </button>`
        )
        .join("");

      document.getElementById("quiz-feedback-area").innerHTML = "";
    },

    selectQuizOption(idx) {
      if (this.quizAnswered) return;
      this.quizAnswered = true;
      const q = this.currentQuiz;
      const chosen = this.currentShuffledOptions[idx];
      const letters = ["A", "B", "C", "D"];

      // Highlight options
      this.currentShuffledOptions.forEach((opt, i) => {
        const btn = document.getElementById(`quiz-opt-${i}`);
        if (!btn) return;
        btn.disabled = true;
        if (opt.isCorrect) btn.classList.add("correct");
        else if (i === idx) btn.classList.add("wrong");
      });

      // Update score & progress
      this.quizScore.total += 1;
      if (chosen.isCorrect) {
        this.quizScore.correct += 1;
        this.quizScore.streak += 1;
        playBeep(880, 0.12, 2);
        // Remove from wrong list if previously wrong
        this.progress.wrongQuizIds = (this.progress.wrongQuizIds || []).filter((id) => id !== q.id);
      } else {
        this.quizScore.streak = 0;
        playBeep(260, 0.28, 1);
        if (!this.progress.wrongQuizIds.includes(q.id)) {
          this.progress.wrongQuizIds.push(q.id);
        }
      }

      // Record coverage
      const stKey = q.baseSubType || q.subType;
      this.progress.practicedSubTypes[stKey] = (this.progress.practicedSubTypes[stKey] || 0) + 1;
      this.progress.totalPracticed += 1;
      this.progress.history.unshift({
        date: new Date().toLocaleString("ko-KR"),
        mode: chosen.isCorrect ? "4지선다 퀴즈 (정답)" : "4지선다 퀴즈 (오답)",
        partLabel: `Part ${q.part} (${q.qNumLabel})`,
        subTypeName: q.subTypeName,
        title: q.title
      });
      if (this.progress.history.length > 60) this.progress.history.pop();
      saveProgress(this.progress);

      // Refresh score header
      document.getElementById("quiz-streak-badge").textContent = `🔥 ${this.quizScore.streak}연속 정답`;
      const pct = Math.round((this.quizScore.correct / this.quizScore.total) * 100);
      document.getElementById("quiz-score-text").textContent =
        `점수: ${this.quizScore.correct} / ${this.quizScore.total} (${pct}%)`;

      // Build 시계토끼 Golden Sentences & Formula block (ALWAYS shown, right or wrong!)
      const goldMap = {};
      window.TOSS_TEMPLATES.goldenSentences.forEach((g) => (goldMap[g.id] = g));

      let rabbitExtrasHtml = "";
      if (q.goldenIds && q.goldenIds.length) {
        rabbitExtrasHtml = q.goldenIds
          .map((gid) => {
            const g = goldMap[gid];
            if (!g) return "";
            return `
              <div class="golden-chip-card">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                  <span class="badge badge-amber" style="font-size:11px;">${g.id} · ${escapeHtml(g.category)}</span>
                  <button class="btn btn-sm btn-outline" style="padding:3px 9px; font-size:11.5px;" onclick="app.speakGolden('${g.id}')">🔊 발음 듣기</button>
                </div>
                <div class="golden-en" style="margin-top:5px;">${escapeHtml(g.en)}</div>
                <div class="golden-ko">${escapeHtml(g.ko)}</div>
                <div style="font-size:11.5px; color:#93c5fd; margin-top:3px;">💡 ${escapeHtml(g.tip)}</div>
              </div>
            `;
          })
          .join("");
      } else if (q.part === 1) {
        rabbitExtrasHtml = `
          <div class="golden-chip-card">
            <div style="font-weight:700; color:#fde68a; margin-bottom:4px;">✂️ 끊어읽기 &amp; 억양 가이드</div>
            <div style="font-size:13px; color:#f1f5f9;">${escapeHtml(q.sourceData.phrasing)}</div>
          </div>
        `;
      } else if (q.part === 2) {
        const sk = q.sourceData.rabbitSkeleton;
        rabbitExtrasHtml = `
          <div class="golden-chip-card">
            <div style="font-size:12.5px; color:#fef3c7;">
              <div><strong>1. 장소:</strong> ${escapeHtml(sk.place)}</div>
              <div><strong>2. 인원:</strong> ${escapeHtml(sk.people)}</div>
              <div><strong>3. 메인 인물:</strong> ${escapeHtml(sk.main)}</div>
              <div><strong>4. 주변/배경:</strong> ${escapeHtml(sk.details)}</div>
              <div><strong>5. 마무리:</strong> ${escapeHtml(sk.closing)}</div>
            </div>
          </div>
        `;
      } else if (q.part === 4) {
        rabbitExtrasHtml = `
          <div class="golden-chip-card">
            <div style="font-weight:700; color:#fde68a; margin-bottom:4px;">📌 Part 4 핵심 공략 &amp; 필수 전치사</div>
            <div style="font-size:13px;">${escapeHtml(q.sourceData.rabbitTip)}</div>
            <div style="font-size:12px; color:#93c5fd; margin-top:4px;">on + 날짜/요일 | at + 시각 | in/at + 장소</div>
          </div>
        `;
      }

      // Per-option explanations (A, B, C, D)
      const allExplanationsHtml = this.currentShuffledOptions
        .map(
          (opt, i) => `
          <div class="quiz-explain-item ${opt.isCorrect ? "right-item" : ""}">
            <div style="font-weight:800; margin-bottom:3px; color:${opt.isCorrect ? "var(--success)" : "#fca5a5"};">
              ${letters[i]}번 [${escapeHtml(opt.errorType)}] ${i === idx ? "👈 내 선택" : ""}
            </div>
            <div>${escapeHtml(opt.explanation)}</div>
          </div>`
        )
        .join("");

      const correctOpt = this.currentShuffledOptions.find((o) => o.isCorrect);

      document.getElementById("quiz-feedback-area").innerHTML = `
        <div class="quiz-feedback ${chosen.isCorrect ? "is-correct" : "is-wrong"}">
          <div class="quiz-feedback-title" style="color:${chosen.isCorrect ? "var(--success)" : "#f87171"};">
            ${chosen.isCorrect ? "✅ 정답입니다! 완벽하게 캐치했어요!" : `❌ 오답입니다! (${escapeHtml(chosen.errorType)})`}
          </div>
          <div style="font-size:14px; line-height:1.6;">
            ${escapeHtml(chosen.explanation)}
          </div>

          <div class="quiz-rabbit-box">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
              <div style="font-weight:800; color:var(--accent); font-size:15px;">🐰 이 문제에 쓰인 시계토끼 만능문장 &amp; 공식</div>
              ${
                q.part >= 2 && correctOpt
                  ? `<button class="btn btn-sm btn-success" onclick="app.speakCorrectQuizAnswer()">🔊 정답 답변 원어민 발음 듣기</button>`
                  : `<button class="btn btn-sm btn-success" onclick="app.speakCurrentQuiz()">🔊 지문 원어민 낭독 듣기</button>`
              }
            </div>
            <div style="font-size:13px; color:#e2e8f0; margin-bottom:10px; padding:8px 10px; background:rgba(15,23,42,0.55); border-radius:8px;">
              <strong>📐 적용 공식:</strong> ${escapeHtml(q.usedFormula)}
            </div>
            ${rabbitExtrasHtml}
          </div>

          <details style="margin-top:14px;" ${chosen.isCorrect ? "" : "open"}>
            <summary style="cursor:pointer; font-weight:700; font-size:13.5px; color:#93c5fd;">
              📋 전체 보기(A·B·C·D) 정답/오답 상세 해설 보기
            </summary>
            <div class="quiz-explain-list">${allExplanationsHtml}</div>
          </details>

          <div style="margin-top:18px; display:flex; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-primary" style="flex:1; min-height:48px;" onclick="app.nextQuizQuestion()">다음 랜덤 문제 풀기 ➔</button>
          </div>
        </div>
      `;
    },

    speakCurrentQuiz() {
      const q = this.currentQuiz;
      if (!q) return;
      if (q.promptType === "part1") speakText(q.sourceData.text);
      else if (q.promptType === "part2") speakText("Describe the picture on your screen in as much detail as you can.");
      else speakText(q.questionText);
    },

    speakCorrectQuizAnswer() {
      const correctOpt = this.currentShuffledOptions.find((o) => o.isCorrect);
      if (correctOpt) speakText(correctOpt.label);
    },

    // ==================== IH GUIDED BLANK-FILL WRITING ENGINE ====================
    startBlankFill(partFilter = "2") {
      const sel = document.getElementById("bf-filter-part");
      if (sel) sel.value = String(partFilter);
      this.prepareBlankFillPool(String(partFilter));
      this.switchView("blankfill");
      this.nextBlankFill();
    },

    applyBlankFillFilter() {
      const pVal = document.getElementById("bf-filter-part").value;
      this.prepareBlankFillPool(pVal);
      this.nextBlankFill();
    },

    prepareBlankFillPool(partVal) {
      let list = this.allBlankFills;
      if (partVal !== "all") {
        list = list.filter((it) => String(it.part) === String(partVal));
      }
      this.bfPool = shuffle(list);
    },

    nextBlankFill() {
      stopTTS();
      if (!this.bfPool.length) {
        const pVal = document.getElementById("bf-filter-part")
          ? document.getElementById("bf-filter-part").value
          : "2";
        this.prepareBlankFillPool(pVal);
      }
      const bf = this.bfPool.shift();
      if (!bf) return;
      this.currentBF = bf;
      this.bfValues = bf.blanks.map(() => "");
      this.bfWordBank = shuffle([
        ...bf.blanks.map((b) => b.answer),
        ...(bf.distractors || [])
      ]);
      this.bfChecked = false;
      this.renderBlankFill();
    },

    isBlankMatch(userVal, blankObj) {
      const cleaned = (userVal || "").trim().toLowerCase().replace(/\s+/g, " ");
      if (!cleaned) return false;
      const accepted = blankObj.accepts ? blankObj.accepts : [blankObj.answer];
      return accepted.some((a) => a.toLowerCase() === cleaned);
    },

    renderBlankFill() {
      const bf = this.currentBF;
      if (!bf) return;

      document.getElementById("bf-part-badge").textContent =
        bf.part === 0 ? "🐰 만능문장 50선" : `Part ${bf.part}`;
      document.getElementById("bf-subtype-badge").textContent = bf.subTypeName;

      // Render visual context
      const ctxEl = document.getElementById("bf-context");
      if (bf.part === 0) {
        ctxEl.innerHTML = `
          <div class="q-direction">🐰 한국어 뜻을 보고 시계토끼 만능문장의 핵심 영어 키워드를 직접 입력해보세요!</div>
          <div class="q-prompt-box" style="font-size:17px;">🇰🇷 ${escapeHtml(bf.sourceData.ko)}</div>
        `;
      } else if (bf.part === 2) {
        ctxEl.innerHTML = `
          <div class="p2-photo-wrap">
            <img src="${escapeHtml(bf.sourceData.image)}" alt="${escapeHtml(bf.title)}" />
          </div>
          <div style="font-size:12.5px; color:var(--text-muted);">📷 ${escapeHtml(bf.title)} — 사진을 보고 장소·전치사(at/in/on)·동작을 직접 입력해보세요!</div>
        `;
      } else if (bf.part === 3) {
        ctxEl.innerHTML = `
          <div class="q-direction">주제: ${escapeHtml(bf.sourceData.topic)}</div>
          <div class="q-prompt-box" style="font-size:16.5px;">${escapeHtml(bf.sourceData.question)}</div>
        `;
      } else if (bf.part === 4) {
        const tbl = bf.sourceData.table;
        const ths = tbl.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join("");
        const trs = tbl.rows
          .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
          .join("");
        ctxEl.innerHTML = `
          <div class="p4-table-card">
            <div class="p4-table-title">${escapeHtml(tbl.title)}</div>
            <div class="p4-table-sub">${escapeHtml(tbl.subtitle)}</div>
            <div class="p4-table-scroll">
              <table class="p4-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>
            </div>
            ${tbl.footnote ? `<div class="p4-footnote">${escapeHtml(tbl.footnote)}</div>` : ""}
          </div>
          <div class="q-prompt-box" style="font-size:16px;">Q${bf.sourceData.qNum}: ${escapeHtml(bf.sourceData.question)}</div>
        `;
      } else {
        ctxEl.innerHTML = `
          <div class="q-prompt-box" style="font-size:16px;">Q11: ${escapeHtml(bf.sourceData.question)}</div>
        `;
      }

      const typingModeEl = document.getElementById("bf-typing-mode");
      const typingMode = typingModeEl ? typingModeEl.checked : true;

      // Render sentence with blanks
      let sentHtml = "";
      bf.templateParts.forEach((partTxt, i) => {
        sentHtml += escapeHtml(partTxt);
        if (i < bf.blanks.length) {
          const val = this.bfValues[i] || "";
          const b = bf.blanks[i];
          const isOk = this.bfChecked && this.isBlankMatch(val, b);
          const stateCls = this.bfChecked ? (isOk ? "ok" : "bad") : val ? "filled" : "";
          if (typingMode) {
            const w = Math.max(88, Math.min(180, (b.answer.length + 4) * 11));
            const enterHint = i < bf.blanks.length - 1 ? "next" : "done";
            sentHtml += `<input type="text" class="bf-input ${stateCls}" style="width:${w}px;" id="bf-inp-${i}" value="${escapeHtml(val)}" placeholder="${escapeHtml(b.hintKo)}" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" enterkeyhint="${enterHint}" oninput="app.onBlankInput(${i}, this.value)" onkeydown="app.onBlankKeyDown(event, ${i})" ${this.bfChecked ? "disabled" : ""} />`;
          } else {
            const label = val ? escapeHtml(val) : `${i + 1}. ${escapeHtml(b.hintKo)}`;
            sentHtml += `<button type="button" class="bf-slot ${stateCls}" onclick="app.clearBlankSlot(${i})">${label}</button>`;
          }
          if (this.bfChecked && !isOk) {
            sentHtml += `<span style="color:var(--success); font-size:14.5px; font-weight:800;">(${escapeHtml(b.answer)})</span>`;
          }
        }
      });
      document.getElementById("bf-sentence-area").innerHTML = sentHtml;

      // Render word bank (hidden in typing mode)
      const bankEl = document.getElementById("bf-word-bank");
      if (typingMode) {
        bankEl.style.display = "none";
      } else {
        bankEl.style.display = "flex";
        const usedCounts = {};
        this.bfValues.forEach((v) => {
          if (v) usedCounts[v] = (usedCounts[v] || 0) + 1;
        });
        const seenCounts = {};
        bankEl.innerHTML =
          `<div style="width:100%; font-size:12px; color:var(--text-muted); margin-bottom:2px;">👆 아래 단어 칩을 탭하면 빈칸에 순서대로 들어갑니다 (채워진 빈칸을 탭하면 취소)</div>` +
          this.bfWordBank
            .map((word) => {
              seenCounts[word] = (seenCounts[word] || 0) + 1;
              const isUsed = seenCounts[word] <= (usedCounts[word] || 0);
              return `<button type="button" class="bf-chip" ${isUsed || this.bfChecked ? "disabled" : ""} onclick="app.pickWordChip('${escapeHtml(word)}')">${escapeHtml(word)}</button>`;
            })
            .join("");
      }

      if (!this.bfChecked) {
        document.getElementById("bf-feedback-area").innerHTML = "";
      }
    },

    onBlankInput(idx, val) {
      this.bfValues[idx] = val;
    },

    onBlankKeyDown(event, idx) {
      if (event.key === "Enter") {
        event.preventDefault();
        const nextInp = document.getElementById(`bf-inp-${idx + 1}`);
        if (nextInp) nextInp.focus();
        else this.checkBlankFill();
      }
    },

    showBlankHint() {
      if (!this.currentBF || this.bfChecked) return;
      const idx = this.bfValues.findIndex((v, i) => !this.isBlankMatch(v, this.currentBF.blanks[i]));
      if (idx === -1) return;
      const ans = this.currentBF.blanks[idx].answer;
      const cur = (this.bfValues[idx] || "").trim();
      const nextLen = Math.min(ans.length, Math.max(1, cur.length + 1));
      this.bfValues[idx] = ans.slice(0, nextLen);
      this.renderBlankFill();
      const inp = document.getElementById(`bf-inp-${idx}`);
      if (inp) inp.focus();
    },

    pickWordChip(word) {
      if (this.bfChecked) return;
      const emptyIdx = this.bfValues.findIndex((v) => !v);
      if (emptyIdx === -1) return;
      this.bfValues[emptyIdx] = word;
      this.renderBlankFill();
    },

    clearBlankSlot(idx) {
      if (this.bfChecked) return;
      this.bfValues[idx] = "";
      this.renderBlankFill();
    },

    resetBlankFillSlots() {
      if (!this.currentBF) return;
      this.bfValues = this.currentBF.blanks.map(() => "");
      this.bfChecked = false;
      this.renderBlankFill();
    },

    checkBlankFill() {
      const bf = this.currentBF;
      if (!bf) return;
      this.bfChecked = true;
      let correctCount = 0;
      bf.blanks.forEach((b, i) => {
        if (this.isBlankMatch(this.bfValues[i], b)) {
          correctCount += 1;
        }
      });
      const allRight = correctCount === bf.blanks.length;
      if (allRight) playBeep(880, 0.12, 2);
      else playBeep(300, 0.22, 1);

      this.renderBlankFill();

      const goldMap = {};
      window.TOSS_TEMPLATES.goldenSentences.forEach((g) => (goldMap[g.id] = g));
      const goldenHtml = (bf.goldenIds || [])
        .map((gid) => {
          const g = goldMap[gid];
          if (!g) return "";
          return `
            <div class="golden-chip-card">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="badge badge-amber" style="font-size:10.5px;">${g.id} · ${escapeHtml(g.category)}</span>
                <button class="btn btn-sm btn-outline" style="padding:3px 8px; font-size:11px;" onclick="app.speakGolden('${g.id}')">🔊 발음</button>
              </div>
              <div class="golden-en" style="margin-top:4px;">${escapeHtml(g.en)}</div>
              <div class="golden-ko">${escapeHtml(g.ko)}</div>
            </div>`;
        })
        .join("");

      const notesHtml = bf.blanks
        .map((b, i) => {
          const ok = this.isBlankMatch(this.bfValues[i], b);
          const acceptStr = b.accepts && b.accepts.length > 1 ? ` (허용: ${b.accepts.join(" / ")})` : "";
          return `
            <div class="quiz-explain-item ${ok ? "right-item" : ""}">
              <strong style="color:${ok ? "var(--success)" : "#fca5a5"};">빈칸 ${i + 1}: ${escapeHtml(b.answer)}${escapeHtml(acceptStr)}</strong>
              <div>${escapeHtml(b.grammarNote)}</div>
            </div>`;
        })
        .join("");

      document.getElementById("bf-feedback-area").innerHTML = `
        <div class="quiz-feedback ${allRight ? "is-correct" : "is-wrong"}">
          <div class="quiz-feedback-title" style="color:${allRight ? "var(--success)" : "var(--accent)"};">
            ${allRight ? `✅ 완벽합니다! (${correctCount}/${bf.blanks.length} 정답)` : `📝 ${correctCount} / ${bf.blanks.length} 정답 — 틀린 빈칸의 핵심 포인트를 확인하세요!`}
          </div>
          <div style="margin:10px 0;">
            <button class="btn btn-sm btn-success" onclick="app.speakBlankFillAnswer()">🔊 완성된 IH 문장 원어민 발음 듣기</button>
          </div>
          <div class="quiz-rabbit-box">
            <div style="font-weight:800; color:var(--accent); margin-bottom:6px;">🐰 시계토끼 IH 포인트</div>
            <div style="font-size:13.5px; margin-bottom:10px;">${escapeHtml(bf.ihTip)}</div>
            ${goldenHtml}
          </div>
          <div class="quiz-explain-list">${notesHtml}</div>
        </div>
      `;
    },

    speakBlankFillAnswer() {
      const bf = this.currentBF;
      if (!bf) return;
      let full = "";
      bf.templateParts.forEach((p, i) => {
        full += p + (i < bf.blanks.length ? bf.blanks[i].answer : "");
      });
      speakText(full);
    },

    // ==================== FULL-SENTENCE FREE-WRITING & IH AUTO-GRADER ====================
    switchWritingSubMode(sub) {
      const bfEl = document.getElementById("submode-bf");
      const fwEl = document.getElementById("submode-fw");
      const rxEl = document.getElementById("submode-rx");
      if (bfEl) bfEl.style.display = sub === "bf" ? "block" : "none";
      if (fwEl) fwEl.style.display = sub === "fw" ? "block" : "none";
      if (rxEl) rxEl.style.display = sub === "rx" ? "block" : "none";
      ["bf", "fw", "rx"].forEach((k) => {
        const btn = document.getElementById(`mode-btn-${k}`);
        if (btn) btn.classList.toggle("active", sub === k);
      });
      if (sub === "rx") this.renderReflex();
    },

    startReflexDrill() {
      this.switchView("blankfill");
      this.switchWritingSubMode("rx");
    },

    renderReflex() {
      const item = this.rxPrompts[this.rxIndex % this.rxPrompts.length];
      const promptEl = document.getElementById("rx-prompt");
      if (!promptEl || !item) return;
      promptEl.innerHTML = `
        <div style="font-size:12px; color:var(--accent); margin-bottom:6px;">${escapeHtml(item.type)} · 첫 단어만 보고 1초 안에 받아치기!</div>
        ${escapeHtml(item.q)}
      `;
      const inp = document.getElementById("rx-input");
      if (inp) inp.value = "";
      const fb = document.getElementById("rx-feedback-area");
      if (fb) fb.innerHTML = "";
      const sc = document.getElementById("rx-score-badge");
      if (sc) sc.textContent = `🔥 연속 ${this.rxStreak}회`;

      const fList = document.getElementById("rx-fillers-list");
      if (fList && window.TOSS_TEMPLATES.fillers) {
        fList.innerHTML = window.TOSS_TEMPLATES.fillers
          .map(
            (f) => `
            <div class="golden-chip-card">
              <span class="badge badge-amber" style="font-size:10.5px;">${escapeHtml(f.tag)}</span>
              <div class="golden-en" style="margin-top:4px;">${escapeHtml(f.en)}</div>
              <div style="font-size:12px; color:#fbbf24; font-weight:700;">🔊 ${escapeHtml(f.pron)}</div>
              <div class="golden-ko">${escapeHtml(f.ko)}</div>
            </div>`
          )
          .join("");
      }
    },

    speakReflexPrompt() {
      const item = this.rxPrompts[this.rxIndex % this.rxPrompts.length];
      if (item) speakText(item.q);
    },

    checkReflex() {
      const item = this.rxPrompts[this.rxIndex % this.rxPrompts.length];
      const inp = document.getElementById("rx-input");
      const val = inp ? inp.value.trim() : "";
      const ok = item.regex.test(val);
      if (ok) {
        this.rxStreak += 1;
        playBeep(880, 0.12, 2);
      } else {
        this.rxStreak = 0;
        playBeep(280, 0.22, 1);
      }
      const sc = document.getElementById("rx-score-badge");
      if (sc) sc.textContent = `🔥 연속 ${this.rxStreak}회`;

      document.getElementById("rx-feedback-area").innerHTML = `
        <div class="quiz-feedback ${ok ? "is-correct" : "is-wrong"}">
          <div class="quiz-feedback-title" style="color:${ok ? "var(--success)" : "#f87171"};">
            ${ok ? "✅ 1초 시제 반사 성공! 아주 정확해요!" : "⚠️ 시제/패턴을 다시 확인해보세요!"}
          </div>
          <div style="font-size:13.5px; margin-bottom:8px;">💡 ${escapeHtml(item.tip)}</div>
          <div class="model-answer-box">
            <div style="font-weight:800;">${escapeHtml(item.model)}</div>
            <div style="font-size:12px; color:#fde68a; margin-top:4px;">🔊 ${escapeHtml(item.pron)}</div>
          </div>
          <div style="margin-top:10px; display:flex; gap:8px;">
            <button class="btn btn-sm btn-success" onclick="app.speakReflexModel()">🔊 모범 답변 듣기</button>
            <button class="btn btn-sm btn-primary" onclick="app.nextReflex()">다음 반사 질문 ➔</button>
          </div>
        </div>
      `;
    },

    speakReflexModel() {
      const item = this.rxPrompts[this.rxIndex % this.rxPrompts.length];
      if (item) speakText(item.model);
    },

    nextReflex() {
      this.rxIndex = (this.rxIndex + 1) % this.rxPrompts.length;
      this.renderReflex();
    },

    startFreeWrite(partFilter = "2") {
      const sel = document.getElementById("fw-filter-part");
      if (sel) sel.value = String(partFilter);
      this.prepareFreeWritePool(String(partFilter));
      this.switchView("blankfill");
      this.switchWritingSubMode("fw");
      this.nextFreeWrite();
    },

    applyFreeWriteFilter() {
      const pVal = document.getElementById("fw-filter-part").value;
      this.prepareFreeWritePool(pVal);
      this.nextFreeWrite();
    },

    prepareFreeWritePool(partVal) {
      let list = this.allItems.filter((it) => it.part >= 2);
      if (partVal !== "all") {
        list = list.filter((it) => String(it.part) === String(partVal));
      }
      this.fwPool = shuffle(list);
    },

    nextFreeWrite() {
      stopTTS();
      if (!this.fwPool.length) {
        const pVal = document.getElementById("fw-filter-part")
          ? document.getElementById("fw-filter-part").value
          : "2";
        this.prepareFreeWritePool(pVal);
      }
      const item = this.fwPool.shift();
      if (!item) return;
      this.currentFW = item;
      this.renderFreeWrite();
    },

    renderFreeWrite() {
      const item = this.currentFW;
      if (!item) return;

      const targetWords = item.speakTime >= 60 ? 70 : item.speakTime >= 30 ? 35 : 18;
      document.getElementById("fw-part-badge").textContent = `Part ${item.part} (${item.qNumLabel})`;
      document.getElementById("fw-subtype-badge").textContent = item.subTypeName;
      document.getElementById("fw-target-badge").textContent = `목표: ${item.speakTime}초 (약 ${targetWords}단어+)`;

      // Context display
      const ctxEl = document.getElementById("fw-context");
      if (item.part === 2) {
        ctxEl.innerHTML = `
          <div class="p2-photo-wrap">
            <img src="${escapeHtml(item.data.image)}" alt="${escapeHtml(item.data.title)}" />
          </div>
          <div style="font-size:12.5px; color:var(--text-muted);">📷 ${escapeHtml(item.data.title)} — 빈칸 없이 장소 → 핵심 → 인물/공통점 → 배경 순으로 직접 써보세요!</div>
        `;
      } else if (item.part === 3) {
        ctxEl.innerHTML = `
          <div class="q-direction">${escapeHtml(item.data.intro)}</div>
          <div class="q-prompt-box" style="font-size:16.5px;">Q${item.data.qNum}: ${escapeHtml(item.data.question)}</div>
        `;
      } else if (item.part === 4) {
        const tbl = item.data.table;
        const ths = tbl.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join("");
        const trs = tbl.rows
          .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
          .join("");
        ctxEl.innerHTML = `
          <div class="p4-table-card">
            <div class="p4-table-title">${escapeHtml(tbl.title)}</div>
            <div class="p4-table-sub">${escapeHtml(tbl.subtitle)}</div>
            <div class="p4-table-scroll">
              <table class="p4-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>
            </div>
            ${tbl.footnote ? `<div class="p4-footnote">${escapeHtml(tbl.footnote)}</div>` : ""}
          </div>
          <div class="q-prompt-box" style="font-size:16px;">Q${item.data.qNum} (${escapeHtml(item.data.qType)}): ${escapeHtml(item.data.question)}</div>
        `;
      } else {
        ctxEl.innerHTML = `
          <div class="q-prompt-box" style="font-size:16.5px;">Q11 (${escapeHtml(item.data.subTypeName)}): ${escapeHtml(item.data.question)}</div>
        `;
      }

      // Skeleton peek
      const partMeta = window.TOSS_TEMPLATES.parts[item.part];
      document.getElementById("fw-skeleton-peek").innerHTML = partMeta.skeleton
        .map((s) => `<div class="skeleton-item"><span class="skeleton-step">${escapeHtml(s.step)}:</span> ${escapeHtml(s.expr)}</div>`)
        .join("");

      const ta = document.getElementById("fw-textarea");
      if (ta) ta.value = "";
      this.updateFreeWriteStats();
      document.getElementById("fw-feedback-area").innerHTML = "";
    },

    updateFreeWriteStats() {
      const ta = document.getElementById("fw-textarea");
      const text = ta ? ta.value.trim() : "";
      const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
      const estSec = Math.round(words / 2.0);
      const el = document.getElementById("fw-word-count");
      if (el) el.textContent = `단어 수: ${words} words (예상 발화 약 ${estSec}초)`;
    },

    clearFreeWrite() {
      const ta = document.getElementById("fw-textarea");
      if (ta) ta.value = "";
      this.updateFreeWriteStats();
      document.getElementById("fw-feedback-area").innerHTML = "";
    },

    speakUserFreeWrite() {
      const ta = document.getElementById("fw-textarea");
      if (ta && ta.value.trim()) speakText(ta.value.trim());
    },

    speakFreeWriteModel() {
      if (this.currentFW && this.currentFW.data.modelAnswer) {
        speakText(this.currentFW.data.modelAnswer);
      }
    },

    gradeFreeWrite() {
      const item = this.currentFW;
      const ta = document.getElementById("fw-textarea");
      const raw = ta ? ta.value.trim() : "";
      if (!raw || raw.split(/\s+/).length < 3) {
        alert("영어 문장을 먼저 최소 한 문장 이상 적어주세요!");
        return;
      }

      const lower = raw.toLowerCase();
      const words = raw.split(/\s+/).filter(Boolean).length;
      const estSec = Math.round(words / 2.0);
      const targetWords = item.speakTime >= 60 ? 70 : item.speakTime >= 30 ? 35 : 18;
      const checks = [];

      // 1. Word count / time check
      checks.push({
        status: words >= targetWords ? "pass" : words >= Math.floor(targetWords * 0.65) ? "warn" : "fail",
        title: `분량 (${words}단어 / 예상 ${estSec}초)`,
        msg:
          words >= targetWords
            ? `목표 ${item.speakTime}초 분량(${targetWords}단어+)을 아주 여유롭게 채웠습니다!`
            : `목표 ${item.speakTime}초를 채우려면 최소 ${targetWords}단어 정도까지 문장을 1~2개 더 덧붙여보세요.`
      });

      // 2. Part-specific 시계토끼 rubric checks
      if (item.part === 2) {
        const hasPlace = /\b(taken\s+(at|in|on|indoors|outdoors)|indoors|outdoors|at a|in a|in an|at an)\b/i.test(lower);
        checks.push({
          status: hasPlace ? "pass" : "fail",
          title: "촬영 장소 도입 (taken at/in/indoors/outdoors)",
          msg: hasPlace ? "좋아요! 장소 도입 표현이 들어갔습니다." : "첫 문장에 'This is a picture taken at/in ~' 또는 'taken indoors/outdoors'를 꼭 넣어주세요."
        });

        const hasProg = /\b(is|are|'s|'re)\s+[a-z]+ing\b/i.test(lower);
        checks.push({
          status: hasProg ? "pass" : "fail",
          title: "현재진행형 동작 묘사 (be + ~ing)",
          msg: hasProg ? "좋아요! 사진 속 동작을 현재진행형으로 잘 표현했습니다." : "사람 행동은 반드시 'is/are + 동사-ing'로 표현해야 감점을 피합니다."
        });

        const hasPosOrGroup = /\b(first thing|foreground|middle|background|left|right|one of them|the other|both of them|they are|another|next to)\b/i.test(lower);
        checks.push({
          status: hasPosOrGroup ? "pass" : "warn",
          title: "위치 표현 & 인물 구분·공통점",
          msg: hasPosOrGroup
            ? "훌륭해요! 위치(foreground/background/left/right)나 인물 구분(one of them / both of them)을 잘 썼습니다."
            : "In the foreground/background, On the left/right, Both of them 같은 시계토끼 위치·공통점 표현을 추가해보세요!"
        });

        const badHaving = /\b(is|are)\s+having\s+(blond|black|brown|short|long|beard|glasses|hair)\b/i.test(lower);
        const badFurniture = /\bfurnitures\b/i.test(lower);
        if (badHaving || badFurniture) {
          checks.push({
            status: "fail",
            title: "⚠️ 시계토끼 주의 문법 감지!",
            msg: (badHaving ? "외모·소유 특징은 진행형(is having)이 아니라 현재형(has blond hair / has a beard)으로 써야 합니다! " : "") +
                 (badFurniture ? "'furniture'는 셀 수 없는 명사이므로 복수형 's'를 붙이지 마세요!" : "")
          });
        }
      } else if (item.part === 3) {
        // Check question keyword reuse
        const stop = new Set(["what", "when", "where", "how", "why", "who", "which", "your", "you", "the", "and", "for", "with", "that", "this", "are", "have", "does", "would", "could", "there", "about", "usually", "often", "most", "kind", "like"]);
        const qWords = (item.data.question || "").toLowerCase().replace(/[^a-z\s]/g, "").split(/\s+/).filter((w) => w.length >= 4 && !stop.has(w));
        const reused = qWords.some((w) => lower.includes(w.slice(0, Math.max(4, w.length - 1))));
        checks.push({
          status: reused ? "pass" : "warn",
          title: "질문 핵심 표현 재활용",
          msg: reused ? "질문의 핵심 단어를 답변에 자연스럽게 재활용했습니다!" : "화면에 보이는 질문의 핵심 표현을 그대로 가져와 첫 문장을 열면 훨씬 빠르고 정확합니다."
        });

        const hasGolden = /\b(relieve|stress|relax|health|information|share|group|save|cheaper|faster|convenient|comfortable|routine|horizons|the other day|was able to|awesome|pretty bad|because)\b/i.test(lower);
        checks.push({
          status: hasGolden ? "pass" : "warn",
          title: "시계토끼 만능문장 / 이유 연결",
          msg: hasGolden
            ? "시계토끼 만능문장 키워드 또는 이유/경험 표현이 잘 연결되었습니다!"
            : "relieves my stress, save time/money, good for health, The other day / I was able to 같은 만능 표현을 연결해보세요!"
        });

        if (/last time|did you/i.test(item.data.question || "")) {
          const hasPast = /\b(was|were|went|visited|bought|watched|read|played|ate|had|did|liked|able to|[a-z]+ed)\b/i.test(lower);
          checks.push({
            status: hasPast ? "pass" : "fail",
            title: "과거 시제 일치 체크",
            msg: hasPast ? "과거 질문에 맞춰 과거 시제를 잘 사용했습니다!" : "질문이 과거 경험(When was the last time~)이므로 과거 시제(went, was, visited 등)로 답해야 합니다."
          });
        }
      } else if (item.part === 4) {
        const hasPrep = /\b(on|at|in|from\s+.+\s+to)\b/i.test(lower);
        checks.push({
          status: hasPrep ? "pass" : "fail",
          title: "필수 전치사 (on / at / in / from A to B)",
          msg: hasPrep ? "날짜(on)·시각(at)·장소(in) 전치사가 포함되었습니다!" : "날짜 on, 시각 at, 실내·도시 in, 시간범위 from A to B를 꼭 챙겨주세요."
        });

        const hasP4Verb = /\b(held|start|starts|finish|finishes|lead|leads|led|give|gives|canceled|cancelled|interview with|moved|full|available|costs|free|deadline)\b/i.test(lower);
        checks.push({
          status: hasP4Verb ? "pass" : "warn",
          title: "Part 4 핵심 동사·표현 (held / lead / give / canceled)",
          msg: hasP4Verb ? "Part 4 표 전용 표현을 정확히 활용했습니다!" : "it will be held, start at / finish at, lead a workshop, interview with ~ from ~, has been canceled를 활용해보세요."
        });

        if (item.data.qNum === 9) {
          const hasCorrect = /\b(actually|change|wrong|canceled|cancelled|moved|full|instead|no,|not|afraid|reschedule|online|only|won't)\b/i.test(lower);
          checks.push({
            status: hasCorrect ? "pass" : "fail",
            title: "Q9 킬러 문항: 오답/변경 정정 여부",
            msg: hasCorrect ? "표의 별표(*) 변경·취소·오답 함정을 정확히 짚어냈습니다!" : "Q9는 오답 정정 문제입니다! 'Actually, there has been a change / you have the wrong information.'으로 시작해보세요."
          });
        }
        if (item.data.qNum === 10) {
          const hasMulti = /\b(first|second|two|three|both|also|and)\b/i.test(lower);
          checks.push({
            status: hasMulti ? "pass" : "warn",
            title: "Q10 복수 항목 나열 구조 (First / Second)",
            msg: hasMulti ? "2개 이상 항목을 구조적으로 잘 나열했습니다!" : "There are two ~. First, ~. Second, ~. 구조로 빠짐없이 나열해보세요."
          });
        }
      } else if (item.part === 5) {
        const hasStance = /\b(agree|disagree|prefer|think|believe|opinion|should|better|most important)\b/i.test(lower);
        const fenceSit = /\b(both sides|hard to choose|cannot choose|depends on)\b/i.test(lower);
        checks.push({
          status: hasStance && !fenceSit ? "pass" : "fail",
          title: "1. 명확한 의견 제시 (양다리 금지)",
          msg: fenceSit
            ? "⚠️ 양다리 회피 표현이 감지되었습니다! 무조건 한쪽 입장을 확실히 선택하세요."
            : hasStance
            ? "서론에서 입장을 명확하게 밝혔습니다!"
            : "첫 문장에서 'I agree/disagree that ~' 또는 'I prefer A over B'로 입장을 먼저 못 박으세요."
        });

        const hasReasons = /\b(first|second|also|in addition|moreover|another reason)\b/i.test(lower);
        checks.push({
          status: hasReasons ? "pass" : "warn",
          title: "2. 논리 연결어 (First / Second)",
          msg: hasReasons ? "이유 전환 연결어를 깔끔하게 사용했습니다!" : "First of all / Second 로 2가지 이유를 구분하면 채점자가 훨씬 잘 알아듣습니다."
        });

        const hasPersonalOrNews = /\b(for example|when i was|was able to|according to|news report|experts|study|survey|my experience)\b/i.test(lower);
        checks.push({
          status: hasPersonalOrNews ? "pass" : "warn",
          title: "3. 시계토끼 2대 예시 (과거 개인경험 / 보도자료)",
          msg: hasPersonalOrNews
            ? "훌륭해요! 개인 경험(과거시제) 또는 보도자료(According to a recent news report~) 예시가 포함되었습니다!"
            : "첫 번째 이유 뒤엔 과거시제 개인 경험(When I was~, I was able to~), 두 번째 이유 뒤엔 'According to a recent news report, experts say~'를 붙여보세요!"
        });

        const hasConcl = /\b(for these reasons|therefore|so i think|in conclusion|that is why|that's why)\b/i.test(lower);
        checks.push({
          status: hasConcl ? "pass" : "warn",
          title: "4. 결론 마무리 (처음 의견 반복)",
          msg: hasConcl ? "깔끔하게 결론으로 마무리했습니다!" : "마지막에 'For these reasons, I strongly believe that ~'로 처음 의견을 한 번 더 강조해보세요."
        });
      }

      const passCount = checks.filter((c) => c.status === "pass").length;
      const failCount = checks.filter((c) => c.status === "fail").length;
      const gradeBadge =
        failCount === 0 && passCount >= checks.length - 1
          ? { cls: "is-correct", title: "🏆 IH~AL 통과 유력! 아주 잘 쓰셨습니다!" }
          : failCount <= 1
          ? { cls: "is-correct", title: "🎯 IH 안정권 근접! 아래 보완점 1~2개만 챙기면 완벽해요!" }
          : { cls: "is-wrong", title: "💪 좋은 시작! 아래 빨간/노란 항목을 보강해서 한 번 더 써보세요!" };

      if (failCount === 0) playBeep(880, 0.12, 2);
      else playBeep(520, 0.16, 1);

      this.recordPractice(item);

      const checkHtml = checks
        .map(
          (c) => `
          <div class="fw-check-item ${c.status}">
            <div style="font-weight:800; margin-bottom:3px; color:${c.status === "pass" ? "var(--success)" : c.status === "warn" ? "var(--accent)" : "#f87171"};">
              ${c.status === "pass" ? "✅" : c.status === "warn" ? "💡" : "⚠️"} ${escapeHtml(c.title)}
            </div>
            <div style="color:#cbd5e1;">${escapeHtml(c.msg)}</div>
          </div>`
        )
        .join("");

      document.getElementById("fw-feedback-area").innerHTML = `
        <div class="quiz-feedback ${gradeBadge.cls}">
          <div class="quiz-feedback-title">${gradeBadge.title}</div>
          <div class="fw-check-grid">${checkHtml}</div>

          <div class="quiz-rabbit-box" style="margin-top:16px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
              <div style="font-weight:800; color:var(--accent);">🐰 시계토끼 모범 답안과 비교해보기</div>
              <div style="display:flex; gap:6px; flex-wrap:wrap;">
                <button class="btn btn-sm btn-outline" onclick="app.speakUserFreeWrite()">🔊 내 문장 듣기</button>
                <button class="btn btn-sm btn-success" onclick="app.speakFreeWriteModel()">🔊 모범답안 듣기</button>
              </div>
            </div>
            <div class="model-answer-box">${escapeHtml(item.data.modelAnswer || "")}</div>
          </div>
        </div>
      `;
    },

    // ==================== HISTORY ====================
    renderHistory() {
      const el = document.getElementById("history-list");
      if (!this.progress.history.length) {
        el.innerHTML = `<div style="text-align:center; padding:32px; color:var(--text-muted);">아직 학습 기록이 없습니다. 실전 모의고사나 랜덤 드릴을 시작해보세요!</div>`;
        return;
      }
      el.innerHTML = this.progress.history
        .map(
          (h) => `
          <div class="history-item">
            <div>
              <div style="font-weight:700; font-size:14px;">${escapeHtml(h.title)}</div>
              <div style="font-size:12px; color:var(--text-muted);">${escapeHtml(h.mode)} · ${escapeHtml(h.partLabel)} · ${escapeHtml(h.subTypeName)}</div>
            </div>
            <div style="font-size:12px; color:var(--text-muted); white-space:nowrap;">${escapeHtml(h.date)}</div>
          </div>`
        )
        .join("");
    },

    resetProgress() {
      if (!confirm("모든 학습 기록과 유형 커버리지 통계를 초기화할까요?")) return;
      this.progress = {
        practicedSubTypes: {},
        totalPracticed: 0,
        completedMocks: 0,
        starredGolden: [],
        history: []
      };
      saveProgress(this.progress);
      this.renderHome();
      this.renderVault();
      this.renderHistory();
    }
  };

  window.app = app;
  if (typeof navigator !== "undefined" && "serviceWorker" in navigator && typeof location !== "undefined" && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", () => app.init());
  } else {
    app.init();
  }
})();
