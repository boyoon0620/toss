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
    // PART 2: 12장 모든 사진 — 시계토끼 2026 가이드북 100% 반영!
    // [1. 장소(taken at/in/indoors/outdoors)] → [2. The first thing I can see from/in this picture is~]
    // → [3. 인물 구분(one of them / the other / another) & 공통점(both of them) & 전치사(at/in/on)]
    // -----------------------------------------------------------------------
    const p2Patterns = [
      { id: "P2-01",
        parts: ["This is a picture ", " ", " an ", ". The ", " thing I can see ", " this picture is a woman ", " at a desk. She ", " glasses and is typing ", " a laptop."],
        blanks: [
          { answer: "taken", hintKo: "찍힌(t...)", grammarNote: "1단계 도입 필수 수동태: This is a picture taken ~" },
          { answer: "in", accepts: ["in", "at"], hintKo: "전치사(in/at)", grammarNote: "실내 공간 전치사: in an office / at an office" },
          { answer: "office", hintKo: "장소(사무실)", grammarNote: "장소 키워드: office" },
          { answer: "first", hintKo: "첫번째(f...)", grammarNote: "2단계 핵심 도입: The first thing I can see from/in this picture is ~" },
          { answer: "from", accepts: ["from", "in"], hintKo: "전치사(from/in)", grammarNote: "가이드북 공식: from this picture / in this picture 둘 다 가능!" },
          { answer: "working", accepts: ["working", "sitting"], hintKo: "일하는(~ing)", grammarNote: "명사+ing 능동 수식: a woman working at a desk" },
          { answer: "has", accepts: ["has", "is wearing", "wears"], hintKo: "가지고있다(has)", grammarNote: "외모·소유 특징은 현재형(has)! (is having X!)" },
          { answer: "on", hintKo: "전치사(노트북으로)", grammarNote: "기기 전치사: typing on a laptop" }
        ] },
      { id: "P2-02",
        parts: ["This is a picture taken ", " a ", ". The ", " thing I can see ", " this picture is two people sitting ", " a table. ", " of them is a man, and the ", " is a woman. ", " of them are talking to each other."],
        blanks: [
          { answer: "at", accepts: ["at", "in"], hintKo: "전치사(at/in)", grammarNote: "장소 전치사: taken at/in a cafe" },
          { answer: "cafe", accepts: ["cafe", "coffee shop"], hintKo: "장소(카페)", grammarNote: "장소 키워드: cafe" },
          { answer: "first", hintKo: "첫번째(f...)", grammarNote: "2단계 핵심 문장: The first thing I can see from/in this picture is ~" },
          { answer: "from", accepts: ["from", "in"], hintKo: "전치사(from/in)", grammarNote: "from this picture / in this picture 둘 다 가능!" },
          { answer: "at", hintKo: "전치사(테이블에)", grammarNote: "테이블에 앉다: sitting at a table" },
          { answer: "One", hintKo: "한 명(O...)", grammarNote: "두 사람 구분 ①: One of them is ~" },
          { answer: "other", hintKo: "나머지(o...)", grammarNote: "두 사람 구분 ②: the other is ~" },
          { answer: "Both", hintKo: "둘 다(B...)", grammarNote: "두 사람 공통점 묶기: Both of them are ~ing" }
        ] },
      { id: "P2-03",
        parts: ["This is a picture taken ", " ", " a ", ". The ", " thing I can see ", " this picture is a man ", " in the foreground. ", " the left side, a woman is sitting ", " a bench."],
        blanks: [
          { answer: "outdoors", hintKo: "실외에서(o...)", grammarNote: "야외 사진 도입: taken outdoors" },
          { answer: "at", accepts: ["at", "in"], hintKo: "전치사(at/in)", grammarNote: "공원 전치사: at/in a park" },
          { answer: "park", hintKo: "장소(공원)", grammarNote: "장소 키워드: park" },
          { answer: "first", hintKo: "첫번째(f...)", grammarNote: "2단계 핵심 문장: The first thing I can see ~" },
          { answer: "from", accepts: ["from", "in"], hintKo: "전치사(from/in)", grammarNote: "from this picture / in this picture 둘 다 가능!" },
          { answer: "jogging", accepts: ["jogging", "running"], hintKo: "조깅하는(~ing)", grammarNote: "명사+ing 수식: a man jogging" },
          { answer: "On", hintKo: "전치사(왼쪽에)", grammarNote: "좌우 위치 전치사: On the left side" },
          { answer: "on", hintKo: "전치사(벤치에)", grammarNote: "벤치 위에 앉다: sitting on a bench" }
        ] },
      { id: "P2-04",
        parts: ["This is a picture taken ", " ", " a street ", ". The ", " thing I can see ", " this picture is two people. ", " of them is a vendor ", " behind a stall, and the ", " is a customer."],
        blanks: [
          { answer: "outdoors", hintKo: "실외에서(o...)", grammarNote: "야외 도입: taken outdoors" },
          { answer: "at", accepts: ["at", "in"], hintKo: "전치사(at/in)", grammarNote: "시장 전치사: at a street market" },
          { answer: "market", hintKo: "장소(시장)", grammarNote: "장소 키워드: street market" },
          { answer: "first", hintKo: "첫번째(f...)", grammarNote: "2단계 핵심 문장: The first thing I can see ~" },
          { answer: "from", accepts: ["from", "in"], hintKo: "전치사(from/in)", grammarNote: "from/in this picture 둘 다 가능!" },
          { answer: "One", hintKo: "한 명(O...)", grammarNote: "두 사람 구분: One of them" },
          { answer: "standing", hintKo: "서있는(~ing)", grammarNote: "명사+ing 수식: a vendor standing behind a stall" },
          { answer: "other", hintKo: "나머지(o...)", grammarNote: "두 사람 구분: the other is a customer" }
        ] },
      { id: "P2-05",
        parts: ["This is a picture taken ", " ", " a clothing ", ". The ", " thing I can see ", " this picture is two women. ", " the left, a customer is browsing clothes ", " a rack. ", " the background, items are displayed on shelves."],
        blanks: [
          { answer: "indoors", hintKo: "실내에서(i...)", grammarNote: "실내 도입: taken indoors" },
          { answer: "at", accepts: ["at", "in"], hintKo: "전치사(at/in)", grammarNote: "매장 전치사: at/in a store" },
          { answer: "store", accepts: ["store", "shop"], hintKo: "장소(매장)", grammarNote: "장소 키워드: clothing store" },
          { answer: "first", hintKo: "첫번째(f...)", grammarNote: "2단계 핵심 문장: The first thing I can see ~" },
          { answer: "from", accepts: ["from", "in"], hintKo: "전치사(from/in)", grammarNote: "from/in this picture 둘 다 가능!" },
          { answer: "On", hintKo: "전치사(왼쪽에)", grammarNote: "좌우 전치사: On the left" },
          { answer: "on", hintKo: "전치사(행거에)", grammarNote: "걸린 옷: clothes on a rack" },
          { answer: "In", hintKo: "전치사(배경에)", grammarNote: "배경 전치사: In the background" }
        ] },
      { id: "P2-06",
        parts: ["This is a picture taken ", " an ", ". The ", " thing I can see ", " this picture is five people ", " a meeting. There is a man pointing at a chart, and ", " man is sitting at the table. In the background, I can see office ", "."],
        blanks: [
          { answer: "in", accepts: ["in", "at"], hintKo: "전치사(in)", grammarNote: "실내 공간 전치사: in an office" },
          { answer: "office", accepts: ["office", "conference room"], hintKo: "장소(사무실)", grammarNote: "장소 키워드: office" },
          { answer: "first", hintKo: "첫번째(f...)", grammarNote: "2단계 핵심: The first thing I can see ~" },
          { answer: "from", accepts: ["from", "in"], hintKo: "전치사(from/in)", grammarNote: "from/in this picture 둘 다 가능!" },
          { answer: "having", hintKo: "회의하는(~ing)", grammarNote: "명사+ing 수식: five people having a meeting" },
          { answer: "another", hintKo: "또 다른(a...)", grammarNote: "3명 이상 지칭 구분: a man → the man → another man!" },
          { answer: "furniture", hintKo: "가구(s금지!)", grammarNote: "셀 수 없는 명사: furniture (furnitures X!)" }
        ] },
      { id: "P2-07",
        parts: ["This is a picture taken ", " ", " a ", ". The ", " thing I can see ", " this picture is a waiter ", " food to a family sitting ", " a table."],
        blanks: [
          { answer: "indoors", hintKo: "실내에서(i...)", grammarNote: "실내 도입: taken indoors" },
          { answer: "at", accepts: ["at", "in"], hintKo: "전치사(at/in)", grammarNote: "식당 전치사: at/in a restaurant" },
          { answer: "restaurant", hintKo: "장소(레스토랑)", grammarNote: "장소 키워드: restaurant" },
          { answer: "first", hintKo: "첫번째(f...)", grammarNote: "2단계 핵심: The first thing I can see ~" },
          { answer: "from", accepts: ["from", "in"], hintKo: "전치사(from/in)", grammarNote: "from/in this picture 둘 다 가능!" },
          { answer: "serving", hintKo: "서빙하는(~ing)", grammarNote: "명사+ing 수식: a waiter serving food" },
          { answer: "at", hintKo: "전치사(테이블에)", grammarNote: "테이블에 앉다: sitting at a table" }
        ] },
      { id: "P2-08",
        parts: ["This is a picture taken ", " ", " an ", ". The ", " thing I can see ", " this picture is many travelers ", " suitcases. ", " the left, two people are looking ", " a screen."],
        blanks: [
          { answer: "indoors", hintKo: "실내에서(i...)", grammarNote: "실내 도입: taken indoors" },
          { answer: "at", accepts: ["at", "in"], hintKo: "전치사(at/in)", grammarNote: "공항 전치사: at/in an airport" },
          { answer: "airport", hintKo: "장소(공항)", grammarNote: "장소 키워드: airport" },
          { answer: "first", hintKo: "첫번째(f...)", grammarNote: "2단계 핵심: The first thing I can see ~" },
          { answer: "from", accepts: ["from", "in"], hintKo: "전치사(from/in)", grammarNote: "from/in this picture 둘 다 가능!" },
          { answer: "pulling", accepts: ["pulling", "carrying"], hintKo: "끌고있는(~ing)", grammarNote: "명사+ing 수식: travelers pulling suitcases" },
          { answer: "On", hintKo: "전치사(왼쪽에)", grammarNote: "좌우 전치사: On the left" },
          { answer: "at", hintKo: "전치사(~을 보다)", grammarNote: "시선 전치사: looking at a screen" }
        ] },
      { id: "P2-09",
        parts: ["This is a picture taken ", " ", " a ", ". The ", " thing I can see ", " this picture is two people studying. ", " of them is a man, and the ", " is a woman. ", " of them are taking notes."],
        blanks: [
          { answer: "indoors", hintKo: "실내에서(i...)", grammarNote: "실내 도입: taken indoors" },
          { answer: "at", accepts: ["at", "in"], hintKo: "전치사(at/in)", grammarNote: "도서관 전치사: at/in a library" },
          { answer: "library", hintKo: "장소(도서관)", grammarNote: "장소 키워드: library" },
          { answer: "first", hintKo: "첫번째(f...)", grammarNote: "2단계 핵심: The first thing I can see ~" },
          { answer: "from", accepts: ["from", "in"], hintKo: "전치사(from/in)", grammarNote: "from/in this picture 둘 다 가능!" },
          { answer: "One", hintKo: "한 명(O...)", grammarNote: "두 사람 구분: One of them" },
          { answer: "other", hintKo: "나머지(o...)", grammarNote: "두 사람 구분: the other is a woman" },
          { answer: "Both", hintKo: "둘 다(B...)", grammarNote: "공통점 묶기: Both of them are ~ing" }
        ] },
      { id: "P2-10",
        parts: ["This is a picture taken ", " ", " a ", ". The ", " thing I can see ", " this picture is a woman ", " a cart. There are many products ", " on the shelves."],
        blanks: [
          { answer: "indoors", hintKo: "실내에서(i...)", grammarNote: "실내 도입: taken indoors" },
          { answer: "at", accepts: ["at", "in"], hintKo: "전치사(at/in)", grammarNote: "마트 전치사: at/in a supermarket" },
          { answer: "supermarket", accepts: ["supermarket", "store", "grocery store"], hintKo: "장소(마트)", grammarNote: "장소 키워드: supermarket" },
          { answer: "first", hintKo: "첫번째(f...)", grammarNote: "2단계 핵심: The first thing I can see ~" },
          { answer: "from", accepts: ["from", "in"], hintKo: "전치사(from/in)", grammarNote: "from/in this picture 둘 다 가능!" },
          { answer: "pushing", hintKo: "밀고있는(~ing)", grammarNote: "명사+ing 능동 수식: a woman pushing a cart" },
          { answer: "displayed", hintKo: "진열된(p.p.)", grammarNote: "명사+과거분사 수동 수식: products displayed on the shelves!" }
        ] },
      { id: "P2-11",
        parts: ["This is a picture taken ", " ", " a bus ", ". The ", " thing I can see ", " this picture is three commuters ", " under a shelter. ", " the background, I can see trees."],
        blanks: [
          { answer: "outdoors", hintKo: "실외에서(o...)", grammarNote: "야외 도입: taken outdoors" },
          { answer: "at", hintKo: "전치사(정류장에)", grammarNote: "특정 지점 전치사: at a bus stop" },
          { answer: "stop", hintKo: "장소(정류장)", grammarNote: "장소 키워드: bus stop" },
          { answer: "first", hintKo: "첫번째(f...)", grammarNote: "2단계 핵심: The first thing I can see ~" },
          { answer: "from", accepts: ["from", "in"], hintKo: "전치사(from/in)", grammarNote: "from/in this picture 둘 다 가능!" },
          { answer: "waiting", accepts: ["waiting", "standing"], hintKo: "기다리는(~ing)", grammarNote: "명사+ing 수식: three commuters waiting" },
          { answer: "In", hintKo: "전치사(배경에)", grammarNote: "배경 전치사: In the background" }
        ] },
      { id: "P2-12",
        parts: ["This is a picture taken ", " ", " a ", " site. The ", " thing I can see ", " this picture is two workers. ", " of them are wearing hard hats and looking ", " blueprints."],
        blanks: [
          { answer: "outdoors", hintKo: "실외에서(o...)", grammarNote: "야외 도입: taken outdoors" },
          { answer: "at", accepts: ["at", "on"], hintKo: "전치사(현장에)", grammarNote: "현장 전치사: at a construction site" },
          { answer: "construction", hintKo: "장소(건설)", grammarNote: "건설현장: construction site" },
          { answer: "first", hintKo: "첫번째(f...)", grammarNote: "2단계 핵심: The first thing I can see ~" },
          { answer: "from", accepts: ["from", "in"], hintKo: "전치사(from/in)", grammarNote: "from/in this picture 둘 다 가능!" },
          { answer: "Both", hintKo: "둘 다(B...)", grammarNote: "두 사람 공통점 묶기: Both of them are wearing ~" },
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
    // PART 3: 시계토끼 2026 가이드북 핵심 패턴 전용 빈칸 + 30세트 전체 Q7!
    // (질문 표현 재활용 · 과거 치트키 The other day / was able to · 주어/동사 변형)
    // -----------------------------------------------------------------------
    const p3GuidebookDrills = [
      {
        id: "BF-P3-GB1", subType: "p3_q5_past", subTypeName: "가이드북 핵심 · 경험(Have you ever)",
        title: "화분 식물 경험 (질문 재활용 + 만능변형)",
        sourceData: { qNum: 5, topic: "화분 식물 (Potted Plants)", intro: "A lifestyle magazine is asking about hobbies at home.", question: "Have you ever grown potted plants at home? Why or why not?" },
        parts: ["Yes, I ", " grown some potted plants at home. It ", " my stress and I can ", "."],
        blanks: [
          { answer: "have", hintKo: "현재완료(h...)", grammarNote: "Have you ever~ 질문엔 Yes, I have + 질문 표현 그대로 재활용!" },
          { answer: "relieves", hintKo: "풀어준다(r...)", grammarNote: "만능문장 변형: It relieves their stress → my stress!" },
          { answer: "relax", hintKo: "쉬다(r...)", grammarNote: "만능문장 변형: they can relax → I can relax!" }
        ],
        tip: "가이드북 p.5~6 핵심! Have you ever 질문에 질문 표현 복사 + 만능문장 주어(their→my/I) 변형!",
        goldenIds: ["G01"]
      },
      {
        id: "BF-P3-GB2", subType: "p3_q5_freq", subTypeName: "가이드북 핵심 · 빈도/종류",
        title: "모바일 게임 빈도 & 종류 (복수 They 연결)",
        sourceData: { qNum: 5, topic: "모바일 게임 (Mobile Games)", intro: "A game company is conducting a survey about mobile games.", question: "How often do you play mobile games, and what kind of games do you enjoy?" },
        parts: ["I play mobile games ", " every day, and I enjoy puzzle games. ", " are fun and ", ", so I don't get bored."],
        blanks: [
          { answer: "almost", accepts: ["almost", "nearly"], hintKo: "거의(a...)", grammarNote: "강의 빈도 표현: almost every day / twice a week / once in a while" },
          { answer: "They", hintKo: "복수대명사(T...)", grammarNote: "puzzle games가 복수이므로 뒤에서 They are로 연결!" },
          { answer: "entertaining", hintKo: "즐거운(e...)", grammarNote: "가이드북 만능 표현: fun and entertaining" }
        ],
        tip: "가이드북 p.6 핵심! 질문 2개(빈도+종류)를 한 문장으로 잇고 복수명사는 They로 받으세요!",
        goldenIds: ["G03"]
      },
      {
        id: "BF-P3-GB3", subType: "p3_q7_opinion", subTypeName: "가이드북 핵심 · Q7 30초 + 과거 치트키",
        title: "모바일 게임 선택 기준 & 막힐 때 과거 치트키",
        sourceData: { qNum: 7, topic: "모바일 게임 (Mobile Games)", intro: "A game company is conducting a survey about mobile games.", question: "When downloading a mobile game, what is the most important: genre, difficulty, or playing with friends?" },
        parts: ["I think playing with friends is the ", " important. It's more fun to play games ", " a group. The ", " day, I played a game with friends and I was ", " to share useful info. It was ", "!"],
        blanks: [
          { answer: "most", hintKo: "가장(m...)", grammarNote: "중요도 서론: is the most important" },
          { answer: "in", hintKo: "전치사(그룹으로)", grammarNote: "가이드북 만능 변형: do things in a group → play games in a group!" },
          { answer: "other", hintKo: "저번에(The o... day)", grammarNote: "막힐 때 과거 치트키: The other day, I ~" },
          { answer: "able", hintKo: "can과거(was a... to)", grammarNote: "can의 과거형: I was able to ~!" },
          { answer: "awesome", accepts: ["awesome", "great", "good"], hintKo: "최고였다(a...)", grammarNote: "좋았던 경험 마무리: I really liked it. It was awesome." }
        ],
        tip: "가이드북 p.5, p.8 필살기! 이유가 막히면 The other day, I ~ / I was able to ~ / It was awesome!",
        goldenIds: ["G04", "G16"]
      }
    ];
    p3GuidebookDrills.forEach((d) => {
      items.push(makeBlankItem(3, d.id, d.subType, d.subTypeName, d.title, d.sourceData, d.parts, d.blanks, [], d.tip, d.goldenIds));
    });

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
    // PART 4: 시계토끼 가이드북 3대 표(행사·면접·수업) 전치사 6종 + 동사 4종 전용 + 30표 전체!
    // -----------------------------------------------------------------------
    const p4GuidebookDrills = [
      {
        id: "BF-P4-GB1", subType: "p4_conference", subTypeName: "가이드북 핵심 · 행사표(held/give/lead)",
        title: "행사 일정표 전치사(on/in/at/from~to) & 동사(held/give/lead)",
        sourceData: { qNum: 10, qType: "행사표 전치사·동사", question: "Could you tell me when the conference is held and about Dr. Hannah Lee's sessions?", table: Q.part4[0] },
        parts: ["The conference will be ", " ", " Friday, Oct 16 ", " Grand Hall. First, ", " 9:00 ", " 10:00, Dr. Lee will ", " the keynote. Second, she will ", " a workshop ", " data analytics."],
        blanks: [
          { answer: "held", hintKo: "개최되다(h...)", grammarNote: "행사 개최 공식: will be held" },
          { answer: "on", hintKo: "전치사(날짜)", grammarNote: "날짜·요일 앞 전치사: on Friday, Oct 16" },
          { answer: "in", accepts: ["in", "at"], hintKo: "전치사(실내/장소)", grammarNote: "실내·도시·홀 전치사: in Grand Hall (at도 허용)" },
          { answer: "from", hintKo: "전치사(~부터)", grammarNote: "시간 범위 공식: from A to B" },
          { answer: "to", hintKo: "전치사(~까지)", grammarNote: "시간 범위 공식: from 9:00 to 10:00" },
          { answer: "give", hintKo: "연설하다(g...)", grammarNote: "강의 동사 구분: 연설·강의는 give!" },
          { answer: "lead", hintKo: "진행하다(l...)", grammarNote: "강의 동사 구분: 워크숍·세션·미팅은 lead!" },
          { answer: "on", hintKo: "전치사(~주제)", grammarNote: "주제 전치사: a workshop on [주제]!" }
        ],
        tip: "가이드북 p.9~10 핵심! 개최(held) · 날짜(on) · 범위(from~to) · 연설(give) · 워크숍(lead) · 주제(on)!",
        goldenIds: []
      },
      {
        id: "BF-P4-GB2", subType: "p4_interview", subTypeName: "가이드북 핵심 · 면접표(with/from/canceled)",
        title: "면접 일정표 (interview with ~ from ~ / has been canceled)",
        sourceData: { qNum: 9, qType: "면접표 전치사·취소", question: "Could you confirm my interviews with Grace Lin and Kevin Patel?", table: Q.part4[2] },
        parts: ["You have an interview ", " Grace Lin ", " Orion Global ", " 10:30 a.m. ", ", Kevin Patel's interview has been ", "."],
        blanks: [
          { answer: "with", hintKo: "전치사(면접대상)", grammarNote: "가이드북 공식: 발표자는 by / 미팅·면접 참여자는 with!" },
          { answer: "from", hintKo: "전치사(소속회사)", grammarNote: "면접표 공식: interview with [사람] from [회사]" },
          { answer: "at", hintKo: "전치사(시각)", grammarNote: "시각 앞 전치사: at 10:30 a.m." },
          { answer: "Actually", hintKo: "사실은(A...)", grammarNote: "Q9 변경·취소 정정 시작어: Actually, ~" },
          { answer: "canceled", accepts: ["canceled", "cancelled", "rescheduled"], hintKo: "취소/변경(c...)", grammarNote: "취소 공식: it has been canceled!" }
        ],
        tip: "가이드북 p.10 면접표 핵심! interview with [사람] from [회사] + it has been canceled!",
        goldenIds: []
      }
    ];
    p4GuidebookDrills.forEach((d) => {
      items.push(makeBlankItem(4, d.id, d.subType, d.subTypeName, d.title, d.sourceData, d.parts, d.blanks, [], d.tip, d.goldenIds));
    });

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
    // PART 5: 시계토끼 6단계(연결문장 · 과거 개인경험 · 보도자료 예시) 전용 + 30문항 전체!
    // -----------------------------------------------------------------------
    items.push(
      makeBlankItem(
        5, "BF-P5-GB1", "p5_agree", "가이드북 핵심 · 6단계 완벽 뼈대 (익스트림 스포츠)",
        "초등학생 익스트림 스포츠 (과거 개인경험 + 보도자료)",
        { question: "Do you agree or disagree that elementary school students should be allowed to learn extreme sports like rock climbing or surfing?" },
        ["I completely ", " with the statement. Let me ", " why I think this way. ", " of all, they can learn new skills. When I ", " in elementary school, I was ", " to learn safety tips. Second, ", " to a recent news ", ", experts say it broadens their perspective. Therefore, for these ", ", I strongly believe so."],
        [
          { answer: "agree", hintKo: "동의하다(a...)", grammarNote: "1단계 서론: I completely agree with the statement." },
          { answer: "explain", hintKo: "설명하다(e...)", grammarNote: "2단계 연결 문장: Let me explain why I think this way." },
          { answer: "First", hintKo: "첫째로(F...)", grammarNote: "3단계 본론1: First of all, ~" },
          { answer: "was", hintKo: "과거시제(w...)", grammarNote: "개인 경험은 반드시 과거 시제! When I was in elementary school," },
          { answer: "able", hintKo: "can과거(a...)", grammarNote: "과거 가능 표현: I was able to ~" },
          { answer: "according", hintKo: "~에 따르면(a...)", grammarNote: "4단계 보도자료 치트키: According to a recent news report," },
          { answer: "report", hintKo: "보도/기사(r...)", grammarNote: "According to a recent news report, experts say that ~" },
          { answer: "reasons", hintKo: "이유들(r...)", grammarNote: "5단계 결론: Therefore, for these reasons, I strongly believe..." }
        ],
        [],
        "가이드북 p.11 완벽 반영! [서론 → Let me explain → First of all + 과거 개인경험 → Second + According to a recent news report → Therefore, for these reasons]!",
        ["G36", "G37"]
      )
    );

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
