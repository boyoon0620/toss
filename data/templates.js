// 시계토끼(제니쌤) 토익스피킹 파트별 만능 템플릿 & 만능문장 50선 데이터베이스
window.TOSS_TEMPLATES = {
  parts: {
    1: {
      id: 1,
      code: "Part 1",
      name: "지문 읽기 (Read a text aloud)",
      questionsLabel: "Q1 ~ Q2",
      prepTime: 45,
      speakTime: 45,
      criteria: "발음(Pronunciation), 억양과 강세(Intonation & Stress)",
      subTypes: [
        { id: "p1_ad", name: "광고 / 프로모션", desc: "제품·매장·서비스 홍보, 할인 혜택 안내" },
        { id: "p1_announce", name: "안내방송 / 공지", desc: "공항·기차·매장·사내 공지사항" },
        { id: "p1_phone", name: "자동응답 / 전화메시지", desc: "고객센터 음성안내, 예약 확인 메시지" },
        { id: "p1_news", name: "뉴스 / 일기예보", desc: "방송 보도, 교통·날씨 리포트" },
        { id: "p1_tour", name: "투어 / 행사 안내", desc: "박물관·시티투어·컨퍼런스 오프닝" },
        { id: "p1_intro", name: "인물 / 회사 소개", desc: "연사 소개, 신규 직원·기업 브리핑" }
      ],
      rabbitStrategy: [
        "마침표(.), 물음표(?), 느낌표(!) 뒤에서는 1~1.5초 확실히 쉬어가며 호흡을 정리하세요.",
        "콤마(,) 뒤에서는 0.5초 짧게 쉬고, 나열 구조(A, B, and C)는 반드시 A(↗), B(↗), and C(↘) 억양으로 읽으세요.",
        "고유명사(지명·인명·회사명), 숫자, 날짜, 시간은 또박또박 강세를 주어 자신감 있게 읽으세요.",
        "읽다가 단어를 틀리거나 버벅여도 절대 멈추거나 한숨 쉬지 말고, 그 단어부터 자연스럽게 다시 고쳐 읽으세요."
      ],
      skeleton: [
        { step: "1. 45초 준비 스캔", expr: "고유명사·긴 단어 발음 체크 + 의미 단위(/) 끊어읽기 표시" },
        { step: "2. 나열 억양 공식", expr: "A (↗), B (↗), and C (↘)" },
        { step: "3. 의문문 억양 공식", expr: "Yes/No 의문문 (↗) / WH-의문문 (↘)" },
        { step: "4. 문장 끝 휴지", expr: "마침표(.) 뒤 1~1.5초 정지 후 다음 문장 또렷하게 시작" }
      ]
    },
    2: {
      id: 2,
      code: "Part 2",
      name: "사진 묘사 (Describe a picture)",
      questionsLabel: "Q3 ~ Q4",
      prepTime: 45,
      speakTime: 30,
      criteria: "발음·억양 + 문법(현재진행형/수일치), 어휘, 내용의 일관성",
      subTypes: [
        { id: "p2_single_indoor", name: "1인 중심 (실내)", desc: "사무실·매장 등에서 혼자 작업/활동하는 인물" },
        { id: "p2_pair_indoor", name: "2~3인 소그룹 (실내)", desc: "카페·레스토랑·매장에서 대화/상호작용하는 인물들" },
        { id: "p2_crowd_indoor", name: "다수 인물 (실내 공공장소)", desc: "회의실·공항·대형매장 등 여러 인물이 있는 실내" },
        { id: "p2_crowd_outdoor", name: "다수 인물 (실외/거리/공원)", desc: "공원·야외시장·거리 등 야외 배경과 인물들" }
      ],
      rabbitStrategy: [
        "답변 흐름 고정: [촬영 장소 → 가장 먼저 보이는 핵심(The first thing I can see...) → 인물별 묘사 → 공통점(they/both of them) → 여유 시 사물·배경 → 시간 남으면 Overall 마무리]",
        "모르는 단어(예: 핑크색 가디건)는 멈추지 말고 더 넓은 쉬운 표현(핑크색 옷)으로 즉시 바꿔 말하세요.",
        "동작은 현재진행형(be + ~ing), 하는 대상은 명사+ing(a man working), 당한 대상은 명사+p.p.(products displayed), 외모·소유 특징은 현재형(He has blond hair. / is having X!).",
        "두 사람은 one of them / the other로 구분 후 both of them으로 공통점 묶기! 세 명 이상은 a man → the man → another man으로 구분하고 furniture에는 복수 s를 붙이지 마세요."
      ],
      skeleton: [
        { step: "1. 장소 도입", expr: "This is a picture taken at a [cafe] / in a [building] / indoors / outdoors." },
        { step: "2. 가장 먼저 보이는 핵심", expr: "The first thing I can see in/from this picture is [two people walking up the stairs / four people holding cups]." },
        { step: "3. 인물 구분 & 묘사", expr: "2명: One of them is ~. The other is ~. | 3명+: a man → the man → another man | 외모: He has a beard / blond hair." },
        { step: "4. 공통점 & 위치·배경", expr: "Both of them are wearing ~. / They are looking at each other. | In the foreground/middle/background, On the left/right side, there is/are ~." },
        { step: "5. 마무리 (시간 남을 때만)", expr: "Overall(오우벌), it seems like / looks like [she is busy]. (30초 짧으면 생략 가능)" }
      ]
    },
    3: {
      id: 3,
      code: "Part 3",
      name: "듣고 질문에 답하기 (Respond to questions)",
      questionsLabel: "Q5 ~ Q7",
      prepTime: 3,
      speakTime: 15, // Q5, Q6: 15s / Q7: 30s
      criteria: "질문 관련성, 답변 완성도, 시제 일치, 유창성",
      subTypes: [
        { id: "p3_q5_freq", name: "Q5: 빈도 / 습관 / 수단", desc: "How often, How do you usually, Where 등 일상 사실 (15초)" },
        { id: "p3_q5_past", name: "Q5: 최근 경험 (과거 시제)", desc: "When was the last time, What did you buy/do 등 (15초)" },
        { id: "p3_q6_pref", name: "Q6: 선호 / 선택 / 조건", desc: "What kind of, Which do you prefer, What factors 등 (15초)" },
        { id: "p3_q7_adv", name: "Q7: 장단점 / 이유 2가지", desc: "What are the advantages/disadvantages, Why 등 (30초)" },
        { id: "p3_q7_opinion", name: "Q7: 찬반 / 가정 / 추천", desc: "Would you like to, Do you agree, Do you think 등 (30초)" }
      ],
      rabbitStrategy: [
        "질문이 화면에 계속 보이므로 핵심 표현을 그대로 재활용해 첫 문장을 바로 여세요! (예: Have you ever grown potted plants? → Yes, I have grown some potted plants at home.)",
        "상황 설명에서 'about' 뒤의 단어를 보면 주제를 1초 만에 파악할 수 있습니다. 실제 경험보다 '말하기 쉬운 내용'을 고르세요.",
        "만능문장은 그대로 외우기만 하지 말고 질문에 맞춰 주어(their→my/I)와 핵심 동사(do things→play games)를 자연스럽게 변형하세요.",
        "이유가 막힐 땐 과거 경험 치트키! 'The other day, I ~. I was able to(can 과거) ~. I really liked it. It was awesome.'"
      ],
      skeleton: [
        { step: "Q5·Q6 (15초) 의문사 직답", expr: "Have you ever→Yes, I have | How often→almost every day / twice a week / once in a while | What kind→I enjoy ~." },
        { step: "Q7 (30초) 선택+만능변형", expr: "I think [선택] is the most important. It's more fun to [play games] in a group. Also, I can get information and share it with my friends." },
        { step: "막힐 때 과거 경험 치트키", expr: "The other day, I [과거동사]. I was able to [~]. I really liked it. It was awesome. / I didn't like it. It was pretty bad." }
      ]
    },
    4: {
      id: 4,
      code: "Part 4",
      name: "제공된 정보로 답하기 (Respond using information)",
      questionsLabel: "Q8 ~ Q10",
      prepTime: 45, // Reading 45s + 3s per Q
      speakTime: 15, // Q8, Q9: 15s / Q10: 30s
      criteria: "정확한 정보 전달, 전치사(on/at/in) 정확도, 오답 정정, 복수 항목 나열",
      subTypes: [
        { id: "p4_conference", name: "컨퍼런스 / 워크숍 일정표", desc: "시간, 세션명, 연사, 장소, 취소/변경 주석" },
        { id: "p4_itinerary", name: "출장 / 투어 일정표", desc: "출발·도착 시간, 교통편, 방문지, 식사/호텔" },
        { id: "p4_interview", name: "면접 / 채용 일정표", desc: "지원자, 직무, 시간, 면접관, 취소/변경 사항" },
        { id: "p4_class", name: "수업 / 강좌 시간표", desc: "강좌명, 요일, 시간, 강사, 수강료, 정원 마감" },
        { id: "p4_event", name: "행사 / 축제 프로그램표", desc: "공연·부스 일정, 입장료, 장소, 특별 게스트" },
        { id: "p4_resume", name: "이력서 / 지원자 경력표", desc: "학력, 경력 기간, 직책, 수상/자격증" }
      ],
      rabbitStrategy: [
        "표는 듣거나 말할 때도 계속 보입니다! 45초 동안 특이한 점(취소·변경 별표*)과 반복되는 정보(같은 강사/장소)를 미리 확인하세요.",
        "필수 전치사 100% 암기: 날짜 on / 시각 at / 실내·도시·국가 in / 시간 범위 from A to B / 발표자 by / 미팅 참여자 with / 주제 on.",
        "행사표 동사 공식: 개최(it will be held), 시작·종료(start at / finish at), 연설·강의(give), 워크숍·세션·미팅(lead).",
        "면접표 공식: 'interview with [사람] from [회사]', 취소 확인 'it has been canceled'. 수업표는 수강료·마감일·준비물·강사별 수업을 정확하고 간단하게!"
      ],
      skeleton: [
        { step: "행사 일정표 공식", expr: "It will be held on [날짜] in [장소]. It starts at [시각] and finishes at [시각]. [발표자] will give a speech / lead a workshop on [주제]." },
        { step: "면접 일정표 & 취소 정정", expr: "Actually, there has been a change. The interview with [사람] from [회사] has been canceled / moved to [시간]." },
        { step: "수업·복수 나열 (Q10)", expr: "There are two sessions from [A] to [B]. First, [시간] [제목] by [강사]. Second, [시간] [제목]." },
        { step: "필수 전치사 6종", expr: "날짜 on | 시각 at | 실내·도시·국가 in | 범위 from A to B | 발표자 by | 미팅 with | 주제 on" }
      ]
    },
    5: {
      id: 5,
      code: "Part 5",
      name: "의견 제시하기 (Express an opinion)",
      questionsLabel: "Q11",
      prepTime: 45,
      speakTime: 60,
      criteria: "명확한 입장, 논리적 근거 2가지 이상, 구체적 예시, 문법·어휘·유창성 (최고 배점)",
      subTypes: [
        { id: "p5_agree", name: "찬반형 (Agree / Disagree)", desc: "특정 주장에 동의하는지 반대하는지 논리 전개" },
        { id: "p5_prefer", name: "양자택일형 (Preference A vs B)", desc: "두 가지 옵션 중 하나를 선택하고 이유 제시" },
        { id: "p5_best", name: "최선선택 / 중요요소형 (Best Choice)", desc: "제시된 3가지 요소 중 가장 중요한 것 선택" },
        { id: "p5_should", name: "가정 / 정책형 (Should / Would)", desc: "기업·학교·정부의 정책이나 가상 상황 판단" }
      ],
      rabbitStrategy: [
        "45초 준비 시간에는 긴 문장을 쓰지 말고 이유를 떠올릴 핵심 단어만 간단히 메모하세요! (동문서답 금지가 최우선!)",
        "IH 목표: 완벽한 고급 영어보다 채점자가 이해하기 쉬운 답변 + 자신감 + 이유와 예시 포함! AL 목표: 구체성 + 정확한 시제(특히 과거시제)!",
        "1분 6단계 틀: [의견 제시 → 연결 문장 → 첫 번째 이유 + 개인 경험 예시(과거 시제!) → 두 번째 이유 + 보도 자료 예시 → 결론(의견 반복)]",
        "보도 자료 예시 치트키: 'According to a recent news report, experts say that ~'을 쓰면 두 번째 이유를 아주 논리적으로 보강할 수 있습니다!"
      ],
      skeleton: [
        { step: "1. 의견 제시 + 연결 문장", expr: "I agree/disagree that [주제]. / I prefer [A] over [B]. There are a couple of reasons why I think this way." },
        { step: "2. 첫 번째 이유 + 개인 경험 (과거시제!)", expr: "First of all, [만능이유 1]. For example, when I was [~], I [과거동사] and I was able to [~]." },
        { step: "3. 두 번째 이유 + 보도 자료 예시", expr: "Second, [만능이유 2]. According to a recent news report, experts say that [주장 보강 내용]." },
        { step: "4. 결론 (처음 의견 반복)", expr: "For these reasons, I strongly believe that [처음 의견 다시 말하기]." }
      ]
    }
  },

  // 시계토끼(제니쌤) 1초 시제 반사 치트시트 (PDF Page 14 연동)
  tenseReflex: [
    { q: "Do you usually ~? (현재 습관)", answer: "Yes, I do. / I usually ~", pron: "예스, 아이 두. / 아이 유주얼리 ~", hint: "현재형으로 직답!" },
    { q: "Did you ~? / What did you ~? (과거)", answer: "Yes, I did. I [과거동사] ~", pron: "예스, 아이 디드. 아이 [과거동사] ~", hint: "끝까지 과거형 유지!" },
    { q: "Have you ever + p.p. ~? (경험)", answer: "Yes, I have. I [과거동사] ~", pron: "예스, 아이 해브. / 아이 [과거동사] ~", hint: "Yes, I have. 로 끊고 자세한 이야기는 과거형!" },
    { q: "How long have you been ~ing? (기간)", answer: "I have been ~ing for [기간].", pron: "아이 해브 빈 ~잉 / 포 [기간].", hint: "숫자 기간 앞엔 for!" },
    { q: "When was the last time you ~? (마지막 경험)", answer: "The last time I [과거] was [시간].", pron: "더 라스트 타임 아이 [과거] / 워즈 [시간].", hint: "질문 동사를 그대로 과거형 복사!" },
    { q: "Will you ~? / Are you planning to ~? (미래)", answer: "Yes, I am planning to [동사].", pron: "예스, 아이 엠 플래닝 투 [동사].", hint: "I will / I'm planning to ~" },
    { q: "Would you be willing to ~? (가정)", answer: "Yes, I would be willing to [동사].", pron: "예스, 아이 우드 비 윌링 투 [동사].", hint: "Would로 물으면 무조건 would로!" },
    { q: "Is it true / scheduled ~? (Part 4 정정)", answer: "Actually, it has been canceled / changed.", pron: "액추얼리, 잇 해즈 빈 캔슬드 / 체인지드.", hint: "별표(*) 변경·취소 정정!" },
    { q: "Do you agree or disagree? (Part 5)", answer: "I completely agree with the statement that ~", pron: "아이 컴플리틀리 어그리 / 위드 더 스테이트먼트 댓 ~", hint: "서론 입장 못 박기 + Let me explain why!" }
  ],

  // 침묵 방지 필러 & 막힐 때 치트키 (PDF Page 14 연동)
  fillers: [
    { tag: "1~2초 생각할 때", en: "Well, let me see...", pron: "웰, / 렛 미 씨...", ko: "음, 어디 보자..." },
    { tag: "시간 벌기", en: "That's a good question.", pron: "댓츠 어 굿 퀘스천.", ko: "좋은 질문이네요." },
    { tag: "이유 막힐 때 (과거)", en: "The other day, I ~. I was able to ~. It was awesome.", pron: "디 아더 데이, 아이 ~ / 아이 워즈 에이블 투 ~ / 잇 워즈 어썸.", ko: "저번에 ~했는데 ~할 수 있었고 최고였어요." },
    { tag: "Part 5 보도자료", en: "According to a recent news report, experts say that ~", pron: "어코딩 투 어 리센트 뉴스 리포트, / 엑스퍼츠 세이 댓 ~", ko: "최근 뉴스 보도에 따르면 전문가들은 ~라고 말합니다." }
  ],

  // 시계토끼(제니쌤) 만능문장 50선 (10개 핵심 카테고리 x 5문장)
  goldenSentences: [
    // 1. 스트레스 해소 & 휴식 (G01 ~ G05)
    { id: "G01", category: "스트레스 해소 / 휴식", en: "It relieves my stress and I can relax.", pron: "잇 릴리브즈 마이 스트레스 / 앤 아이 캔 릴랙스.", ko: "스트레스를 풀어주고 쉴 수 있습니다.", tip: "강의 핵심! 주어에 따라 It→They, my→their로 변형해서 쓰세요.", parts: ["Part 3", "Part 5"], tags: ["stress", "leisure", "hobby", "health"] },
    { id: "G02", category: "스트레스 해소 / 휴식", en: "It helps me recharge my batteries and refresh my mind.", pron: "잇 헬프스 미 리차지 마이 배터리즈 / 앤 리프레쉬 마이 마인드.", ko: "에너지를 재충전하고 마음을 상쾌하게 하는 데 도움이 됩니다.", tip: "휴가, 주말 활동, 카페, 자연, 짧은 휴식 주제에 활용", parts: ["Part 3", "Part 5"], tags: ["stress", "travel", "work", "leisure"] },
    { id: "G03", category: "스트레스 해소 / 휴식", en: "It's fun and entertaining, so I don't get bored.", pron: "잇츠 펀 앤 엔터테이닝, / 쏘 아이 돈트 겟 보드.", ko: "재미있고 즐거워서 지루하지 않습니다.", tip: "게임, 영화, 취미, 여가 활동 질문(Q5~Q7)에 바로 붙이기!", parts: ["Part 3", "Part 5"], tags: ["comfort", "home", "leisure"] },
    { id: "G04", category: "스트레스 해소 / 휴식", en: "It's more fun to do things in a group.", pron: "잇츠 모어 펀 / 투 두 띵즈 인 어 그룹.", ko: "여럿이 함께하는 것이 더 재미있습니다.", tip: "강의 핵심! do things를 play games / travel 등 질문에 맞게 변형!", parts: ["Part 3", "Part 5"], tags: ["travel", "event", "leisure"] },
    { id: "G05", category: "스트레스 해소 / 휴식", en: "Without enough rest, people can easily burn out and lose motivation.", pron: "위다웃 이너프 레스트, / 피플 캔 이질리 번 아웃 앤 루즈 모티베이션.", ko: "충분한 휴식 없이는 사람들이 쉽게 번아웃되고 동기를 잃을 수 있습니다.", tip: "Part 5 직장/워라밸/휴가 찬반형에서 반대 상황 대비용으로 최고", parts: ["Part 5"], tags: ["work", "health", "stress"] },

    // 2. 비용 절약 & 경제성 (G06 ~ G10)
    { id: "G06", category: "비용 절약 / 경제성", en: "It's cheaper, so I can save a lot of time and money.", pron: "잇츠 치퍼, / 쏘 아이 캔 세이브 어 랏 오브 타임 앤 머니.", ko: "더 저렴해서 많은 시간과 돈을 절약할 수 있습니다.", tip: "쇼핑, 온라인 구매, 대중교통, 집밥 등 핵심 만능문장", parts: ["Part 3", "Part 5"], tags: ["money", "shopping", "food", "transport"] },
    { id: "G07", category: "비용 절약 / 경제성", en: "The price is very reasonable compared to the high quality.", pron: "더 프라이스 이즈 베리 리즈너블 / 컴페어드 투 더 하이 퀄리티.", ko: "높은 품질에 비해 가격이 매우 합리적입니다.", tip: "식당, 제품, 서비스, 매장 추천 시 활용", parts: ["Part 3", "Part 5"], tags: ["money", "shopping", "food"] },
    { id: "G08", category: "비용 절약 / 경제성", en: "I can easily compare prices and read reviews.", pron: "아이 캔 이질리 컴페어 프라이시즈 / 앤 리드 리뷰즈.", ko: "가격을 쉽게 비교하고 후기를 읽을 수 있습니다.", tip: "온라인 쇼핑, 여행 예약, 스마트폰 앱 관련 질문에 필수", parts: ["Part 3", "Part 5"], tags: ["money", "shopping", "tech"] },
    { id: "G09", category: "비용 절약 / 경제성", en: "It can be a huge financial burden for them.", pron: "잇 캔 비 / 어 휴즈 파이낸셜 버든 포 뎀.", ko: "그들에게 큰 경제적 부담이 될 수 있습니다.", tip: "Part 5 반대 입장 치트키! 비용 부담 지적 시 최강", parts: ["Part 3", "Part 5"], tags: ["money", "work", "shopping"] },
    { id: "G10", category: "비용 절약 / 경제성", en: "I can get a good discount and special promotions.", pron: "아이 캔 겟 어 굿 디스카운트 / 앤 스페셜 프로모션즈.", ko: "좋은 할인과 특별 프로모션을 받을 수 있습니다.", tip: "온라인몰, 대형마트, 멤버십, 외식 쿠폰 주제", parts: ["Part 3", "Part 5"], tags: ["money", "shopping", "event"] },

    // 3. 시간 절약 & 효율성 (G11 ~ G15)
    { id: "G11", category: "시간 절약 / 효율성", en: "It's faster, so I can save a lot of time.", ko: "더 빨라서 시간을 많이 절약할 수 있습니다.", tip: "시계토끼 Top 3 만능문장! 교통, 기술, 온라인, 업무 어디든 대입", parts: ["Part 3", "Part 5"], tags: ["time", "tech", "work", "transport"] },
    { id: "G12", category: "시간 절약 / 효율성", en: "It's much more efficient, so I can get more work done in less time.", ko: "훨씬 더 효율적이어서 더 짧은 시간에 더 많은 일을 끝낼 수 있습니다.", tip: "직장, 팀워크, 기술 도구, 스케줄 관리 주제", parts: ["Part 3", "Part 5"], tags: ["time", "work", "tech"] },
    { id: "G13", category: "시간 절약 / 효율성", en: "I don't have to waste time commuting or waiting in long lines.", ko: "통근하거나 긴 줄을 서서 기다리는 데 시간을 낭비할 필요가 없습니다.", tip: "재택근무, 온라인 쇼핑, 사전 예약, 배달 음식에 찰떡", parts: ["Part 3", "Part 5"], tags: ["time", "work", "shopping", "food"] },
    { id: "G14", category: "시간 절약 / 효율성", en: "I can use my free time more productively for other important tasks.", ko: "남는 시간을 다른 중요한 일을 위해 더 생산적으로 쓸 수 있습니다.", tip: "G11 뒤에 바로 이어 붙이면 30초/60초 분량 확장에 최고!", parts: ["Part 3", "Part 5"], tags: ["time", "work", "education"] },
    { id: "G15", category: "시간 절약 / 효율성", en: "Everything is well-organized, which makes the whole process smooth and quick.", ko: "모든 것이 잘 정리되어 있어서 전체 과정이 매끄럽고 빠릅니다.", tip: "계획 여행, 프로젝트 관리, 시스템화된 서비스 주제", parts: ["Part 3", "Part 5"], tags: ["time", "travel", "work"] },

    // 4. 정보 습득 & 신뢰성 (G16 ~ G20)
    { id: "G16", category: "정보 습득 / 신뢰성", en: "I can get a lot of useful information on the Internet anytime, anywhere.", ko: "인터넷에서 언제 어디서나 많은 유용한 정보를 얻을 수 있습니다.", tip: "스마트폰, 뉴스, 여행 준비, 쇼핑 리뷰, 공부 주제 만능", parts: ["Part 3", "Part 5"], tags: ["info", "tech", "media", "education"] },
    { id: "G17", category: "정보 습득 / 신뢰성", en: "I can get a lot of useful information and honest advice from my friends.", ko: "친구들로부터 많은 유용한 정보와 솔직한 조언을 얻을 수 있습니다.", tip: "입소문, 추천, 멘토링, 대면 상담 주제", parts: ["Part 3", "Part 5"], tags: ["info", "relationship", "shopping"] },
    { id: "G18", category: "정보 습득 / 신뢰성", en: "It's more reliable, so the information is much more trustworthy.", ko: "더 믿을 만해서 정보의 신뢰도가 훨씬 높습니다.", tip: "전통 뉴스, 전문가 조언, 책, 공식 웹사이트 선호 시", parts: ["Part 3", "Part 5"], tags: ["info", "media", "education"] },
    { id: "G19", category: "정보 습득 / 신뢰성", en: "I can easily check customer reviews and ratings before making a decision.", ko: "결정하기 전에 고객 리뷰와 평점을 쉽게 확인할 수 있습니다.", tip: "식당, 호텔, 온라인 쇼핑, 영화 선택 주제", parts: ["Part 3", "Part 5"], tags: ["info", "shopping", "travel", "food"] },
    { id: "G20", category: "정보 습득 / 신뢰성", en: "It keeps me updated with the latest news and current trends.", ko: "최신 뉴스와 현재 트렌드를 계속 파악할 수 있게 해줍니다.", tip: "SNS, 뉴스, 독서, 세미나, 컨퍼런스 주제", parts: ["Part 3", "Part 5"], tags: ["info", "media", "work", "tech"] },

    // 5. 대면 소통 & 인간관계 (G21 ~ G25)
    { id: "G21", category: "대면 소통 / 인간관계", en: "It is more personal and helps build a closer relationship.", ko: "더 개인적이고 더 가까운 관계를 형성하는 데 도움이 됩니다.", tip: "대면 회의, 친구와 여행, 오프라인 수업, 가족 모임 만능", parts: ["Part 3", "Part 5"], tags: ["relationship", "work", "travel", "education"] },
    { id: "G22", category: "대면 소통 / 인간관계", en: "Face-to-face communication causes much less misunderstanding.", ko: "대면 소통은 오해를 훨씬 덜 불러일으킵니다.", tip: "오프라인 미팅, 직접 대화, 팀 협업 주제에 강력", parts: ["Part 3", "Part 5"], tags: ["relationship", "work"] },
    { id: "G23", category: "대면 소통 / 인간관계", en: "We can share ideas freely and solve problems together more effectively.", ko: "아이디어를 자유롭게 공유하고 문제를 함께 더 효과적으로 해결할 수 있습니다.", tip: "팀 프로젝트, 스터디 그룹, 회의, 커뮤니티 활동", parts: ["Part 3", "Part 5"], tags: ["relationship", "work", "education"] },
    { id: "G24", category: "대면 소통 / 인간관계", en: "I can meet new people who share similar interests and expand my network.", ko: "비슷한 관심사를 가진 새로운 사람들을 만나 인맥을 넓힐 수 있습니다.", tip: "동호회, 행사/축제, 컨퍼런스, 대학교/직장 활동", parts: ["Part 3", "Part 5"], tags: ["relationship", "event", "hobby"] },
    { id: "G25", category: "대면 소통 / 인간관계", en: "Spending quality time with family and friends creates unforgettable memories.", ko: "가족·친구와 뜻깊은 시간을 보내면 잊지 못할 추억이 생깁니다.", tip: "여행, 외식, 명절, 축제, 주말 활동", parts: ["Part 3", "Part 5"], tags: ["relationship", "travel", "food", "event"] },

    // 6. 편리성 & 접근성 (G26 ~ G30)
    { id: "G26", category: "편리성 / 접근성", en: "It's very convenient and accessible because it's close to my home.", ko: "집과 가까워서 매우 편리하고 접근성이 좋습니다.", tip: "동네 시설, 마트, 카페, 공원, 대중교통 정류장 주제", parts: ["Part 3", "Part 5"], tags: ["convenience", "housing", "transport", "shopping"] },
    { id: "G27", category: "편리성 / 접근성", en: "I can do it anytime and anywhere using my smartphone.", ko: "스마트폰을 사용해 언제 어디서나 할 수 있습니다.", tip: "모바일 앱, 온라인 강의, 뉴스, 뱅킹, 쇼핑 만능", parts: ["Part 3", "Part 5"], tags: ["convenience", "tech", "education", "media"] },
    { id: "G28", category: "편리성 / 접근성", en: "There is a wide variety of options to choose from.", ko: "선택할 수 있는 옵션이 매우 다양합니다.", tip: "대형 쇼핑몰, 온라인 쇼핑, 도시 생활, 뷔페/식당, OTT", parts: ["Part 3", "Part 5"], tags: ["convenience", "shopping", "food", "housing"] },
    { id: "G29", category: "편리성 / 접근성", en: "It's easy to use even for beginners who aren't tech-savvy.", ko: "기술에 익숙하지 않은 초보자도 사용하기 쉽습니다.", tip: "앱/기기, 가이드 투어, 고객 서비스 주제", parts: ["Part 3", "Part 5"], tags: ["convenience", "tech", "travel"] },
    { id: "G30", category: "편리성 / 접근성", en: "It offers flexible scheduling, so I can adjust it to my own pace.", ko: "유연한 일정이 가능해서 제 속도에 맞춰 조절할 수 있습니다.", tip: "온라인 수업, 재택근무, 혼자 여행, 자유 근무제", parts: ["Part 3", "Part 5"], tags: ["convenience", "work", "education", "travel"] },

    // 7. 건강 & 웰빙 (G31 ~ G35)
    { id: "G31", category: "건강 / 웰빙", en: "It is really good for both my physical and mental health.", ko: "신체적 건강과 정신적 건강 모두에 정말 좋습니다.", tip: "운동, 산책, 공원, 집밥, 취미, 수면 주제 만능", parts: ["Part 3", "Part 5"], tags: ["health", "food", "hobby"] },
    { id: "G32", category: "건강 / 웰빙", en: "It helps me stay in shape and boosts my energy levels.", ko: "체형을 유지하고 에너지 수준을 높이는 데 도움이 됩니다.", tip: "헬스장, 조깅, 자전거 출퇴근, 스포츠 주제", parts: ["Part 3", "Part 5"], tags: ["health", "transport", "hobby"] },
    { id: "G33", category: "건강 / 웰빙", en: "I can choose fresh, healthy ingredients and avoid junk food.", ko: "신선하고 건강한 재료를 고르고 정크푸드를 피할 수 있습니다.", tip: "집에서 요리하기, 유기농 마트, 건강한 식습관 주제", parts: ["Part 3", "Part 5"], tags: ["health", "food"] },
    { id: "G34", category: "건강 / 웰빙", en: "Spending time outdoors in fresh air makes me feel much healthier.", ko: "신선한 공기를 마시며 야외에서 시간을 보내면 훨씬 건강해지는 기분입니다.", tip: "공원, 캠핑, 야외 운동, 시골/교외 생활", parts: ["Part 3", "Part 5"], tags: ["health", "housing", "travel"] },
    { id: "G35", category: "건강 / 웰빙", en: "Good health is the foundation of a happy and successful life.", ko: "건강은 행복하고 성공적인 삶의 토대입니다.", tip: "Part 5 건강/복지/근무환경 주제 결론 강화용", parts: ["Part 5"], tags: ["health", "work"] },

    // 8. 경험 & 시야 확장 (G36 ~ G40)
    { id: "G36", category: "경험 / 시야 확장", en: "It broadens my horizons and gives me a new perspective.", ko: "시야를 넓혀주고 새로운 관점을 제공합니다.", tip: "여행, 독서, 외국어, 문화 행사, 다양한 동료와 협업", parts: ["Part 3", "Part 5"], tags: ["growth", "travel", "education", "event"] },
    { id: "G37", category: "경험 / 시야 확장", en: "It gives me valuable hands-on experience that I can't learn from books.", ko: "책에서는 배울 수 없는 값진 실무/직접 경험을 줍니다.", tip: "인턴십, 현장학습, 여행, 실전 프로젝트, 아르바이트", parts: ["Part 3", "Part 5"], tags: ["growth", "education", "work", "travel"] },
    { id: "G38", category: "경험 / 시야 확장", en: "I can learn about different cultures, traditions, and lifestyles.", ko: "다양한 문화, 전통, 생활방식에 대해 배울 수 있습니다.", tip: "해외여행, 지역 축제, 박물관, 외국 영화/음식", parts: ["Part 3", "Part 5"], tags: ["growth", "travel", "event", "food"] },
    { id: "G39", category: "경험 / 시야 확장", en: "Trying new things helps me discover my hidden talents and interests.", ko: "새로운 것을 시도하면 숨겨진 재능과 관심사를 발견하는 데 도움이 됩니다.", tip: "취미, 새로운 직무, 동아리, 자기계발", parts: ["Part 3", "Part 5"], tags: ["growth", "hobby", "education"] },
    { id: "G40", category: "경험 / 시야 확장", en: "Learning from mistakes makes me stronger and more prepared for the future.", ko: "실수로부터 배우면 더 강해지고 미래를 더 잘 대비할 수 있습니다.", tip: "Part 5 실패/도전/교육/경력 주제", parts: ["Part 5"], tags: ["growth", "education", "work"] },

    // 9. 일상 & 개인 선호 (G41 ~ G45)
    { id: "G41", category: "일상 / 개인 선호", en: "It's part of my daily routine, so I can't imagine my day without it.", ko: "내 일상의 일부라서 이것 없는 하루는 상상할 수 없습니다.", tip: "커피, 스마트폰, 음악, 산책, 뉴스 확인 등 Q5 단골", parts: ["Part 3"], tags: ["routine", "food", "tech", "media"] },
    { id: "G42", category: "일상 / 개인 선호", en: "It's my favorite thing to do in my free time.", ko: "여가 시간에 제가 가장 좋아하는 일입니다.", tip: "취미, 영화, 독서, 쇼핑, 운동 등 Q5/Q6 빠른 연결", parts: ["Part 3"], tags: ["routine", "hobby", "leisure"] },
    { id: "G43", category: "일상 / 개인 선호", en: "I can focus much better without any distractions.", ko: "방해 요소 없이 훨씬 더 잘 집중할 수 있습니다.", tip: "혼자 공부/일하기, 조용한 도서관, 재택근무, 작은 마을", parts: ["Part 3", "Part 5"], tags: ["focus", "work", "education", "housing"] },
    { id: "G44", category: "일상 / 개인 선호", en: "The atmosphere is very lively and welcoming, which puts me in a good mood.", ko: "분위기가 매우 활기차고 환영하는 느낌이라 기분이 좋아집니다.", tip: "카페, 식당, 축제, 오프라인 매장, 도시 생활", parts: ["Part 3", "Part 5"], tags: ["atmosphere", "food", "event", "housing"] },
    { id: "G45", category: "일상 / 개인 선호", en: "It suits my personal style and needs perfectly.", ko: "제 개인적인 스타일과 필요에 완벽하게 맞습니다.", tip: "쇼핑, 주거, 직업, 취미 선택 이유 마무리용", parts: ["Part 3", "Part 5"], tags: ["routine", "shopping", "housing"] },

    // 10. 직장 & 업무 생산성 (G46 ~ G50)
    { id: "G46", category: "직장 / 업무 생산성", en: "It boosts employee morale and increases overall productivity.", ko: "직원의 사기를 높이고 전반적인 생산성을 향상시킵니다.", tip: "Part 5 기업 정책, 복지, 유연근무, 보상, 팀빌딩 치트키!", parts: ["Part 5"], tags: ["work", "productivity"] },
    { id: "G47", category: "직장 / 업무 생산성", en: "It helps develop essential skills for my future career.", ko: "미래의 커리어에 필수적인 역량을 기르는 데 도움이 됩니다.", tip: "교육, 자격증, 어학, 인턴십, 직장 내 교육 주제", parts: ["Part 3", "Part 5"], tags: ["work", "education", "growth"] },
    { id: "G48", category: "직장 / 업무 생산성", en: "Receiving clear feedback helps me improve my performance quickly.", ko: "명확한 피드백을 받으면 업무 성과를 빠르게 개선할 수 있습니다.", tip: "상사/동료 협업, 평가, 멘토링, 대면 수업", parts: ["Part 3", "Part 5"], tags: ["work", "education", "relationship"] },
    { id: "G49", category: "직장 / 업무 생산성", en: "A positive work environment makes employees stay longer at the company.", ko: "긍정적인 근무 환경은 직원들이 회사에 더 오래 머물게 합니다.", tip: "Part 5 대기업 vs 중소기업, 연봉 vs 워라밸, 사내 복지", parts: ["Part 5"], tags: ["work", "relationship"] },
    { id: "G50", category: "직장 / 업무 생산성", en: "In today's fast-changing world, adapting quickly is the key to success.", ko: "오늘날처럼 빠르게 변하는 세상에서는 빠른 적응이 성공의 열쇠입니다.", tip: "Part 5 기술 변화, 평생 학습, 새로운 업무 방식 도입 결론용", parts: ["Part 5"], tags: ["work", "tech", "growth"] }
  ]
};
