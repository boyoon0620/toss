// 시계토끼 IH 목표 맞춤: ✍️ 직접 타이핑 빈칸 채우기 (전치사 at/in/on · 장소 · 만능문장 핵심 키워드)
// Part 2(12장 사진) · Part 3(30세트) · Part 4(30표 전치사/오답정정) · Part 5(30문항) · 만능문장 50선 전체 커버!
window.TOSS_BLANKFILL = (function () {
  function makeBlankItem(part, id, subType, subTypeName, title, sourceData, templateParts, blanks, distractors, ihTip, goldenIds) {
    return {
      id, part, subType, subTypeName, title, sourceData,
      templateParts, blanks, distractors: distractors || [], ihTip, goldenIds: goldenIds || []
    };
  }

  function buildAll() {
    const Q = window.TOSS_QUESTIONS;
    const T = window.TOSS_TEMPLATES;
    const items = [];

    // -----------------------------------------------------------------------
    // PART 2: 12장 모든 사진 — 장소 + 전치사(at/in/on) + 핵심동작 직접 입력!
    // -----------------------------------------------------------------------
    const p2Patterns = [
      { id: "P2-01",
        parts: ["This is a picture ", " ", " a modern ", ". ", " the middle, a woman is ", " at a desk and typing ", " a laptop."],
        blanks: [
          { answer: "taken", hintKo: "찍힌(t...)", grammarNote: "사진 묘사 필수 수동태: picture taken (in/at)" },
          { answer: "in", accepts: ["in", "at"], hintKo: "전치사(in/at)", grammarNote: "실내 공간 전치사: in an office / at an office" },
          { answer: "office", hintKo: "장소(사무실)", grammarNote: "사무실 배경 키워드: office" },
          { answer: "In", hintKo: "전치사(가운데에)", grammarNote: "위치 고정 표현: In the middle (of the picture)" },
          { answer: "sitting", hintKo: "앉아있는(~ing)", grammarNote: "현재진행형: is sitting at a desk" },
          { answer: "on", hintKo: "전치사(노트북으로)", grammarNote: "기기 전치사: typing on a laptop / computer" }
        ] },
      { id: "P2-02",
        parts: ["This is a picture taken ", " a cozy ", ". There ", " two people sitting ", " a wooden table. ", " the background, I can see a coffee counter."],
        blanks: [
          { answer: "at", accepts: ["at", "in"], hintKo: "전치사(at/in)", grammarNote: "장소 전치사: taken at/in a cafe" },
          { answer: "cafe", accepts: ["cafe", "coffee shop"], hintKo: "장소(카페)", grammarNote: "카페 장소 키워드: cafe / coffee shop" },
          { answer: "are", hintKo: "be동사(복수)", grammarNote: "복수 수일치: There are two people" },
          { answer: "at", hintKo: "전치사(테이블에)", grammarNote: "테이블에 앉다: sitting at a table" },
          { answer: "In", hintKo: "전치사(배경에)", grammarNote: "배경 고정 표현: In the background" }
        ] },
      { id: "P2-03",
        parts: ["This is a picture taken ", " ", " a sunny ", ". ", " the foreground, a man is ", " on a path. ", " the left, a woman is reading a book."],
        blanks: [
          { answer: "outdoors", hintKo: "실외에서(o...)", grammarNote: "야외 사진 만능 표현: taken outdoors" },
          { answer: "at", accepts: ["at", "in"], hintKo: "전치사(at/in)", grammarNote: "공원 전치사: at a park / in a park" },
          { answer: "park", hintKo: "장소(공원)", grammarNote: "공원 장소 키워드: park" },
          { answer: "In", hintKo: "전치사(전경에)", grammarNote: "앞쪽 위치 표현: In the foreground" },
          { answer: "jogging", accepts: ["jogging", "running"], hintKo: "조깅/달리는(~ing)", grammarNote: "현재진행형: is jogging / running" },
          { answer: "On", hintKo: "전치사(왼쪽에)", grammarNote: "좌우 고정 전치사: On the left / On the right" }
        ] },
      { id: "P2-04",
        parts: ["This is a picture taken ", " ", " a street ", ". A vendor wearing an apron is ", " behind a stall and ", " a paper bag to a customer."],
        blanks: [
          { answer: "outdoors", hintKo: "실외에서(o...)", grammarNote: "야외 만능 표현: taken outdoors" },
          { answer: "at", accepts: ["at", "in"], hintKo: "전치사(at/in)", grammarNote: "시장 전치사: at a street market" },
          { answer: "market", hintKo: "장소(시장)", grammarNote: "거리 시장 키워드: street market" },
          { answer: "standing", hintKo: "서 있는(~ing)", grammarNote: "현재진행형: is standing behind a stall" },
          { answer: "handing", accepts: ["handing", "giving"], hintKo: "건네주는(~ing)", grammarNote: "물건 건네기: handing / giving A to B" }
        ] },
      { id: "P2-05",
        parts: ["This is a picture taken ", " ", " a clothing ", ". ", " the left side, a woman is browsing clothes ", " a rack. On the right, a clerk is ", " a sweater."],
        blanks: [
          { answer: "indoors", hintKo: "실내에서(i...)", grammarNote: "실내 사진 만능 표현: taken indoors" },
          { answer: "at", accepts: ["at", "in"], hintKo: "전치사(at/in)", grammarNote: "매장 전치사: at a store / in a store" },
          { answer: "store", accepts: ["store", "shop"], hintKo: "장소(매장)", grammarNote: "의류 매장 키워드: clothing store / shop" },
          { answer: "On", hintKo: "전치사(왼쪽에)", grammarNote: "좌우 전치사: On the left side" },
          { answer: "on", hintKo: "전치사(행거에)", grammarNote: "걸려 있는 옷: clothes on a rack" },
          { answer: "holding", hintKo: "들고 있는(~ing)", grammarNote: "현재진행형: is holding a sweater" }
        ] },
      { id: "P2-06",
        parts: ["This is a picture taken ", " a ", " room. Four people are ", " around a long table, while a man is ", " at a chart ", " a whiteboard."],
        blanks: [
          { answer: "in", accepts: ["in", "at"], hintKo: "전치사(in)", grammarNote: "방 안 전치사: in a conference room" },
          { answer: "conference", accepts: ["conference", "meeting"], hintKo: "장소(회의실)", grammarNote: "회의실 키워드: conference room / meeting room" },
          { answer: "sitting", hintKo: "앉아있는(~ing)", grammarNote: "현재진행형: are sitting around a table" },
          { answer: "pointing", hintKo: "가리키는(~ing)", grammarNote: "발표 핵심 동사: pointing at a chart" },
          { answer: "on", hintKo: "전치사(보드 위의)", grammarNote: "표면 접촉 전치사: on a whiteboard" }
        ] },
      { id: "P2-07",
        parts: ["This is a picture taken ", " ", " a ", ". ", " the middle, a waiter is ", " plates of food to a family sitting ", " a table."],
        blanks: [
          { answer: "indoors", hintKo: "실내에서(i...)", grammarNote: "실내 만능 표현: taken indoors" },
          { answer: "at", accepts: ["at", "in"], hintKo: "전치사(at/in)", grammarNote: "식당 전치사: at/in a restaurant" },
          { answer: "restaurant", hintKo: "장소(레스토랑)", grammarNote: "식당 키워드: restaurant" },
          { answer: "In", hintKo: "전치사(가운데에)", grammarNote: "위치 표현: In the middle" },
          { answer: "serving", hintKo: "서빙하는(~ing)", grammarNote: "웨이터 핵심 동사: is serving food" },
          { answer: "at", hintKo: "전치사(테이블에)", grammarNote: "테이블에 앉다: sitting at a table" }
        ] },
      { id: "P2-08",
        parts: ["This is a picture taken indoors ", " an ", " terminal. Several travelers are ", " rolling suitcases. ", " the left, two people are looking ", " a screen."],
        blanks: [
          { answer: "at", accepts: ["at", "in"], hintKo: "전치사(at/in)", grammarNote: "공항 전치사: at an airport" },
          { answer: "airport", hintKo: "장소(공항)", grammarNote: "공항 키워드: airport terminal" },
          { answer: "pulling", accepts: ["pulling", "carrying"], hintKo: "끌고있는(~ing)", grammarNote: "캐리어 동작: pulling suitcases" },
          { answer: "On", hintKo: "전치사(왼쪽에)", grammarNote: "좌우 전치사: On the left" },
          { answer: "at", hintKo: "전치사(~을 보다)", grammarNote: "시선 전치사: looking at a screen" }
        ] },
      { id: "P2-09",
        parts: ["This is a picture taken indoors ", " a ", ". Two people are ", " at a wooden table and ", " notes. ", " the background, there ", " tall bookshelves."],
        blanks: [
          { answer: "at", accepts: ["at", "in"], hintKo: "전치사(at/in)", grammarNote: "도서관 전치사: at/in a library" },
          { answer: "library", hintKo: "장소(도서관)", grammarNote: "도서관 키워드: library" },
          { answer: "sitting", hintKo: "앉아있는(~ing)", grammarNote: "현재진행형: are sitting at a table" },
          { answer: "taking", accepts: ["taking", "writing"], hintKo: "필기하는(~ing)", grammarNote: "필기 표현: taking notes" },
          { answer: "In", hintKo: "전치사(배경에)", grammarNote: "배경 전치사: In the background" },
          { answer: "are", hintKo: "be동사(복수)", grammarNote: "복수 수일치: there are tall bookshelves" }
        ] },
      { id: "P2-10",
        parts: ["This is a picture taken indoors ", " a ", ". ", " the foreground, a woman is ", " a shopping cart and reaching for a product ", " a shelf."],
        blanks: [
          { answer: "at", accepts: ["at", "in"], hintKo: "전치사(at/in)", grammarNote: "마트 전치사: at/in a supermarket" },
          { answer: "supermarket", accepts: ["supermarket", "grocery store", "store"], hintKo: "장소(마트)", grammarNote: "마트 키워드: supermarket / grocery store" },
          { answer: "In", hintKo: "전치사(전경에)", grammarNote: "전경 전치사: In the foreground" },
          { answer: "pushing", hintKo: "밀고있는(~ing)", grammarNote: "카트 동작: pushing a shopping cart" },
          { answer: "on", hintKo: "전치사(선반 위의)", grammarNote: "선반 위: on a shelf" }
        ] },
      { id: "P2-11",
        parts: ["This is a picture taken ", " ", " a bus ", ". Three commuters are ", " under a shelter, and one person is ", " a smartphone."],
        blanks: [
          { answer: "outdoors", hintKo: "실외에서(o...)", grammarNote: "야외 도입: taken outdoors" },
          { answer: "at", hintKo: "전치사(정류장에)", grammarNote: "특정 지점 전치사: at a bus stop" },
          { answer: "stop", hintKo: "장소(정류장)", grammarNote: "버스 정류장: bus stop" },
          { answer: "waiting", accepts: ["waiting", "standing"], hintKo: "기다리는(~ing)", grammarNote: "현재진행형: are waiting under a shelter" },
          { answer: "checking", accepts: ["checking", "looking at", "using"], hintKo: "확인하는(~ing)", grammarNote: "폰 보기: checking / using a smartphone" }
        ] },
      { id: "P2-12",
        parts: ["This is a picture taken ", " ", " a ", " site. Two workers ", " hard hats are looking ", " blueprints together."],
        blanks: [
          { answer: "outdoors", hintKo: "실외에서(o...)", grammarNote: "야외 도입: taken outdoors" },
          { answer: "at", accepts: ["at", "on"], hintKo: "전치사(현장에)", grammarNote: "현장 전치사: at a construction site" },
          { answer: "construction", hintKo: "장소(건설)", grammarNote: "건설현장: construction site" },
          { answer: "wearing", hintKo: "쓰고있는(~ing)", grammarNote: "착용 묘사: wearing hard hats" },
          { answer: "at", hintKo: "전치사(~을 보다)", grammarNote: "시선 전치사: looking at blueprints" }
        ] }
    ];

    p2Patterns.forEach((pat) => {
      const p2 = Q.part2.find((x) => x.id === pat.id);
      if (!p2) return;
      items.push(
        makeBlankItem(
          2, `BF-${p2.id}`, p2.subType, p2.subTypeName, p2.title, p2,
          pat.parts, pat.blanks, ["is", "taking", "sat"],
          "Part 2 IH 핵심! 장소(office/cafe/park) + 전치사(at/in/on) + 현재진행형(~ing)만 정확히 써내면 30초 묘사 완성!",
          []
        )
      );
    });

    // -----------------------------------------------------------------------
    // 🐰 시계토끼 만능문장 50선 전체 — 핵심 키워드 직접 입력 훈련! (part: 0 = 만능50선 전용)
    // -----------------------------------------------------------------------
    const goldenKeywordTargets = [
      { re: /\b(relieves|stress|recharge|comfortable|routine|burn out)\b/i, hint: "핵심 키워드" },
      { re: /\b(cheaper|save|money|reasonable|compare|expenses|discounts)\b/i, hint: "비용/경제 키워드" },
      { re: /\b(faster|time|efficient|commuting|productively|organized)\b/i, hint: "시간/효율 키워드" },
      { re: /\b(useful|information|reliable|trustworthy|reviews|updated)\b/i, hint: "정보 키워드" },
      { re: /\b(personal|closer|relationship|misunderstanding|ideas|network|memories)\b/i, hint: "소통/관계 키워드" },
      { re: /\b(convenient|accessible|smartphone|variety|beginners|flexible)\b/i, hint: "편리/접근 키워드" },
      { re: /\b(physical|mental|health|shape|energy|fresh|ingredients|outdoors)\b/i, hint: "건강 키워드" },
      { re: /\b(broadens|horizons|hands-on|experience|cultures|talents|mistakes)\b/i, hint: "경험/시야 키워드" },
      { re: /\b(favorite|focus|distractions|atmosphere|lively|suits)\b/i, hint: "선호/집중 키워드" },
      { re: /\b(morale|productivity|essential|skills|feedback|environment|adapting)\b/i, hint: "직장/업무 키워드" }
    ];

    T.goldenSentences.forEach((g) => {
      const text = g.en;
      const found = [];
      const usedIdx = new Set();
      for (const kw of goldenKeywordTargets) {
        const reG = new RegExp(kw.re.source, "gi");
        let m;
        while ((m = reG.exec(text)) !== null) {
          if (found.length < 2 && !usedIdx.has(m.index)) {
            usedIdx.add(m.index);
            found.push({ answer: m[1], hintKo: `${kw.hint}(${m[1][0]}...)`, grammarNote: `${g.id} 핵심 키워드: "${m[1]}" (${g.ko})`, index: m.index });
          }
        }
      }
      if (found.length >= 1) {
        found.sort((a, b) => a.index - b.index);
        const parts = [];
        let cursor = 0;
        const blanks = [];
        found.forEach((f) => {
          parts.push(text.slice(cursor, f.index));
          cursor = f.index + f.answer.length;
          blanks.push({ answer: f.answer, hintKo: f.hintKo, grammarNote: f.grammarNote });
        });
        parts.push(text.slice(cursor));
        items.push(
          makeBlankItem(
            0, `BF-${g.id}`, "golden_50", `${g.id} · ${g.category}`, `만능문장 ${g.id} 키워드 쓰기`,
            g, parts, blanks, [],
            `💡 활용 팁: ${g.tip}`,
            [g.id]
          )
        );
      }
    });

    // -----------------------------------------------------------------------
    // PART 3: 30세트 전체 Q7 — 시계토끼 만능문장 키워드 직접 입력!
    // -----------------------------------------------------------------------
    const p3KwList = [
      { word: "relieves", hintKo: "풀어준다(r...)", note: "만능동사: relieves my stress" },
      { word: "stress", hintKo: "스트레스(s...)", note: "만능명사: relieves my stress" },
      { word: "cheaper", hintKo: "더 저렴한(c...)", note: "만능이유: much cheaper" },
      { word: "faster", hintKo: "더 빠른(f...)", note: "만능이유: faster, so I can save time" },
      { word: "convenient", hintKo: "편리한(c...)", note: "만능형용사: very convenient" },
      { word: "comfortable", hintKo: "편안한(c...)", note: "만능형용사: feel more comfortable" },
      { word: "health", hintKo: "건강(h...)", note: "만능명사: physical and mental health" },
      { word: "horizons", hintKo: "시야(h...)", note: "만능숙어: broadens my horizons" },
      { word: "reliable", hintKo: "믿을 만한(r...)", note: "만능형용사: more reliable" },
      { word: "flexible", hintKo: "유연한(f...)", note: "만능형용사: flexible scheduling" },
      { word: "commuting", hintKo: "통근(c...)", note: "만능표현: waste time commuting" },
      { word: "memories", hintKo: "추억(m...)", note: "만능표현: unforgettable memories" },
      { word: "relationship", hintKo: "관계(r...)", note: "만능표현: build a closer relationship" },
      { word: "information", hintKo: "정보(i...)", note: "만능표현: useful information" },
      { word: "routine", hintKo: "일상(r...)", note: "만능표현: busy daily routine" },
      { word: "save", hintKo: "절약하다(s...)", note: "만능동사: save time / save money" },
      { word: "money", hintKo: "돈(m...)", note: "만능명사: save a lot of money" },
      { word: "time", hintKo: "시간(t...)", note: "만능명사: save a lot of time" },
      { word: "focus", hintKo: "집중하다(f...)", note: "만능동사: focus much better" },
      { word: "fresh", hintKo: "신선한(f...)", note: "만능형용사: fresh air / fresh ingredients" },
      { word: "career", hintKo: "커리어(c...)", note: "만능명사: future career" }
    ];

    Q.part3.forEach((set) => {
      const q7 = set.questions.find((q) => q.qNum === 7);
      if (!q7) return;
      const text = q7.modelAnswer;
      const matched = [];
      for (const c of p3KwList) {
        const re = new RegExp(`\\b(${c.word})\\b`, "i");
        const m = text.match(re);
        if (m && matched.length < 3 && !matched.some((x) => x.index === m.index)) {
          matched.push({ answer: m[1], hintKo: c.hintKo, grammarNote: c.note, index: m.index });
        }
      }
      if (matched.length >= 2) {
        matched.sort((a, b) => a.index - b.index);
        const parts = [];
        let cursor = 0;
        const blanks = [];
        matched.forEach((m) => {
          parts.push(text.slice(cursor, m.index));
          cursor = m.index + m.answer.length;
          blanks.push({ answer: m.answer, hintKo: m.hintKo, grammarNote: m.grammarNote });
        });
        parts.push(text.slice(cursor));
        items.push(
          makeBlankItem(
            3, `BF-${set.id}-Q7`, q7.subType, `${set.topic} · Q7`, `${set.topic} 만능문장 키워드 쓰기`,
            { ...q7, topic: set.topic, intro: set.intro },
            parts, blanks, [],
            `IH 핵심! ${q7.rabbitTip}`,
            q7.goldenIds
          )
        );
      }
    });

    // -----------------------------------------------------------------------
    // PART 4: 30개 표 전체 — 전치사(on/at/in) & 오답정정(Actually/change) 직접 입력!
    // -----------------------------------------------------------------------
    Q.part4.forEach((set) => {
      // Q8 preposition drill (on/at/in) + Q9 correction drill
      const q8 = set.questions.find((q) => q.qNum === 8);
      if (q8) {
        const ans = q8.modelAnswer;
        const found = [];
        const rePrep = /\b(on|at|in)\b/g;
        let m;
        while ((m = rePrep.exec(ans)) !== null && found.length < 3) {
          const w = m[1];
          const note =
            w === "on"
              ? "날짜·요일·층 앞 전치사: on (예: on Friday, on May 5th, on the 5th floor)"
              : w === "at"
              ? "시각·특정 장소 앞 전치사: at (예: at 9:00 a.m., at Plaza Hotel)"
              : "방·홀·연도·월 앞 전치사: in (예: in Room 201, in 2018, in Hall B)";
          found.push({ answer: w, hintKo: "전치사(on/at/in)", grammarNote: note, index: m.index });
        }
        if (found.length >= 2) {
          const parts = [];
          let cursor = 0;
          const blanks = [];
          found.forEach((f) => {
            parts.push(ans.slice(cursor, f.index));
            cursor = f.index + f.answer.length;
            blanks.push({ answer: f.answer, hintKo: f.hintKo, grammarNote: f.grammarNote });
          });
          parts.push(ans.slice(cursor));
          items.push(
            makeBlankItem(
              4, `BF-${set.id}-Q8`, set.subType, `${set.subTypeName} · Q8 전치사`, `${set.title} (Q8 전치사)`,
              { ...q8, table: set }, parts, blanks, [],
              "Part 4 필수 전치사 공식! 날짜·요일은 on / 시각·건물은 at / 방·연도는 in!",
              []
            )
          );
        }
      }

      const q9 = set.questions.find((q) => q.qNum === 9);
      if (q9) {
        const ans = q9.modelAnswer;
        const targets = [
          { re: /\b(Actually)\b/, hintKo: "사실은(A...)", note: "Part 4 Q9 오답정정 시작어: Actually, ~" },
          { re: /\b(change|wrong information|full|canceled)\b/i, hintKo: "변동/오답/마감/취소", note: "오답 정정 핵심 표현" },
          { re: /\b(moved|canceled|reschedule|instead|online|waiting list)\b/i, hintKo: "변경 결과 키워드", note: "표 하단 별표(*) 주석 핵심어" }
        ];
        const found = [];
        for (const t of targets) {
          const m = ans.match(t.re);
          if (m && !found.some((f) => f.index === m.index)) {
            found.push({ answer: m[1], hintKo: t.hintKo, grammarNote: t.note, index: m.index });
          }
        }
        if (found.length >= 2) {
          found.sort((a, b) => a.index - b.index);
          const parts = [];
          let cursor = 0;
          const blanks = [];
          found.forEach((f) => {
            parts.push(ans.slice(cursor, f.index));
            cursor = f.index + f.answer.length;
            blanks.push({ answer: f.answer, hintKo: f.hintKo, grammarNote: f.grammarNote });
          });
          parts.push(ans.slice(cursor));
          items.push(
            makeBlankItem(
              4, `BF-${set.id}-Q9`, set.subType, `${set.subTypeName} · Q9 오답정정`, `${set.title} (Q9 오답정정)`,
              { ...q9, table: set }, parts, blanks, [],
              "Part 4 Q9 킬러 공식: 'Actually, there has been a change / you have the wrong information.'",
              []
            )
          );
        }
      }
    });

    // -----------------------------------------------------------------------
    // PART 5: 30문항 전체 — 뼈대 연결어 + 만능문장 키워드 직접 입력!
    // -----------------------------------------------------------------------
    Q.part5.forEach((p5) => {
      const ans = p5.modelAnswer;
      const targets = [
        { re: /\b(agree|disagree|prefer|most important|definitely)\b/i, hintKo: "입장 핵심어", note: "Part 5 서론: 양다리 금지! 확실한 입장 단어" },
        { re: /\b(First of all)\b/i, hintKo: "첫째로(First...)", note: "본론 1 시작 연결어: First of all," },
        { re: /\b(Second of all|Second)\b/i, hintKo: "둘째로(Second...)", note: "본론 2 시작 연결어: Second of all," },
        { re: /\b(For these reasons)\b/i, hintKo: "결론(For these...)", note: "만능 결론 시작어: For these reasons," }
      ];
      const found = [];
      for (const t of targets) {
        const m = ans.match(t.re);
        if (m && !found.some((f) => f.index === m.index)) {
          found.push({ answer: m[1], hintKo: t.hintKo, grammarNote: t.note, index: m.index });
        }
      }
      if (found.length >= 3) {
        found.sort((a, b) => a.index - b.index);
        const parts = [];
        let cursor = 0;
        const blanks = [];
        found.forEach((f) => {
          parts.push(ans.slice(cursor, f.index));
          cursor = f.index + f.answer.length;
          blanks.push({ answer: f.answer, hintKo: f.hintKo, grammarNote: f.grammarNote });
        });
        parts.push(ans.slice(cursor));
        items.push(
          makeBlankItem(
            5, `BF-${p5.id}`, p5.subType, p5.subTypeName, `${p5.subTypeName} 뼈대 쓰기`,
            p5, parts, blanks, [],
            "Part 5 IH 공식: [확실한 입장 → First of all + 만능문장 → Second of all + 만능문장 → For these reasons]!",
            p5.goldenIds
          )
        );
      }
    });

    return items;
  }

  return { getAll: buildAll };
})();
