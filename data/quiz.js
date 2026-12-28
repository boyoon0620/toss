// 시계토끼 × 토익스피킹 전 파트(Part 1~5) 4지선다 랜덤 퀴즈 생성기 & 상세 오답 해설 데이터베이스
// 모든 89문항 + 파트별 핵심 함정 유형(억양·시제·전치사·오답정정·양다리금지·만능문장) 완벽 연동!
window.TOSS_QUIZ = (function () {
  // Part 1 ~ Part 5 전 문항에서 4지선다 퀴즈를 자동/맞춤 생성
  function buildQuizBank() {
    const Q = window.TOSS_QUESTIONS;
    const T = window.TOSS_TEMPLATES;
    const goldMap = {};
    T.goldenSentences.forEach((g) => (goldMap[g.id] = g));

    const quizzes = [];

    // -----------------------------------------------------------------------
    // PART 1: 지문 읽기 4지선다 퀴즈 (끊어읽기, 억양, 강세, 실수 대처)
    // -----------------------------------------------------------------------
    Q.part1.forEach((p, idx) => {
      const stressSample = p.stressWords.slice(0, 3).join(", ");
      const hasListIntonation = p.phrasing.includes("↗");
      quizzes.push({
        id: `QZ-${p.id}`,
        part: 1,
        qNumLabel: "Q1~2",
        subType: p.subType,
        subTypeName: p.subTypeName,
        title: p.title,
        promptType: "part1",
        sourceData: p,
        questionText: `다음 Part 1 지문을 읽을 때, 시계토끼(제니쌤) 전략에 따라 가장 고득점을 받을 수 있는 낭독법은?`,
        usedFormula: "Part 1 끊어읽기 & 억양 공식: 마침표 1~1.5초 휴지 · 콤마 0.5초 · 나열(A↗, B↗, and C↘) · 고유명사/숫자 강세",
        goldenIds: [],
        options: [
          {
            isCorrect: true,
            label: hasListIntonation
              ? `나열/의문문 구간에서 억양(↗, ↗, ↘)을 살리고, "${stressSample}"에 강세를 주며 마침표마다 1~1.5초 쉬어 읽는다.`
              : `"${stressSample}" 등 고유명사·숫자에 강세를 주고, 의미 단위(/)로 끊어 읽으며 마침표마다 1~1.5초 확실히 쉬어 준다.`,
            errorType: "정답 (시계토끼 핵심 룰)",
            explanation: `정답입니다! ${p.rabbitTip} 문장 끝에서 1~1.5초 쉬어가면 원어민처럼 여유 있고 안정적인 전달력을 인정받습니다.`
          },
          {
            isCorrect: false,
            label: "45초 안에 다 못 읽을까 봐 마침표와 콤마를 무시하고 최대한 빠른 속도로 쉬지 않고 한 번에 읽는다.",
            errorType: "끊어읽기·호흡 무시 오류",
            explanation: "오답입니다! 너무 빨리 쉬지 않고 읽으면 억양과 강세가 무너지고 '부자연스러운 낭독'으로 감점됩니다. 시계토끼 공식대로 마침표 1~1.5초, 콤마 0.5초 휴지를 꼭 지켜야 합니다."
          },
          {
            isCorrect: false,
            label: "나열되는 단어(A, B, and C)는 전부 끝을 내려(↘, ↘, ↘) 단조롭게 읽고, 읽다가 단어를 틀리면 3초간 멈췄다 한숨 쉬고 넘어간다.",
            errorType: "나열 억양 오류 & 실수 대처 실패",
            explanation: "오답입니다! A(↗), B(↗), and C(↘) 억양이 필수이며, 단어를 틀렸을 때 정적이나 한숨을 쉬면 큰 감점 요인이 됩니다. 당황하지 말고 해당 단어부터 자연스럽게 고쳐 읽으세요."
          },
          {
            isCorrect: false,
            label: "관사(the, a)와 전치사(in, at, of)에 가장 큰 강세를 주고, 고유명사와 숫자는 작고 빠르게 넘긴다.",
            errorType: "강세(Stress) 위치 반대 오류",
            explanation: "오답입니다! 영어는 기능어(관사·전치사)를 약하게, 내용어·고유명사·숫자(${stressSample})를 강하고 또렷하게 발음해야 원어민 리듬이 살아납니다."
          }
        ]
      });
    });

    // -----------------------------------------------------------------------
    // PART 2: 사진 묘사 4지선다 퀴즈 (장소·현재진행형·수일치·5단계 뼈대)
    // -----------------------------------------------------------------------
    Q.part2.forEach((p) => {
      quizzes.push({
        id: `QZ-${p.id}`,
        part: 2,
        qNumLabel: "Q3~4",
        subType: p.subType,
        subTypeName: p.subTypeName,
        title: p.title,
        promptType: "part2",
        sourceData: p,
        questionText: `위 사진을 보고 30초 동안 묘사할 때, 시계토끼 5단계 템플릿과 문법(현재진행형·수일치)이 가장 완벽한 답변은?`,
        usedFormula: "Part 2 5단계 만능 뼈대: 장소 도입 → 인원 → 메인 인물(be + ~ing) → 주변/배경(There is/are) → 분위기 마무리(Overall~)",
        goldenIds: [],
        options: [
          {
            isCorrect: true,
            label: p.modelAnswer,
            errorType: "정답 (완벽한 5단계 묘사)",
            explanation: `정답입니다! [장소(${p.rabbitSkeleton.place}) → 메인 인물 복장·현재진행형 행동 → 배경 사물 → Overall 마무리] 순서와 문법이 완벽하게 들어맞습니다.`
          },
          {
            isCorrect: false,
            label: `${p.rabbitSkeleton.place} Yesterday, the people went there and did their work. After that, they will go home and eat dinner together.`,
            errorType: "시제 오류 (과거·미래 추측 남발)",
            explanation: "오답입니다! Part 2 사진 묘사는 사진 속 '지금 일어나고 있는 장면'을 현재진행형(be + ~ing)과 현재시제(There is/are)로 묘사해야 합니다. 사진에 없는 과거(went)나 미래(will go) 스토리를 지어내면 감점됩니다."
          },
          {
            isCorrect: false,
            label: `This picture take in indoors. There is many people in this picture. In the middle, someone wear clothes and look busy.`,
            errorType: "치명적 문법 오류 (수동태·수일치·진행형 누락)",
            explanation: "오답입니다! 'is taken'(수동태), 'There are many people'(복수 수일치), 'is wearing'(현재진행형)이 모두 틀렸습니다. Part 2는 기초 문법 정확도가 채점 핵심입니다."
          },
          {
            isCorrect: false,
            label: `I really like this place because it relieves my stress and saves a lot of time. I want to visit this place with my friends next weekend.`,
            errorType: "유형 혼동 (사진 묘사 대신 개인 의견)",
            explanation: "오답입니다! Part 2는 개인의 감상이나 Part 3/5 만능문장을 쓰는 파트가 아니라, 눈에 보이는 장소·인물·행동·사물을 객관적으로 묘사하는 파트입니다."
          }
        ]
      });
    });

    // -----------------------------------------------------------------------
    // PART 3: 질문 답변 4지선다 퀴즈 (36문항 전체 커버 + 만능문장 연동!)
    // -----------------------------------------------------------------------
    Q.part3.forEach((set) => {
      set.questions.forEach((q) => {
        const isPast = q.subType === "p3_q5_past";
        const isQ7 = q.qNum === 7;
        const gSentences = q.goldenIds.map((id) => goldMap[id]).filter(Boolean);
        const gHintText = gSentences.map((g) => `[${g.id}] ${g.en}`).join(" / ");

        const wrong1 = isPast
          ? {
              isCorrect: false,
              label: "I usually go there every weekend with my friends because it is very convenient and fun.",
              errorType: "시제 불일치 오류 (과거 질문 → 현재 답변)",
              explanation: "오답입니다! 질문이 'When was the last time ~ (언제가 마지막이었나)'로 과거 경험을 물었는데 현재 습관(usually go)으로 답해 시제 불일치 감점이 발생합니다. 반드시 과거시제(went, was, read 등)로 답해야 합니다."
            }
          : isQ7
          ? {
              isCorrect: false,
              label: "Well, both options have advantages and disadvantages, so it is hard to choose one. It depends on the situation.",
              errorType: "모호한 양다리 회피 답변",
              explanation: "오답입니다! Q7(30초)에서 '둘 다 장단점이 있다'며 입장을 정하지 않으면 논리 전개와 분량 확보에 실패합니다. 첫 문장에서 한쪽을 명확히 고르고 시계토끼 만능문장 2개를 붙여야 합니다."
            }
          : {
              isCorrect: false,
              label: "Yes, I do. Actually, I did it yesterday, and I think everyone in the world likes it very much.",
              errorType: "질문 핵심(의문사) 이탈 오류",
              explanation: "오답입니다! 질문의 의문사(How often / What kind / What factor 등)에 정확히 대응하는 구체적 답이 빠졌습니다. 의문사 직답 후 시계토끼 만능문장 1~2개를 붙여야 합니다."
            };

        const wrong2 = {
          isCorrect: false,
          label: isQ7
            ? "Yes, I think it is good. That's all."
            : "Yes. Sometimes.",
          errorType: "답변 분량 부족 (단답형 컷)",
          explanation: `오답입니다! ${q.speakTime}초 답변 시간에 단답으로 끝내면 내용 완성도(Completeness) 점수가 크게 깎입니다. 직답 뒤에 시계토끼 만능문장(${q.goldenIds.join(", ")})을 자연스럽게 이어 붙여 시간을 채워야 합니다.`
        };

        const wrong3 = {
          isCorrect: false,
          label: "Actually, you have the wrong information. The event has been moved to Room 305 on Friday at 2:00 p.m.",
          errorType: "파트 템플릿 오적용 (Part 4 템플릿 사용)",
          explanation: "오답입니다! 'Actually, you have the wrong information.'은 Part 4(표 보고 오답 정정) 전용 템플릿입니다. Part 3 일상 질문에는 주제에 맞는 직답 + 만능문장 50선을 연결해야 합니다."
        };

        quizzes.push({
          id: `QZ-${set.id}-Q${q.qNum}`,
          part: 3,
          qNumLabel: `Q${q.qNum}`,
          subType: q.subType,
          subTypeName: q.subTypeName,
          title: `${set.topic} (${q.subTypeName})`,
          promptType: "part3",
          sourceData: { ...q, topic: set.topic, intro: set.intro },
          questionText: q.question,
          usedFormula: isQ7
            ? "Part 3 Q7(30초) 공식: 명확한 입장 선택 + 시계토끼 만능문장 이유 1 + 만능문장 이유 2"
            : "Part 3 Q5·Q6(15초) 공식: 의문사 직답(시제 일치) + 시계토끼 만능문장 1~2개",
          goldenIds: q.goldenIds,
          options: [
            {
              isCorrect: true,
              label: q.modelAnswer,
              errorType: "정답 (직답 + 시계토끼 만능문장)",
              explanation: `정답입니다! ${q.rabbitTip} 사용된 만능문장: ${gHintText}`
            },
            wrong1,
            wrong2,
            wrong3
          ]
        });
      });
    });

    // -----------------------------------------------------------------------
    // PART 4: 표 보고 답하기 4지선다 퀴즈 (18문항 전체 커버: Q8 단순정보, Q9 오답정정, Q10 복수나열)
    // -----------------------------------------------------------------------
    Q.part4.forEach((set) => {
      set.questions.forEach((q) => {
        const isQ8 = q.qNum === 8;
        const isQ9 = q.qNum === 9;
        const isQ10 = q.qNum === 10;

        let wrongOptions = [];
        if (isQ8) {
          wrongOptions = [
            {
              isCorrect: false,
              label: q.modelAnswer
                .replace(/\bon\b/g, "at")
                .replace(/\bat\b/g, "in")
                .replace(/85|30|18|2018|8:30/g, "99"),
              errorType: "전치사(on/at/in) 및 세부 정보 오류",
              explanation: "오답입니다! Part 4에서 날짜/요일은 on, 시각은 at, 장소는 in/at 전치사를 정확히 써야 하며, 표에 나온 숫자·날짜·장소를 한 글자도 틀리지 않게 전달해야 합니다."
            },
            {
              isCorrect: false,
              label: "Actually, you have the wrong information. That event has been canceled due to low attendance.",
              errorType: "없는 변경/취소 내용 지어내기",
              explanation: "오답입니다! Q8은 표의 기본 정보(날짜·시간·장소·담당자)를 묻는 단순 확인 문제입니다. 표에 없는 취소 사실을 말하면 오답 처리됩니다."
            },
            {
              isCorrect: false,
              label: "I'm not sure about the exact details, so please check the schedule on our website anytime, anywhere.",
              errorType: "정보 미전달 (회피 답변)",
              explanation: "오답입니다! 표에 명확히 적혀 있는 정보를 직접 말해주지 않고 웹사이트를 보라고 넘기면 0점 처리됩니다."
            }
          ];
        } else if (isQ9) {
          wrongOptions = [
            {
              isCorrect: false,
              label: "Yes, that is completely correct! You can attend as originally scheduled with no changes.",
              errorType: "치명적 함정! 별표(*) 변경·취소·오답 누락",
              explanation: `오답입니다! Q9는 Part 4의 대표 킬러 문항입니다. 표 하단 주석(${set.footnote || "표의 실제 항목"})을 놓치고 'Yes'라고 답하면 무조건 오답! 반드시 'Actually, you have the wrong information / there has been a change.'로 정정해야 합니다.`
            },
            {
              isCorrect: false,
              label: "No, that's wrong. Please look at the schedule again.",
              errorType: "올바른 정보(정정 내용) 미제시",
              explanation: "오답입니다! 틀렸다고만 말하고 '실제 맞는 정보(변경된 장소/시간/취소 여부)'를 말해주지 않으면 감점됩니다. 반드시 [아니오(정정 멘트) + 실제 맞는 정보]까지 끝까지 말하세요."
            },
            {
              isCorrect: false,
              label: "I prefer the afternoon session because it relieves my stress and saves a lot of time.",
              errorType: "Part 3/5 개인 의견 템플릿 오적용",
              explanation: "오답입니다! Part 4는 개인 선호를 말하는 파트가 아니라 표의 객관적 팩트를 정확히 정정해 전달하는 파트입니다."
            }
          ];
        } else {
          // Q10
          wrongOptions = [
            {
              isCorrect: false,
              label: q.modelAnswer.split("Second,")[0] + "That is the only one on the schedule.",
              errorType: "복수 항목 누락 (1개만 답변)",
              explanation: "오답입니다! Q10(30초, 2회 재생)은 반드시 조건에 해당하는 항목이 2개 이상입니다. 'There are two/three ~. First, ~. Second, ~.' 구조로 빠짐없이 전부 나열해야 합니다."
            },
            {
              isCorrect: false,
              label: "There are several events on the schedule, and they are all very interesting and useful for attendees.",
              errorType: "구체적 시간·제목·장소 누락",
              explanation: "오답입니다! 뭉뚱그려 '여러 개 있다'고만 말하면 안 됩니다. 각 항목의 정확한 이름, 시간, 장소(또는 변경된 주석 정보)를 구체적으로 모두 읽어주어야 합니다."
            },
            {
              isCorrect: false,
              label: "Actually, all of those sessions have been canceled, so there is nothing scheduled.",
              errorType: "표 내용 왜곡 오류",
              explanation: "오답입니다! 표에 엄연히 존재하는 복수 일정을 전부 취소됐다고 잘못 전달했습니다. 표를 꼼꼼히 확인해 해당 조건의 항목들을 First / Second로 정리하세요."
            }
          ];
        }

        quizzes.push({
          id: `QZ-${set.id}-Q${q.qNum}`,
          part: 4,
          qNumLabel: `Q${q.qNum}`,
          subType: set.subType,
          subTypeName: `${set.subTypeName} · ${q.qType}`,
          baseSubType: set.subType,
          title: `${set.title} (Q${q.qNum})`,
          promptType: "part4",
          sourceData: { ...q, table: set },
          questionText: q.question,
          usedFormula: isQ8
            ? "Part 4 Q8 공식: Sure. [항목] will take place on [날짜] at [시간] in/at [장소]."
            : isQ9
            ? "Part 4 Q9 오답 정정 공식: Actually, you have the wrong information / there has been a change. [정정 내용]"
            : "Part 4 Q10 복수 나열 공식: There are [2/3] items. First, [시간/내용/장소]. Second, [시간/내용/장소].",
          goldenIds: [],
          options: [
            {
              isCorrect: true,
              label: q.modelAnswer,
              errorType: "정답 (정확한 팩트 + 전치사 + 템플릿)",
              explanation: `정답입니다! ${q.rabbitTip}`
            },
            ...wrongOptions
          ]
        });
      });
    });

    // -----------------------------------------------------------------------
    // PART 5: 의견 제시 4지선다 퀴즈 (16문항 전체 커버 + 만능문장 연동!)
    // -----------------------------------------------------------------------
    Q.part5.forEach((p) => {
      const gSentences = p.goldenIds.map((id) => goldMap[id]).filter(Boolean);
      const gHintText = gSentences.map((g) => `[${g.id}] ${g.en}`).join(" / ");

      quizzes.push({
        id: `QZ-${p.id}`,
        part: 5,
        qNumLabel: "Q11",
        subType: p.subType,
        subTypeName: p.subTypeName,
        title: p.subTypeName,
        promptType: "part5",
        sourceData: p,
        questionText: p.question,
        usedFormula: `Part 5 60초 만능 뼈대: 서론(확실한 입장 표명) → 본론 1(만능문장+예시) → 본론 2(만능문장+보강) → 결론(For these reasons~)`,
        goldenIds: p.goldenIds,
        options: [
          {
            isCorrect: true,
            label: p.modelAnswer,
            errorType: "정답 (명확한 입장 + 만능근거 2개 + 예시 + 결론)",
            explanation: `정답입니다! 추천 입장(${p.recommendedStance})을 서론에서 못 박고, 시계토끼 만능문장(${p.goldenIds.join(", ")})과 구체적 예시로 60초 구조를 완벽하게 채웠습니다.`
          },
          {
            isCorrect: false,
            label: "I think both sides have good points and bad points. Sometimes option A is better, and sometimes option B is better depending on each person's personality. So I cannot choose just one side.",
            errorType: "최악의 감점 패턴! 모호한 양다리 입장",
            explanation: "오답입니다! 시계토끼 제니쌤이 가장 강력히 금지하는 '양다리 답변'입니다. Part 5에서는 무조건 한쪽 입장을 명확히 선택하고 두 가지 근거로 밀어붙여야 고득점(IH/AL)이 나옵니다."
          },
          {
            isCorrect: false,
            label: `${p.rabbitOutline.intro} First of all, it is just good and nice. I like it very much. Therefore, I think it is the best.`,
            errorType: "근거·예시 부족 및 60초 분량 미달",
            explanation: `오답입니다! 구체적인 이유(First / Second)와 예시(For example) 없이 '좋다(good/nice)'만 반복하면 60초 중 15초 만에 끝나버려 낮은 점수를 받습니다. 만능문장(${gHintText})을 반드시 연결하세요.`
          },
          {
            isCorrect: false,
            label: "This is a picture taken in an office. In the foreground, people are sitting at a desk and typing on laptops. Overall, they look very busy.",
            errorType: "파트 착오 (Part 2 사진묘사 템플릿 오적용)",
            explanation: "오답입니다! Part 5는 의견 제시(Express an opinion) 파트입니다. 서론-본론1-본론2-결론 구조에 시계토끼 만능문장 50선을 이식해 논리적으로 주장해야 합니다."
          }
        ]
      });
    });

    return quizzes;
  }

  return {
    getAll: buildQuizBank
  };
})();
