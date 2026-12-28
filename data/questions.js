// 토익스피킹 Part 1 ~ Part 5 전 유형 완벽 커버 문제 은행 + 시계토끼 템플릿 매핑
window.TOSS_QUESTIONS = {
  // =========================================================================
  // PART 1: 지문 읽기 (Read a text aloud) - 6대 세부유형 x 2문항 = 12문항
  // =========================================================================
  part1: [
    {
      id: "P1-01",
      subType: "p1_ad",
      subTypeName: "광고 / 프로모션",
      title: "백화점 봄맞이 할인 광고",
      text: "Welcome to Horizon Department Store's annual spring sale! This weekend only, enjoy up to forty percent off on all clothing, shoes, and accessories. Visit our third-floor café for a complimentary cup of coffee when you spend fifty dollars or more. Don't miss out on these incredible savings—our doors open at nine a.m. sharp!",
      phrasing: "Welcome to Horizon Department Store's / annual spring sale! (1.5초) This weekend only, (0.5초) / enjoy up to forty percent off / on all clothing (↗), shoes (↗), and accessories (↘). (1.5초) Visit our third-floor café / for a complimentary cup of coffee / when you spend fifty dollars or more. (1.5초) Don't miss out / on these incredible savings— / our doors open / at nine a.m. sharp! (↘)",
      stressWords: ["Horizon Department Store", "annual spring sale", "forty percent", "clothing, shoes, and accessories", "complimentary", "fifty dollars", "nine a.m. sharp"],
      rabbitTip: "광고 지문은 밝고 에너지 있는 톤! 'clothing(↗), shoes(↗), and accessories(↘)' 3단 나열 억양을 확실히 살려주세요."
    },
    {
      id: "P1-02",
      subType: "p1_ad",
      subTypeName: "광고 / 프로모션",
      title: "피트니스 센터 신규 회원 프로모션",
      text: "Are you looking to get in shape this summer? Join Summit Fitness Center today and receive a free personal training session, unlimited access to group yoga classes, and a twenty percent discount on your first three months. Stop by our front desk on Maple Avenue or sign up online before Friday.",
      phrasing: "Are you looking to get in shape / this summer? (↗) (1.5초) Join Summit Fitness Center today / and receive a free personal training session (↗), / unlimited access to group yoga classes (↗), / and a twenty percent discount / on your first three months (↘). (1.5초) Stop by our front desk / on Maple Avenue / or sign up online / before Friday (↘).",
      stressWords: ["Summit Fitness Center", "free", "unlimited", "twenty percent", "Maple Avenue", "Friday"],
      rabbitTip: "첫 문장이 Yes/No 의문문(Are you ~?)이므로 끝을 올려(↗) 읽고, 3가지 혜택 나열에서 리듬감을 주세요."
    },
    {
      id: "P1-03",
      subType: "p1_announce",
      subTypeName: "안내방송 / 공지",
      title: "공항 탑승 게이트 변경 안내",
      text: "Attention, passengers traveling on Pacific Airlines Flight 408 to Seattle. Please note that our departure gate has been changed from Gate 14 to Gate 22 in Terminal B. Boarding will begin in approximately twenty minutes. Have your boarding pass and photo identification ready as you approach the counter.",
      phrasing: "Attention, (0.5초) / passengers traveling on Pacific Airlines Flight 408 / to Seattle. (1.5초) Please note / that our departure gate has been changed / from Gate 14 / to Gate 22 / in Terminal B. (1.5초) Boarding will begin / in approximately twenty minutes. (1.5초) Have your boarding pass / and photo identification ready / as you approach the counter.",
      stressWords: ["Attention", "Pacific Airlines", "Flight 408", "Seattle", "Gate 14", "Gate 22", "Terminal B", "twenty minutes"],
      rabbitTip: "숫자(408, 14, 22, twenty)와 고유명사(Pacific Airlines, Seattle, Terminal B)에 강세를 주어 명확하게 전달하세요."
    },
    {
      id: "P1-04",
      subType: "p1_announce",
      subTypeName: "안내방송 / 공지",
      title: "사내 건물 정기 점검 공지",
      text: "Good afternoon, everyone. This is a reminder that the building's air conditioning system will undergo routine maintenance tomorrow from nine a.m. to noon. During this time, the elevators in the east wing will also be temporarily out of service. We apologize for any inconvenience and appreciate your cooperation.",
      phrasing: "Good afternoon, everyone. (1.5초) This is a reminder / that the building's air conditioning system / will undergo routine maintenance / tomorrow / from nine a.m. to noon. (1.5초) During this time, (0.5초) / the elevators in the east wing / will also be temporarily out of service. (1.5초) We apologize for any inconvenience / and appreciate your cooperation.",
      stressWords: ["reminder", "routine maintenance", "nine a.m. to noon", "east wing", "temporarily", "cooperation"],
      rabbitTip: "안내 공지는 차분하고 또박또박하게! 'temporarily', 'inconvenience', 'cooperation' 같은 긴 단어를 45초 준비 시간에 미리 입으로 굴려보세요."
    },
    {
      id: "P1-05",
      subType: "p1_phone",
      subTypeName: "자동응답 / 전화메시지",
      title: "치과 예약 확인 자동응답 메시지",
      text: "Thank you for calling Bright Smile Dental Clinic. Our office hours are Monday through Friday, from eight-thirty a.m. to five-thirty p.m. If you would like to schedule, reschedule, or cancel an appointment, please press one. To speak directly with our billing department, press two, or stay on the line for the next available representative.",
      phrasing: "Thank you for calling / Bright Smile Dental Clinic. (1.5초) Our office hours are / Monday through Friday, (0.5초) / from eight-thirty a.m. / to five-thirty p.m. (1.5초) If you would like to schedule (↗), / reschedule (↗), / or cancel an appointment (↘), / please press one. (1.5초) To speak directly / with our billing department, (0.5초) / press two, / or stay on the line / for the next available representative.",
      stressWords: ["Bright Smile Dental Clinic", "Monday through Friday", "eight-thirty", "five-thirty", "schedule, reschedule, or cancel", "press one", "press two"],
      rabbitTip: "전화 안내문 단골 패턴! 'schedule(↗), reschedule(↗), or cancel(↘)' 나열과 'press one / press two' 숫자 강조가 핵심입니다."
    },
    {
      id: "P1-06",
      subType: "p1_phone",
      subTypeName: "자동응답 / 전화메시지",
      title: "고객센터 영업시간 외 음성메시지",
      text: "You have reached the customer support center for GreenLeaf Electronics. All of our agents are currently assisting other callers. For faster service, you can track your order, download product manuals, and submit repair requests on our website. Otherwise, please leave your name, phone number, and a brief message after the tone.",
      phrasing: "You have reached / the customer support center / for GreenLeaf Electronics. (1.5초) All of our agents / are currently assisting other callers. (1.5초) For faster service, (0.5초) / you can track your order (↗), / download product manuals (↗), / and submit repair requests / on our website (↘). (1.5초) Otherwise, (0.5초) / please leave your name (↗), / phone number (↗), / and a brief message / after the tone (↘).",
      stressWords: ["GreenLeaf Electronics", "currently", "track your order", "product manuals", "repair requests", "after the tone"],
      rabbitTip: "3단 나열이 두 번이나 나옵니다! 두 번 다 (↗, ↗, ↘) 억양 패턴을 정확히 지켜주면 고득점 확정입니다."
    },
    {
      id: "P1-07",
      subType: "p1_news",
      subTypeName: "뉴스 / 일기예보",
      title: "아침 일기예보 및 교통 리포트",
      text: "Good morning, Chicago! Expect clear skies and mild temperatures throughout the morning, with highs reaching seventy-two degrees by early afternoon. However, heavy rain showers and strong winds are forecasted to arrive around six p.m. Commuters should bring an umbrella and allow extra travel time on the downtown expressway.",
      phrasing: "Good morning, Chicago! (1.5초) Expect clear skies / and mild temperatures / throughout the morning, (0.5초) / with highs reaching seventy-two degrees / by early afternoon. (1.5초) However, (0.5초) / heavy rain showers / and strong winds / are forecasted to arrive / around six p.m. (1.5초) Commuters should bring an umbrella / and allow extra travel time / on the downtown expressway.",
      stressWords: ["Chicago", "seventy-two degrees", "However", "heavy rain showers", "strong winds", "six p.m.", "downtown expressway"],
      rabbitTip: "역접 접속사 'However,' 뒤에 살짝 멈추며(0.5초) 톤을 바꿔주면 뉴스 앵커처럼 자연스럽게 들립니다."
    },
    {
      id: "P1-08",
      subType: "p1_news",
      subTypeName: "뉴스 / 일기예보",
      title: "지역 경제 뉴스 보도",
      text: "In local business news, Metro Transit announced plans today to launch three new electric bus routes next month. City officials say the expansion will reduce traffic congestion, lower carbon emissions, and improve access to the eastern suburbs. Ticket fares will remain unchanged for all daily passengers.",
      phrasing: "In local business news, (0.5초) / Metro Transit announced plans today / to launch three new electric bus routes / next month. (1.5초) City officials say / the expansion will reduce traffic congestion (↗), / lower carbon emissions (↗), / and improve access / to the eastern suburbs (↘). (1.5초) Ticket fares will remain unchanged / for all daily passengers.",
      stressWords: ["Metro Transit", "three new electric bus routes", "traffic congestion", "carbon emissions", "eastern suburbs", "unchanged"],
      rabbitTip: "뉴스 지문은 신뢰감 있는 중저음 톤으로! 'congestion', 'emissions', 'suburbs' 발음을 준비 시간에 미리 체크하세요."
    },
    {
      id: "P1-09",
      subType: "p1_tour",
      subTypeName: "투어 / 행사 안내",
      title: "미술관 가이드 투어 오프닝",
      text: "Hello, and welcome to the National Gallery of Modern Art. My name is Claire, and I will be your guide for this afternoon's ninety-minute tour. As we walk through the galleries, please remember that flash photography, food, and beverages are not permitted. Feel free to ask questions at any point during our visit!",
      phrasing: "Hello, (0.5초) / and welcome to the National Gallery of Modern Art. (1.5초) My name is Claire, (0.5초) / and I will be your guide / for this afternoon's ninety-minute tour. (1.5초) As we walk through the galleries, (0.5초) / please remember / that flash photography (↗), / food (↗), / and beverages (↘) / are not permitted. (1.5초) Feel free to ask questions / at any point / during our visit!",
      stressWords: ["National Gallery of Modern Art", "Claire", "ninety-minute", "flash photography, food, and beverages", "not permitted"],
      rabbitTip: "가이드 투어 지문은 친근하고 밝게! 'not permitted'의 부정어에 강세를 주면 의미 전달력이 확 올라갑니다."
    },
    {
      id: "P1-10",
      subType: "p1_tour",
      subTypeName: "투어 / 행사 안내",
      title: "연례 컨퍼런스 개회 안내",
      text: "Welcome to the Tenth Annual Global Innovation Summit here in Boston. Before our opening keynote begins, please silence your mobile devices and locate the nearest emergency exit. Refreshments will be served in the Grand Atrium at ten-thirty, followed by breakout workshops on marketing, design, and leadership.",
      phrasing: "Welcome to the Tenth Annual Global Innovation Summit / here in Boston. (1.5초) Before our opening keynote begins, (0.5초) / please silence your mobile devices / and locate the nearest emergency exit. (1.5초) Refreshments will be served / in the Grand Atrium / at ten-thirty, (0.5초) / followed by breakout workshops / on marketing (↗), design (↗), and leadership (↘).",
      stressWords: ["Tenth Annual", "Global Innovation Summit", "Boston", "silence", "Grand Atrium", "ten-thirty", "marketing, design, and leadership"],
      rabbitTip: "'Grand Atrium', 'Refreshments', 'breakout workshops' 등 행사 단골 어휘를 또렷하게 발음하세요."
    },
    {
      id: "P1-11",
      subType: "p1_intro",
      subTypeName: "인물 / 회사 소개",
      title: "기조연설자 소개",
      text: "Ladies and gentlemen, it is my great honor to introduce tonight's keynote speaker, Dr. Daniel Brooks. With over twenty years of experience in renewable energy, Dr. Brooks has published four bestselling books and advised governments around the world. Please join me in giving him a warm round of applause.",
      phrasing: "Ladies and gentlemen, (0.5초) / it is my great honor / to introduce tonight's keynote speaker, (0.5초) / Dr. Daniel Brooks. (1.5초) With over twenty years of experience / in renewable energy, (0.5초) / Dr. Brooks has published four bestselling books / and advised governments / around the world. (1.5초) Please join me / in giving him / a warm round of applause.",
      stressWords: ["great honor", "Dr. Daniel Brooks", "twenty years", "renewable energy", "four bestselling books", "warm round of applause"],
      rabbitTip: "연사 소개는 격식 있고 힘 있게! 이름 'Dr. Daniel Brooks' 앞에서 0.5초 쉬고 또렷하게 소개하면 프로처럼 들립니다."
    },
    {
      id: "P1-12",
      subType: "p1_intro",
      subTypeName: "인물 / 회사 소개",
      title: "신규 지점장 환영 소개",
      text: "I would like to take a moment to welcome Sarah Kim as the new branch manager of our Austin office. Sarah previously led our customer operations team in Denver, where she boosted client satisfaction by thirty percent. We are thrilled to have her leadership, energy, and expertise here in Texas.",
      phrasing: "I would like to take a moment / to welcome Sarah Kim / as the new branch manager / of our Austin office. (1.5초) Sarah previously led / our customer operations team / in Denver, (0.5초) / where she boosted client satisfaction / by thirty percent. (1.5초) We are thrilled to have / her leadership (↗), / energy (↗), / and expertise (↘) / here in Texas.",
      stressWords: ["Sarah Kim", "branch manager", "Austin", "Denver", "thirty percent", "leadership, energy, and expertise", "Texas"],
      rabbitTip: "지명(Austin, Denver, Texas)과 마지막 3단 나열(leadership↗, energy↗, and expertise↘)에 집중하세요."
    }
  ],

  // =========================================================================
  // PART 2: 사진 묘사 (Describe a picture) - 4대 세부유형 x 2문항 = 8문항
  // =========================================================================
  part2: [
    {
      id: "P2-01",
      subType: "p2_single_indoor",
      subTypeName: "1인 중심 (실내)",
      title: "사무실 책상에서 일하는 여성",
      image: "assets/part2_office_single.jpg",
      sceneSummary: "현대적인 사무실 창가 책상에서 흰 블라우스와 안경을 쓴 여성이 노트북으로 타이핑하고 있으며, 책상 위에 머그컵·노트·작은 화분이 놓여 있음.",
      rabbitSkeleton: {
        place: "This is a picture taken in a modern office.",
        people: "There is one woman in this picture.",
        main: "In the middle of the picture, a woman wearing a white blouse and glasses is sitting at a desk and typing on a laptop.",
        details: "On the desk, there is a coffee mug, a notebook, and a small potted plant. In the background, I can see large glass windows.",
        closing: "Overall, she looks very focused and busy."
      },
      keyVocab: ["wearing a white blouse and glasses", "typing on a laptop", "a potted plant", "large glass windows", "focused"],
      modelAnswer: "This is a picture taken in a modern office. The first thing I can see in this picture is a woman working at a desk. She is wearing a white blouse and glasses, and she is typing on her laptop. On the desk, there is a coffee mug, a notebook, and a small potted plant. In the background, I can see large glass windows and office furniture. Overall, it looks like she is busy."
    },
    {
      id: "P2-02",
      subType: "p2_pair_indoor",
      subTypeName: "2~3인 소그룹 (실내)",
      title: "카페에서 대화하는 두 사람",
      image: "assets/part2_cafe_pair.jpg",
      sceneSummary: "아늑한 카페 나무 테이블에 파란 셔츠를 입은 남성과 베이지 스웨터를 입은 여성이 마주 앉아 커피와 노트북을 두고 웃으며 대화하고 있음.",
      rabbitSkeleton: {
        place: "This is a picture taken at a cozy cafe.",
        people: "The first thing I can see in this picture is two people sitting at a wooden table.",
        main: "One of them is a man wearing a blue shirt. He is smiling. The other is a woman wearing a beige sweater.",
        details: "Both of them are looking at each other and talking over coffee. In the background, I can see a coffee counter.",
        closing: "Overall, it seems like they are relaxed and enjoying their conversation."
      },
      keyVocab: ["The first thing I can see", "One of them / The other", "Both of them", "looking at each other", "In the background"],
      modelAnswer: "This is a picture taken at a cozy cafe. The first thing I can see in this picture is two people sitting at a wooden table. One of them is a man wearing a blue shirt, and he is smiling. The other is a woman wearing a beige sweater. Both of them are talking to each other with coffee cups and a laptop on the table. In the background, I can see a coffee counter."
    },
    {
      id: "P2-03",
      subType: "p2_crowd_outdoor",
      subTypeName: "다수 인물 (실외/거리/공원)",
      title: "화창한 도시 공원 풍경",
      image: "assets/part2_park_outdoor.jpg",
      sceneSummary: "맑은 날 도시 공원에서 전경에는 남성이 산책로를 조깅하고, 왼쪽 벤치에는 여성이 책을 읽고 있으며, 배경에는 푸른 나무와 잔디, 도시 빌딩들이 보임.",
      rabbitSkeleton: {
        place: "This is a picture taken outdoors at a sunny park.",
        people: "There are several people enjoying their time in the park.",
        main: "In the foreground, a man wearing athletic clothes is jogging along a paved path. On the left side, a woman is sitting on a wooden bench and reading a book.",
        details: "In the background, there are many green trees, a grassy lawn, and tall city buildings under a clear sky.",
        closing: "Overall, it looks like a peaceful and pleasant day."
      },
      keyVocab: ["jogging along a paved path", "sitting on a wooden bench", "reading a book", "green trees", "city skyline"],
      modelAnswer: "This is a picture taken outdoors in a sunny city park. In the foreground, a man in sportswear is jogging along a paved path. On the left side of the picture, a woman is sitting on a wooden bench and reading a book. In the background, I can see lush green trees, a wide lawn, and a city skyline in the distance. Overall, everyone looks relaxed and seems to be enjoying the nice weather."
    },
    {
      id: "P2-04",
      subType: "p2_crowd_outdoor",
      subTypeName: "다수 인물 (실외/거리/공원)",
      title: "야외 거리 과일·채소 시장",
      image: "assets/part2_street_market.jpg",
      sceneSummary: "야외 거리 시장에서 앞치마를 두른 상인이 과일과 채소가 가득한 가판대 뒤에서 여성 손님에게 종이봉투를 건네고 있고, 배경에 다른 손님들이 걸어가고 있음.",
      rabbitSkeleton: {
        place: "This is a picture taken outdoors at a street market.",
        people: "There are several people shopping at the market.",
        main: "In the middle of the picture, a vendor wearing an apron is standing behind a wooden stall and handing a paper bag to a female customer.",
        details: "On the stall, there is a wide variety of fresh fruits and vegetables. In the background, other shoppers are walking under awnings.",
        closing: "Overall, the market looks lively and busy."
      },
      keyVocab: ["vendor wearing an apron", "wooden stall", "handing a paper bag", "fresh fruits and vegetables", "under awnings"],
      modelAnswer: "This is a picture taken outdoors at a busy street market. In the foreground, a vendor wearing an apron is standing behind a wooden stall filled with fresh fruits and vegetables. He is smiling and handing a paper bag to a female customer. In the background, several other shoppers are walking along the sidewalk under colorful awnings. Overall, the atmosphere looks very lively and welcoming."
    },
    {
      id: "P2-05",
      subType: "p2_pair_indoor",
      subTypeName: "2~3인 소그룹 (실내)",
      title: "의류 매장에서 쇼핑하는 모습",
      image: "assets/part2_store_shopping.jpg",
      sceneSummary: "밝은 현대식 의류 매장 안에서 줄무늬 셔츠를 입은 여성이 옷걸이 행거를 살펴보고 있고, 오른쪽에는 점원이 접힌 스웨터를 들고 있으며, 배경에 선반과 마네킹이 보임.",
      rabbitSkeleton: {
        place: "This is a picture taken indoors at a clothing store.",
        people: "There are two people in this picture, a customer and a sales clerk.",
        main: "On the left side, a woman wearing a striped shirt is browsing clothes hanging on a rack. On the right side, a sales clerk is holding a folded sweater.",
        details: "In the background, there are neatly arranged shelves of clothes and two mannequins on display.",
        closing: "Overall, the store looks bright, clean, and well-organized."
      },
      keyVocab: ["browsing clothes on a rack", "wearing a striped shirt", "sales clerk", "holding a folded sweater", "neatly arranged shelves"],
      modelAnswer: "This is a picture taken indoors at a bright clothing store. On the left side of the picture, a woman wearing a striped shirt is browsing clothes on a rack. On the right side, a sales clerk is standing and holding a folded sweater. In the background, I can see neatly displayed shelves and mannequins. Overall, the store looks very tidy and modern."
    },
    {
      id: "P2-06",
      subType: "p2_crowd_indoor",
      subTypeName: "다수 인물 (실내 공공장소)",
      title: "회의실 비즈니스 미팅",
      image: "assets/part2_meeting_office.jpg",
      sceneSummary: "기업 회의실에서 정장 차림의 직장인 4명이 노트북과 서류가 놓인 긴 테이블에 둘러앉아 있고, 한 남성이 화이트보드 옆에 서서 차트를 가리키며 발표 중임.",
      rabbitSkeleton: {
        place: "This is a picture taken in an office conference room.",
        people: "There are five businesspeople having a meeting.",
        main: "In the center, four people wearing business attire are sitting around a long table with laptops and documents. On the side, a man is standing next to a whiteboard and pointing at a chart.",
        details: "Everyone at the table is looking toward the presenter and paying attention. In the background, there are office windows.",
        closing: "Overall, they look very professional and engaged in the discussion."
      },
      keyVocab: ["conference room", "wearing business attire", "sitting around a long table", "pointing at a chart", "paying attention"],
      modelAnswer: "This is a picture taken in a modern conference room. There are five businesspeople having a meeting. Four people wearing formal attire are sitting around a long table with laptops and documents in front of them. Meanwhile, a man is standing next to a whiteboard and pointing at a bar chart while giving a presentation. Overall, everyone looks very professional and focused."
    },
    {
      id: "P2-07",
      subType: "p2_single_indoor",
      subTypeName: "1인 중심 (실내)",
      title: "레스토랑에서 서빙하는 웨이터와 가족",
      image: "assets/part2_restaurant_dining.jpg",
      sceneSummary: "밝은 캐주얼 레스토랑에서 검은 앞치마를 두른 웨이터가 테이블에 앉은 3인 가족에게 음식 접시를 서빙하고 있으며, 벽에 액자와 다른 테이블들이 보임.",
      rabbitSkeleton: {
        place: "This is a picture taken indoors at a casual restaurant.",
        people: "There are four people in this picture: a waiter and a family of three.",
        main: "In the middle of the picture, a waiter wearing a black apron is serving plates of food to a family sitting at a dining table.",
        details: "The family members are smiling and looking at the food. In the background, there are framed pictures on the wall and other dining tables.",
        closing: "Overall, they look happy and seem to be enjoying their meal."
      },
      keyVocab: ["wearing a black apron", "serving plates of food", "family of three", "framed pictures on the wall", "enjoying their meal"],
      modelAnswer: "This is a picture taken indoors at a bright restaurant. In the middle of the picture, a waiter wearing a black apron is standing and serving plates of food to a family of three seated at a table. The customers are smiling warmly. In the background, I can see framed pictures hanging on the wall and other dining tables. Overall, the restaurant looks cozy and welcoming."
    }
  ],

  // =========================================================================
  // PART 3: 듣고 질문에 답하기 (Respond to questions) - 12대 전 주제 x 3문항 = 36문항
  // =========================================================================
  part3: [
    {
      id: "P3-S01",
      topic: "쇼핑 (Shopping)",
      intro: "Imagine that a market research firm is conducting a survey about shopping habits. You have agreed to participate in a telephone interview.",
      questions: [
        {
          qNum: 5, speakTime: 15, subType: "p3_q5_freq", subTypeName: "Q5: 빈도 / 습관 / 수단",
          question: "How often do you shop online, and what kinds of items do you usually buy?",
          goldenIds: ["G06", "G11"],
          rabbitTip: "빈도(once or twice a week) + 품목 2개 + 만능문장(시간/돈 절약) 1개로 15초 완벽 컷!",
          modelAnswer: "I usually shop online about twice a week. I mostly buy clothes, groceries, and daily necessities because it's faster, so I can save a lot of time, and it's much cheaper."
        },
        {
          qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건",
          question: "What is the most important factor you consider when choosing an online store?",
          goldenIds: ["G07", "G19"],
          rabbitTip: "가장 중요한 요소 1개(price or customer reviews) 딱 찍고 시계토끼 만능문장 바로 연결!",
          modelAnswer: "The most important factor for me is customer reviews. I can easily check customer reviews and ratings before making a decision, and I also check if the price is very reasonable."
        },
        {
          qNum: 7, speakTime: 30, subType: "p3_q7_adv", subTypeName: "Q7: 장단점 / 이유 2가지",
          question: "What are the advantages of shopping online compared to visiting a physical store?",
          goldenIds: ["G08", "G13", "G27"],
          rabbitTip: "장점 2가지(시간 절약 + 가격 비교)에 스마트폰 접근성까지 붙이면 30초 거뜬!",
          modelAnswer: "There are two main advantages of online shopping. First of all, it's faster, so I can save a lot of time. I don't have to waste time commuting or waiting in long lines. Second, I can compare prices easily and find the best deal anytime and anywhere using my smartphone."
        }
      ]
    },
    {
      id: "P3-S02",
      topic: "여행 (Travel)",
      intro: "Imagine that a travel magazine is interviewing readers about their vacation preferences.",
      questions: [
        {
          qNum: 5, speakTime: 15, subType: "p3_q5_past", subTypeName: "Q5: 최근 경험 (과거 시제)",
          question: "When was the last time you went on a trip, and where did you go?",
          goldenIds: ["G02", "G25"],
          rabbitTip: "과거 시제(went, was) 주의! 시기 + 장소 + 간단한 소감(만능문장) 1개!",
          modelAnswer: "The last time I went on a trip was two months ago. I went to Jeju Island with my friends. It helped me recharge my batteries and created unforgettable memories."
        },
        {
          qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건",
          question: "How do you usually gather information when planning a trip?",
          goldenIds: ["G16", "G19"],
          rabbitTip: "수단(the Internet / smartphone) + 정보 습득 만능문장 G16, G19 직결!",
          modelAnswer: "I usually search on the Internet using my smartphone. I can get a lot of useful information anytime, anywhere, and easily check customer reviews and ratings for hotels and restaurants."
        },
        {
          qNum: 7, speakTime: 30, subType: "p3_q7_opinion", subTypeName: "Q7: 찬반 / 가정 / 추천",
          question: "Do you prefer traveling alone or traveling with family and friends? Why?",
          goldenIds: ["G21", "G25", "G01"],
          rabbitTip: "한쪽 명확히 선택(with family and friends) + 이유 2개(추억/관계 + 스트레스 해소)!",
          modelAnswer: "I definitely prefer traveling with my family and friends. First of all, it is more personal and helps build a closer relationship. Spending quality time with them creates unforgettable memories. Second, talking and laughing together relieves my stress. I'm stressed out these days, so I really need that."
        }
      ]
    },
    {
      id: "P3-S03",
      topic: "음식 / 외식 (Food & Dining)",
      intro: "Imagine that a local food blog is asking people about their dining habits.",
      questions: [
        {
          qNum: 5, speakTime: 15, subType: "p3_q5_freq", subTypeName: "Q5: 빈도 / 습관 / 수단",
          question: "How often do you eat out at restaurants, and who do you usually go with?",
          goldenIds: ["G01", "G25"],
          rabbitTip: "빈도 + 함께 가는 사람 + 짧은 이유 1문장!",
          modelAnswer: "I usually eat out about twice a week, mostly on weekends. I usually go with my friends or coworkers because eating delicious food together relieves my stress."
        },
        {
          qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건",
          question: "What kind of restaurant do you prefer to visit on a special occasion?",
          goldenIds: ["G07", "G44"],
          rabbitTip: "식당 종류(an Italian restaurant / a quiet restaurant) + 분위기/가격 만능문장!",
          modelAnswer: "On a special occasion, I prefer visiting a cozy Italian restaurant. The atmosphere is very lively and welcoming, which puts me in a good mood, and the price is reasonable compared to the quality."
        },
        {
          qNum: 7, speakTime: 30, subType: "p3_q7_adv", subTypeName: "Q7: 장단점 / 이유 2가지",
          question: "What are the benefits of cooking at home instead of ordering food delivery?",
          goldenIds: ["G06", "G31", "G33"],
          rabbitTip: "집밥 치트키 조합 = 비용 절약(G06) + 건강한 식재료(G31, G33)!",
          modelAnswer: "Cooking at home has two great benefits. First of all, it's much cheaper, so I can save a lot of money compared to ordering delivery every day. Second, it is really good for my physical health because I can choose fresh, healthy ingredients and avoid junk food."
        }
      ]
    },
    {
      id: "P3-S04",
      topic: "기술 / 스마트폰 (Technology)",
      intro: "Imagine that a technology company is conducting a survey about how people use smartphones.",
      questions: [
        {
          qNum: 5, speakTime: 15, subType: "p3_q5_freq", subTypeName: "Q5: 빈도 / 습관 / 수단",
          question: "What do you use your smartphone for the most during the day?",
          goldenIds: ["G16", "G41"],
          rabbitTip: "가장 많이 쓰는 기능 2개(checking news, messaging) + 일상 만능문장 G41!",
          modelAnswer: "I mostly use my smartphone for messaging friends and checking the news. It's part of my daily routine, so I can't imagine my day without it."
        },
        {
          qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건",
          question: "When buying a new electronic device, where do you usually get recommendations?",
          goldenIds: ["G16", "G17"],
          rabbitTip: "인터넷 리뷰 or 친구 추천 중 하나 선택 후 G16/G17 대입!",
          modelAnswer: "I usually get recommendations from my friends and online tech reviews. I can get a lot of useful information and honest advice from my friends before buying anything."
        },
        {
          qNum: 7, speakTime: 30, subType: "p3_q7_opinion", subTypeName: "Q7: 찬반 / 가정 / 추천",
          question: "Do you think smartphones have made our lives more convenient? Why or why not?",
          goldenIds: ["G11", "G16", "G27"],
          rabbitTip: "당연히 Yes! 시간 절약(G11) + 언제 어디서나 정보 습득(G16, G27)!",
          modelAnswer: "Yes, I definitely think smartphones have made our lives much more convenient. First of all, I can get a lot of useful information on the Internet anytime, anywhere. Second, I can do banking, shopping, and navigation on my phone, so it's faster and I can save a lot of time."
        }
      ]
    },
    {
      id: "P3-S05",
      topic: "직장 / 업무 (Work & Office)",
      intro: "Imagine that a career website is interviewing professionals about workplace culture.",
      questions: [
        {
          qNum: 5, speakTime: 15, subType: "p3_q5_freq", subTypeName: "Q5: 빈도 / 습관 / 수단",
          question: "How do you usually communicate with your coworkers or classmates during the week?",
          goldenIds: ["G11", "G22"],
          rabbitTip: "소통 수단(face-to-face or messaging apps) + 이유 1개!",
          modelAnswer: "I usually communicate with my coworkers through messaging apps and short face-to-face meetings. Messaging is faster so I can save time, and talking in person causes less misunderstanding."
        },
        {
          qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건",
          question: "What kind of workspace helps you concentrate the best?",
          goldenIds: ["G03", "G43"],
          rabbitTip: "조용한 공간(a quiet office / my home desk) + 집중 만능문장 G43!",
          modelAnswer: "I concentrate best in a quiet, clean workspace with natural light. I feel much more comfortable and relaxed there, so I can focus much better without any distractions."
        },
        {
          qNum: 7, speakTime: 30, subType: "p3_q7_opinion", subTypeName: "Q7: 찬반 / 가정 / 추천",
          question: "Would you prefer to work from home or work in an office? Give reasons.",
          goldenIds: ["G13", "G01", "G30"],
          rabbitTip: "재택근무 선택 시: 통근 시간 절약(G13) + 스트레스 해소/유연성(G01, G30)!",
          modelAnswer: "I would prefer to work from home for two reasons. First, I don't have to waste time commuting or getting stuck in traffic, so I can save a lot of time every day. Second, I feel much more comfortable at home, which relieves my stress and lets me focus better."
        }
      ]
    },
    {
      id: "P3-S06",
      topic: "여가 / 취미 (Leisure & Hobbies)",
      intro: "Imagine that a lifestyle magazine is asking readers about how they spend their free time.",
      questions: [
        {
          qNum: 5, speakTime: 15, subType: "p3_q5_freq", subTypeName: "Q5: 빈도 / 습관 / 수단",
          question: "What do you usually do to relax on weekends?",
          goldenIds: ["G01", "G42"],
          rabbitTip: "주말 활동(watching movies / going to a park) + G42, G01!",
          modelAnswer: "On weekends, I usually watch movies or take a walk in a nearby park. It's my favorite thing to do in my free time because it relieves my stress."
        },
        {
          qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건",
          question: "Are there any new hobbies you would like to try in the future?",
          goldenIds: ["G39", "G24"],
          rabbitTip: "배우고 싶은 취미(photography / cooking) + 새로운 경험/인맥 만능문장!",
          modelAnswer: "I would really like to try photography. Trying new things helps me discover my hidden talents and interests, and I can meet new people who share similar interests."
        },
        {
          qNum: 7, speakTime: 30, subType: "p3_q7_adv", subTypeName: "Q7: 장단점 / 이유 2가지",
          question: "Why is it important for busy adults to have a hobby?",
          goldenIds: ["G01", "G02", "G04"],
          rabbitTip: "스트레스 해소(G01) + 재충전/일상 탈출(G02, G04) 3단 콤보!",
          modelAnswer: "Having a hobby is very important for busy adults. First of all, it relieves my stress. Many people are stressed out from work these days, so they really need an outlet. Second, it helps people recharge their batteries and take a break from their busy daily routine."
        }
      ]
    },
    {
      id: "P3-S07",
      topic: "교통 (Transportation)",
      intro: "Imagine that the city transportation department is conducting a survey among local residents.",
      questions: [
        {
          qNum: 5, speakTime: 15, subType: "p3_q5_freq", subTypeName: "Q5: 빈도 / 습관 / 수단",
          question: "What type of transportation do you use most often to commute?",
          goldenIds: ["G11", "G26"],
          rabbitTip: "대중교통(the subway) + 집 근처 접근성(G26) + 시간 절약(G11)!",
          modelAnswer: "I use the subway most often to commute. The subway station is very close to my home, so it's very convenient and faster than driving in heavy traffic."
        },
        {
          qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건",
          question: "What is the biggest inconvenience you experience when using public transportation?",
          goldenIds: ["G01", "G13"],
          rabbitTip: "불편한 점(crowded during rush hour) + 스트레스/시간 언급!",
          modelAnswer: "The biggest inconvenience is that buses and subways are extremely crowded during rush hour. Standing in a packed train for a long time makes me feel tired and stressed out."
        },
        {
          qNum: 7, speakTime: 30, subType: "p3_q7_adv", subTypeName: "Q7: 장단점 / 이유 2가지",
          question: "What are the advantages of using public transportation instead of driving a car?",
          goldenIds: ["G06", "G11", "G14"],
          rabbitTip: "비용 절약(G06) + 이동 중 시간 활용(G14)!",
          modelAnswer: "Using public transportation has two major advantages. First, it's much cheaper than buying gas and paying for parking, so I can save a lot of money. Second, I can use my commute time more productively by reading books or checking emails on my smartphone."
        }
      ]
    },
    {
      id: "P3-S08",
      topic: "건강 / 운동 (Health & Exercise)",
      intro: "Imagine that a health clinic is interviewing residents about exercise and wellness.",
      questions: [
        {
          qNum: 5, speakTime: 15, subType: "p3_q5_freq", subTypeName: "Q5: 빈도 / 습관 / 수단",
          question: "How often do you exercise, and what kind of exercise do you do?",
          goldenIds: ["G31", "G32"],
          rabbitTip: "빈도(three times a week) + 운동 종목(jogging / gym) + 건강 만능문장!",
          modelAnswer: "I exercise about three times a week. I usually go jogging in the park or work out at a local gym because it helps me stay in shape and boosts my energy levels."
        },
        {
          qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건",
          question: "Do you prefer exercising indoors at a gym or outdoors in a park?",
          goldenIds: ["G34", "G06"],
          rabbitTip: "야외 공원 선택 시: 신선한 공기(G34) + 무료/비용 절약(G06)!",
          modelAnswer: "I prefer exercising outdoors in a park. Spending time outdoors in fresh air makes me feel much healthier, and it's completely free so I can save money."
        },
        {
          qNum: 7, speakTime: 30, subType: "p3_q7_opinion", subTypeName: "Q7: 찬반 / 가정 / 추천",
          question: "Would you be interested in joining a group fitness class? Why or why not?",
          goldenIds: ["G24", "G01", "G31"],
          rabbitTip: "Yes! 새로운 사람/동기부여(G24) + 스트레스 해소 & 건강(G01, G31)!",
          modelAnswer: "Yes, I would love to join a group fitness class. First of all, I can meet new people who share similar interests, which makes exercising much more fun and motivating. Second, working out regularly relieves my stress and is really good for both my physical and mental health."
        }
      ]
    },
    {
      id: "P3-S09",
      topic: "교육 / 독서 (Education & Reading)",
      intro: "Imagine that a local library is conducting a survey about reading and learning habits.",
      questions: [
        {
          qNum: 5, speakTime: 15, subType: "p3_q5_past", subTypeName: "Q5: 최근 경험 (과거 시제)",
          question: "When was the last time you read a book, and what was it about?",
          goldenIds: ["G36", "G16"],
          rabbitTip: "과거 시제(read / 발음 red, was)! 책 종류 + 시야 확장(G36)!",
          modelAnswer: "The last time I read a book was last week. It was a self-development book about time management. It gave me a lot of useful information and broadened my horizons."
        },
        {
          qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건",
          question: "Do you prefer reading paper books or e-books on a digital device?",
          goldenIds: ["G27", "G06"],
          rabbitTip: "전자책(e-books) 선택 시: 스마트폰 언제 어디서나(G27) + 저렴(G06)!",
          modelAnswer: "I prefer reading e-books on my tablet or smartphone. I can read them anytime and anywhere without carrying heavy books, and e-books are usually cheaper."
        },
        {
          qNum: 7, speakTime: 30, subType: "p3_q7_adv", subTypeName: "Q7: 장단점 / 이유 2가지",
          question: "What are the advantages of taking online courses compared to traditional classroom classes?",
          goldenIds: ["G13", "G30", "G06"],
          rabbitTip: "온라인 강의 3대 치트키: 통근 시간 절약(G13) + 유연한 스케줄(G30) + 저렴(G06)!",
          modelAnswer: "Online courses have great advantages. First of all, they offer flexible scheduling, so I can study at my own pace anytime and anywhere. Second, I don't have to waste time commuting to a campus, and online classes are usually much cheaper, so I can save both time and money."
        }
      ]
    },
    {
      id: "P3-S10",
      topic: "주거 / 동네 (Housing & Neighborhood)",
      intro: "Imagine that a real estate agency is asking residents about their neighborhoods.",
      questions: [
        {
          qNum: 5, speakTime: 15, subType: "p3_q5_freq", subTypeName: "Q5: 빈도 / 습관 / 수단",
          question: "What do you like most about the neighborhood where you currently live?",
          goldenIds: ["G26", "G28"],
          rabbitTip: "접근성/편의시설(G26) + 다양한 옵션(G28)!",
          modelAnswer: "What I like most is that my neighborhood is very convenient and accessible. There are many grocery stores, cafes, and a subway station within walking distance from my home."
        },
        {
          qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건",
          question: "If you could add one new facility to your neighborhood, what would it be?",
          goldenIds: ["G01", "G34"],
          rabbitTip: "큰 공원(a large park) 추천! 야외 건강(G34) + 스트레스 해소(G01)!",
          modelAnswer: "I would love to add a large public park to my neighborhood. Spending time outdoors in fresh air makes me feel much healthier and helps relieve my stress after work."
        },
        {
          qNum: 7, speakTime: 30, subType: "p3_q7_opinion", subTypeName: "Q7: 찬반 / 가정 / 추천",
          question: "Would you rather live in a big city or a quiet small town? Explain your preference.",
          goldenIds: ["G26", "G28", "G44"],
          rabbitTip: "대도시 선택 시: 편리함/접근성(G26) + 다양한 문화/일자리 옵션(G28) + 활기(G44)!",
          modelAnswer: "I would rather live in a big city for two reasons. First, there is a wide variety of options to choose from, including great restaurants, hospitals, and job opportunities. Second, public transportation is very convenient and accessible, so I can save a lot of time getting around."
        }
      ]
    },
    {
      id: "P3-S11",
      topic: "미디어 / 뉴스 (Media & News)",
      intro: "Imagine that a broadcasting network is surveying people about how they follow the news.",
      questions: [
        {
          qNum: 5, speakTime: 15, subType: "p3_q5_freq", subTypeName: "Q5: 빈도 / 습관 / 수단",
          question: "How do you usually keep up with current events and daily news?",
          goldenIds: ["G16", "G20"],
          rabbitTip: "스마트폰 뉴스 앱 + 최신 트렌드 파악(G20)!",
          modelAnswer: "I usually read news articles on my smartphone every morning. I can get useful information anytime, anywhere, and it keeps me updated with the latest news and current trends."
        },
        {
          qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건",
          question: "What type of news topics are you most interested in reading or watching?",
          goldenIds: ["G20", "G47"],
          rabbitTip: "관심 분야(technology and economy) + 커리어/트렌드 연결(G20, G47)!",
          modelAnswer: "I'm most interested in technology and business news. Following those topics keeps me updated with current trends and helps me prepare for my future career."
        },
        {
          qNum: 7, speakTime: 30, subType: "p3_q7_opinion", subTypeName: "Q7: 찬반 / 가정 / 추천",
          question: "Do you prefer getting news from social media or from traditional news websites? Why?",
          goldenIds: ["G18", "G16"],
          rabbitTip: "전통 뉴스 사이트 선택 시: 신뢰성 만능문장(G18) 필수!",
          modelAnswer: "I prefer getting news from traditional news websites. First of all, they are more reliable, so the information is much more trustworthy than rumors on social media. Second, they provide detailed, well-organized articles that help me understand complex issues more accurately."
        }
      ]
    },
    {
      id: "P3-S12",
      topic: "행사 / 축제 (Events & Festivals)",
      intro: "Imagine that your city's cultural committee is asking citizens about local events and festivals.",
      questions: [
        {
          qNum: 5, speakTime: 15, subType: "p3_q5_past", subTypeName: "Q5: 최근 경험 (과거 시제)",
          question: "When was the last time you attended a local festival or concert?",
          goldenIds: ["G44", "G25"],
          rabbitTip: "과거 시제(attended, was) + 활기찬 분위기(G44) + 추억(G25)!",
          modelAnswer: "The last time I attended a local festival was last autumn. I went to a music and food festival with my friends. The atmosphere was very lively and welcoming, and we made great memories."
        },
        {
          qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건",
          question: "How do you usually hear about upcoming events in your city?",
          goldenIds: ["G16", "G17"],
          rabbitTip: "SNS/인터넷(G16) + 친구 추천(G17)!",
          modelAnswer: "I usually hear about upcoming events on social media or from my friends. I can get a lot of useful information on the Internet anytime, anywhere."
        },
        {
          qNum: 7, speakTime: 30, subType: "p3_q7_adv", subTypeName: "Q7: 장단점 / 이유 2가지",
          question: "What are the benefits of hosting cultural festivals in a local community?",
          goldenIds: ["G24", "G38", "G04"],
          rabbitTip: "문화 학습(G38) + 지역 교류/인맥(G24) + 일상 탈출(G04)!",
          modelAnswer: "Hosting cultural festivals brings many benefits to a community. First of all, people can learn about different cultures, traditions, and food, which broadens their horizons. Second, it gives residents a chance to take a break from their busy daily routine and meet new people in their neighborhood."
        }
      ]
    }
  ],

  // =========================================================================
  // PART 4: 제공된 정보로 답하기 (Respond using information) - 6대 표 유형 전체 커버
  // =========================================================================
  part4: [
    {
      id: "P4-S01",
      subType: "p4_conference",
      subTypeName: "컨퍼런스 / 워크숍 일정표",
      title: "2026 Digital Marketing Conference",
      subtitle: "Friday, October 16 | Grand Convention Center, Hall B | Registration Fee: $85 (includes lunch)",
      columns: ["Time", "Session Title", "Speaker", "Room"],
      rows: [
        ["9:00 AM - 10:00 AM", "Opening Keynote: Future of AI Marketing", "Dr. Hannah Lee", "Main Hall"],
        ["10:15 AM - 11:30 AM", "Social Media Growth Strategies", "Mark Evans", "Room 201"],
        ["11:30 AM - 12:45 PM", "Networking Lunch (Complimentary)", "All Attendees", "Garden Terrace"],
        ["1:00 PM - 2:15 PM", "Data Analytics for Beginners *", "Dr. Hannah Lee", "Room 204"],
        ["2:30 PM - 3:45 PM", "Brand Storytelling Workshop", "Sophia Chen", "Room 201"],
        ["4:00 PM - 5:00 PM", "Closing Panel Q&A", "All Speakers", "Main Hall"]
      ],
      footnote: "* Note: 'Data Analytics for Beginners' has been moved to Room 305 due to high registration.",
      questions: [
        {
          qNum: 8, speakTime: 15, qType: "단순 정보 확인",
          question: "When and where is the Digital Marketing Conference being held, and how much is the registration fee?",
          rabbitTip: "전치사 공식! on Friday, October 16 / at Grand Convention Center, Hall B / $85.",
          modelAnswer: "The Digital Marketing Conference will be held on Friday, October 16, at Grand Convention Center in Hall B. The registration fee is 85 dollars, which includes lunch."
        },
        {
          qNum: 9, speakTime: 15, qType: "오답 정정 / 변경 확인",
          question: "I heard that 'Data Analytics for Beginners' is taking place in Room 204. Is that correct?",
          rabbitTip: "킬러 문항! 별표(*) 주석 확인! 'Actually, there has been a change.'로 먼저 끊고 Room 305로 정정!",
          modelAnswer: "Actually, there has been a change. 'Data Analytics for Beginners' is no longer in Room 204. It has been moved to Room 305 due to high registration."
        },
        {
          qNum: 10, speakTime: 30, qType: "2개 이상 복수 나열 (2회 재생)",
          question: "Could you give me all the details about the sessions that will be led by Dr. Hannah Lee?",
          rabbitTip: "Dr. Hannah Lee가 2개 세션 진행! 'There are two sessions led by Dr. Hannah Lee. First, ... Second, ...' (변경된 Room 305 반영!)",
          modelAnswer: "Sure. There are two sessions led by Dr. Hannah Lee. First, from 9:00 a.m. to 10:00 a.m., she will give the Opening Keynote titled 'Future of AI Marketing' in the Main Hall. Second, from 1:00 p.m. to 2:15 p.m., she will lead 'Data Analytics for Beginners,' which has been moved to Room 305."
        }
      ]
    },
    {
      id: "P4-S02",
      subType: "p4_itinerary",
      subTypeName: "출장 / 투어 일정표",
      title: "Executive Business Trip Itinerary - Seattle",
      subtitle: "Traveler: David Park | Date: Tuesday, November 10 | Hotel: Harbor View Hotel",
      columns: ["Time", "Activity / Event", "Location", "Contact / Note"],
      rows: [
        ["8:30 AM", "Flight Arrival (SkyJet #214)", "Seattle Airport, Terminal A", "Driver pickup at Gate 3"],
        ["10:30 AM - 12:00 PM", "Client Meeting: Apex Solutions", "Downtown Office, Floor 12", "Mr. Robert Kim"],
        ["12:30 PM - 1:45 PM", "Business Lunch", "Blue Ocean Grill", "Hosted by Apex Solutions"],
        ["2:30 PM - 4:00 PM", "Warehouse Site Inspection", "South Industrial Park", "Ms. Linda Cho"],
        ["4:30 PM - 5:30 PM", "Team Wrap-up Meeting *", "Harbor View Hotel, Room 4B", "Sales Team"],
        ["7:00 PM", "Welcome Dinner", "Emerald Bistro", "Reservation under Park"]
      ],
      footnote: "* Update: The Team Wrap-up Meeting at 4:30 PM has been canceled. Free time until dinner.",
      questions: [
        {
          qNum: 8, speakTime: 15, qType: "단순 정보 확인",
          question: "What time does David's flight arrive, and where will the driver pick him up?",
          rabbitTip: "시각 at 8:30 a.m. / 장소 at Seattle Airport, Terminal A, Gate 3.",
          modelAnswer: "David's flight, SkyJet 214, arrives at 8:30 a.m. at Seattle Airport, Terminal A. The driver will pick him up at Gate 3."
        },
        {
          qNum: 9, speakTime: 15, qType: "오답 정정 / 변경 확인",
          question: "I believe David has a Team Wrap-up Meeting at 4:30 p.m. Is that still on the schedule?",
          rabbitTip: "취소된 일정! 'Actually, there has been a change. The Team Wrap-up Meeting has been canceled.'",
          modelAnswer: "No, actually, there has been a change. The Team Wrap-up Meeting scheduled for 4:30 p.m. has been canceled, so he will have free time until dinner."
        },
        {
          qNum: 10, speakTime: 30, qType: "2개 이상 복수 나열 (2회 재생)",
          question: "Can you tell me about all the meals scheduled during David's trip on Tuesday?",
          rabbitTip: "식사 일정 2개(Business Lunch, Welcome Dinner)! 시간·장소·비고까지 꼼꼼히 나열!",
          modelAnswer: "Certainly. There are two meals scheduled on Tuesday. First, there is a Business Lunch from 12:30 p.m. to 1:45 p.m. at Blue Ocean Grill, hosted by Apex Solutions. Second, there is a Welcome Dinner at 7:00 p.m. at Emerald Bistro, and the reservation is under Park."
        }
      ]
    },
    {
      id: "P4-S03",
      subType: "p4_interview",
      subTypeName: "면접 / 채용 일정표",
      title: "Product Designer Job Interview Schedule",
      subtitle: "Date: Wednesday, April 8 | Location: Innovation Building, 5th Floor | Interviewer: Ms. Rachel Yoon",
      columns: ["Time", "Candidate Name", "Position", "Room"],
      rows: [
        ["9:30 AM - 10:15 AM", "Daniel Morris", "Senior UX Designer", "Conference Room A"],
        ["10:30 AM - 11:15 AM", "Grace Lin", "UI Designer", "Conference Room A"],
        ["1:30 PM - 2:15 PM", "Kevin Patel *", "Senior UX Designer", "Conference Room B"],
        ["2:30 PM - 3:15 PM", "Emily Brooks", "Product Researcher", "Conference Room B"],
        ["3:30 PM - 4:15 PM", "Lucas Meyer", "UI Designer", "Conference Room A"]
      ],
      footnote: "* Note: Kevin Patel requested to reschedule his interview to Thursday, April 9 at 10:00 AM.",
      questions: [
        {
          qNum: 8, speakTime: 15, qType: "단순 정보 확인",
          question: "Who is conducting the interviews, and on which floor will they take place?",
          rabbitTip: "상단 부제목에서 담당자와 층수 확인! Ms. Rachel Yoon / on the 5th floor.",
          modelAnswer: "Ms. Rachel Yoon is conducting all the interviews. They will take place on the 5th floor of the Innovation Building."
        },
        {
          qNum: 9, speakTime: 15, qType: "오답 정정 / 변경 확인",
          question: "Is Kevin Patel scheduled to have his interview on Wednesday afternoon at 1:30 p.m.?",
          rabbitTip: "날짜·시간 변경 정정! 'Actually, there has been a change. He rescheduled his interview to Thursday, April 9 at 10:00 a.m.'",
          modelAnswer: "Actually, there has been a change. Kevin Patel requested to reschedule his interview. It will now take place on Thursday, April 9, at 10:00 a.m."
        },
        {
          qNum: 10, speakTime: 30, qType: "2개 이상 복수 나열 (2회 재생)",
          question: "Could you tell me about all the candidates applying for the UI Designer position?",
          rabbitTip: "UI Designer 지원자 2명(Grace Lin, Lucas Meyer)! 시간과 회의실까지 정확히 나열!",
          modelAnswer: "Sure. There are two candidates applying for the UI Designer position. First, Grace Lin has her interview from 10:30 a.m. to 11:15 a.m. in Conference Room A. Second, Lucas Meyer is scheduled from 3:30 p.m. to 4:15 p.m., also in Conference Room A."
        }
      ]
    },
    {
      id: "P4-S04",
      subType: "p4_class",
      subTypeName: "수업 / 강좌 시간표",
      title: "Maple Community Center - Spring Classes",
      subtitle: "Term: May 4 – June 26 | Registration Deadline: April 30 | 10% Discount for Local Residents",
      columns: ["Class Name", "Day & Time", "Instructor", "Fee"],
      rows: [
        ["Beginner Photography", "Mondays, 6:30 PM - 8:00 PM", "Tom Carter", "$90"],
        ["Watercolor Painting *", "Tuesdays, 7:00 PM - 8:30 PM", "Anna Bell", "$110"],
        ["Conversational Spanish", "Wednesdays, 6:00 PM - 7:30 PM", "Carlos Diaz", "$100"],
        ["Digital Illustration", "Thursdays, 6:30 PM - 8:00 PM", "Anna Bell", "$120"],
        ["Weekend Yoga", "Saturdays, 9:00 AM - 10:30 AM", "Maya Singh", "$75"]
      ],
      footnote: "* Notice: Watercolor Painting is currently FULL. A waiting list is available at the front desk.",
      questions: [
        {
          qNum: 8, speakTime: 15, qType: "단순 정보 확인",
          question: "When is the registration deadline for the spring classes, and is there any discount available?",
          rabbitTip: "마감일 on April 30 + 지역 주민 10% 할인 안내!",
          modelAnswer: "The registration deadline is April 30. Also, there is a 10 percent discount available for local residents."
        },
        {
          qNum: 9, speakTime: 15, qType: "오답 정정 / 변경 확인",
          question: "I'd like to sign up for the Watercolor Painting class on Tuesdays. Are there still spots open?",
          rabbitTip: "정원 마감 정정! 'I'm afraid Watercolor Painting is currently full. However, a waiting list is available...'",
          modelAnswer: "I'm afraid you can't register right now because Watercolor Painting is currently full. However, you can sign up for the waiting list at the front desk."
        },
        {
          qNum: 10, speakTime: 30, qType: "2개 이상 복수 나열 (2회 재생)",
          question: "I'm interested in taking classes taught by Anna Bell. Could you tell me about all of her classes?",
          rabbitTip: "Anna Bell 강좌 2개(Watercolor Painting - 마감 주의!, Digital Illustration) 모두 상세 안내!",
          modelAnswer: "Sure. Anna Bell teaches two classes this spring. First, she teaches Watercolor Painting on Tuesdays from 7:00 p.m. to 8:30 p.m. for 110 dollars, though please note it is currently full. Second, she teaches Digital Illustration on Thursdays from 6:30 p.m. to 8:00 p.m., and the fee is 120 dollars."
        }
      ]
    },
    {
      id: "P4-S05",
      subType: "p4_event",
      subTypeName: "행사 / 축제 프로그램표",
      title: "Riverside Summer Music & Food Festival",
      subtitle: "Saturday, July 18 | Riverside Park | Admission: Free (VIP Seating: $25)",
      columns: ["Time", "Event", "Stage / Area", "Details"],
      rows: [
        ["11:00 AM - 1:00 PM", "Local Food Truck Fair", "West Lawn", "Over 20 local vendors"],
        ["1:30 PM - 2:45 PM", "Acoustic Jazz Quartet", "Main Stage", "Live performance"],
        ["3:00 PM - 4:00 PM", "Kids' Art & Face Painting", "Family Zone", "Free materials provided"],
        ["4:30 PM - 6:00 PM", "Cooking Demonstration *", "West Lawn", "Chef Marco Rossi"],
        ["7:00 PM - 9:00 PM", "Evening Rock Concert", "Main Stage", "Headliner: The Blue Waves"]
      ],
      footnote: "* Note: In case of rain, the Cooking Demonstration will be moved indoors to the Park Pavilion.",
      questions: [
        {
          qNum: 8, speakTime: 15, qType: "단순 정보 확인",
          question: "When is the Riverside Festival taking place, and how much does admission cost?",
          rabbitTip: "on Saturday, July 18 / Admission is free (VIP seating is $25).",
          modelAnswer: "The festival is taking place on Saturday, July 18, at Riverside Park. General admission is free, and VIP seating costs 25 dollars."
        },
        {
          qNum: 9, speakTime: 15, qType: "오답 정정 / 변경 확인",
          question: "If it rains on Saturday, will the Cooking Demonstration be canceled?",
          rabbitTip: "취소가 아니라 실내 이동! 'Actually, it won't be canceled. In case of rain, it will be moved indoors to the Park Pavilion.'",
          modelAnswer: "Actually, it won't be canceled. In case of rain, the Cooking Demonstration by Chef Marco Rossi will be moved indoors to the Park Pavilion."
        },
        {
          qNum: 10, speakTime: 30, qType: "2개 이상 복수 나열 (2회 재생)",
          question: "Could you give me all the details about the events happening on the Main Stage?",
          rabbitTip: "Main Stage 행사 2개(Acoustic Jazz Quartet, Evening Rock Concert) 시간·내용 나열!",
          modelAnswer: "Of course. There are two events happening on the Main Stage. First, from 1:30 p.m. to 2:45 p.m., there is a live performance by the Acoustic Jazz Quartet. Second, from 7:00 p.m. to 9:00 p.m., there is the Evening Rock Concert featuring the headliner, The Blue Waves."
        }
      ]
    },
    {
      id: "P4-S06",
      subType: "p4_resume",
      subTypeName: "이력서 / 지원자 경력표",
      title: "Applicant Profile: Minji Seo",
      subtitle: "Applying for: Operations Manager | Education: B.A. in Business Administration, Seoul University (2018)",
      columns: ["Period", "Position", "Company", "Key Achievement"],
      rows: [
        ["2018 - 2020", "Junior Project Coordinator", "TechWave Corp.", "Managed 12 client accounts"],
        ["2020 - 2023", "Operations Specialist", "Global Logistics Inc.", "Reduced delivery costs by 18%"],
        ["2023 - Present", "Senior Operations Lead", "Nova Retail Group", "Led a team of 15 staff members"],
        ["2022 (Award)", "Employee of the Year", "Global Logistics Inc.", "Excellence in process efficiency"],
        ["Certifications", "PMP Certified (2021) *", "Project Management Inst.", "Valid through 2027"]
      ],
      footnote: "* Additional Skill: Fluent in Korean, English, and Japanese.",
      questions: [
        {
          qNum: 8, speakTime: 15, qType: "단순 정보 확인",
          question: "Which university did Minji Seo graduate from, and what was her major?",
          rabbitTip: "과거 시제(graduated, was)! Seoul University / Business Administration (in 2018).",
          modelAnswer: "Minji Seo graduated from Seoul University in 2018 with a Bachelor's degree in Business Administration."
        },
        {
          qNum: 9, speakTime: 15, qType: "오답 정정 / 변경 확인",
          question: "I heard she worked at Global Logistics Inc. as a Senior Operations Lead. Is that right?",
          rabbitTip: "직책/회사 혼동 오답 정정! 'Actually, you have the wrong information. At Global Logistics Inc., she worked as an Operations Specialist...'",
          modelAnswer: "Actually, you have the wrong information. At Global Logistics Inc., she worked as an Operations Specialist from 2020 to 2023. She currently works as a Senior Operations Lead at Nova Retail Group."
        },
        {
          qNum: 10, speakTime: 30, qType: "2개 이상 복수 나열 (2회 재생)",
          question: "Could you tell me about all of her awards, certifications, and language skills?",
          rabbitTip: "수상(2022 Employee of the Year) + 자격증(PMP 2021~2027) + 언어(별표 주석!) 3가지 빠짐없이 나열!",
          modelAnswer: "Sure. First, in 2022, she won the Employee of the Year award at Global Logistics Inc. for excellence in process efficiency. Second, she earned her PMP certification in 2021, which is valid through 2027. Finally, she is fluent in three languages: Korean, English, and Japanese."
        }
      ]
    }
  ],

  // =========================================================================
  // PART 5: 의견 제시하기 (Express an opinion) - 4대 세부유형 x 4문항 = 16문항
  // =========================================================================
  part5: [
    // --- 찬반형 (Agree / Disagree) ---
    {
      id: "P5-01",
      subType: "p5_agree",
      subTypeName: "찬반형 (Agree / Disagree)",
      question: "Do you agree or disagree with the following statement? Working from home makes employees more productive than working in an office. Use specific reasons and examples to support your opinion.",
      recommendedStance: "Agree (동의 — 통근 시간 절약 + 집중/스트레스 해소)",
      goldenIds: ["G13", "G12", "G01", "G43"],
      rabbitOutline: {
        intro: "I completely agree with the statement that working from home makes employees more productive.",
        body1: "First of all, employees don't have to waste time commuting, so they can save time and energy. (예시: 출퇴근 2시간 절약해서 업무에 집중)",
        body2: "Second, people feel more comfortable at home without office distractions, which relieves stress and boosts productivity.",
        conclusion: "For these reasons, I strongly believe remote work increases employee productivity."
      },
      modelAnswer: "I completely agree with the statement that working from home makes employees more productive. Let me explain why I think this way. First of all, employees don't waste time commuting, so they can save time and focus better. From my experience, when I worked from home last year, I was able to finish my tasks faster and felt much less stressed. Second, according to a recent news report, experts say that remote work boosts employee motivation and overall productivity. Therefore, for these reasons, I strongly believe working from home makes employees more productive."
    },
    {
      id: "P5-02",
      subType: "p5_agree",
      subTypeName: "찬반형 (Agree / Disagree)",
      question: "Do you agree or disagree with the following statement? Learning from real-world experience is more valuable than learning from books. Explain your answer with specific reasons and examples.",
      recommendedStance: "Agree (동의 — 실무 경험 + 문제해결/기억)",
      goldenIds: ["G37", "G36", "G40", "G47"],
      rabbitOutline: {
        intro: "I completely agree with the statement that learning from real-world experience is more valuable than learning from books.",
        body1: "First of all, it gives valuable hands-on experience that you can't learn from books. (예시: 인턴십/아르바이트로 실무 습득)",
        body2: "Second, learning from real mistakes makes people stronger and develops essential career skills.",
        conclusion: "Therefore, I strongly believe real-world experience is more valuable."
      },
      modelAnswer: "I completely agree with the statement that learning from real-world experience is more valuable than learning from books. First of all, real-world experience gives us valuable hands-on skills that we simply cannot learn from textbooks. For example, when I did an internship at a company, I learned how to communicate with clients and solve unexpected problems much faster than I did in college classes. Second, learning from real mistakes makes us stronger and more prepared for the future. It broadens our horizons and helps develop essential skills for our careers. For these reasons, I strongly believe real-world experience is more valuable."
    },
    {
      id: "P5-03",
      subType: "p5_agree",
      subTypeName: "찬반형 (Agree / Disagree)",
      question: "Do you agree or disagree with the following statement? People today rely too much on their smartphones in daily life. Support your opinion with reasons and examples.",
      recommendedStance: "Agree (동의 — 대면 소통 감소 + 집중력/건강 저하)",
      goldenIds: ["G21", "G22", "G31", "G43"],
      rabbitOutline: {
        intro: "I completely agree with the statement that people rely too much on their smartphones.",
        body1: "First of all, it reduces face-to-face communication, which is important for building close relationships. (예시: 식당에서 친구와 대화 대신 폰만 봄)",
        body2: "Second, using smartphones too much is bad for physical health and creates distractions.",
        conclusion: "For these reasons, I believe people depend too heavily on smartphones today."
      },
      modelAnswer: "I completely agree with the statement that people today rely too much on their smartphones. First of all, relying too much on smartphones reduces face-to-face communication. For example, even when friends meet at a cafe, many people keep looking at their screens instead of talking. Face-to-face communication builds closer relationships and causes less misunderstanding. Second of all, using smartphones all day is bad for our physical and mental health, and constant notifications make it hard to focus without distractions. For these reasons, I strongly believe people depend too much on their smartphones."
    },
    {
      id: "P5-04",
      subType: "p5_agree",
      subTypeName: "찬반형 (Agree / Disagree)",
      question: "Do you agree or disagree with the following statement? Companies should invest more money in employee wellness programs such as gym memberships and mental health support.",
      recommendedStance: "Agree (동의 — 건강/스트레스 해소 + 업무 생산성/근속 향상)",
      goldenIds: ["G31", "G01", "G46", "G49"],
      rabbitOutline: {
        intro: "I completely agree that companies should invest more in employee wellness programs.",
        body1: "First of all, these programs relieve stress and improve physical and mental health. (예시: 사내 헬스/상담으로 번아웃 방지)",
        body2: "Second, a positive work environment boosts employee morale, increases productivity, and helps employees stay longer.",
        conclusion: "Therefore, investing in wellness programs benefits both employees and companies."
      },
      modelAnswer: "I completely agree that companies should invest more money in employee wellness programs. First of all, wellness programs are really good for both physical and mental health. Many workers are stressed out these days, and without enough support, they can easily burn out. For example, having a gym membership helps employees relieve stress and boost their energy levels. Second of all, investing in employee health boosts employee morale and increases overall productivity. A positive work environment also makes talented employees stay longer at the company. For these reasons, I strongly agree with this statement."
    },

    // --- 양자택일형 (Preference A vs B) ---
    {
      id: "P5-05",
      subType: "p5_prefer",
      subTypeName: "양자택일형 (Preference A vs B)",
      question: "Some people prefer to work for a large corporation, while others prefer to work for a small startup. Which do you prefer, and why?",
      recommendedStance: "Large Corporation (대기업 — 안정적 체계/복지 + 커리어 교육/네트워크)",
      goldenIds: ["G15", "G24", "G47", "G49"],
      rabbitOutline: {
        intro: "Between a large corporation and a small startup, I strongly prefer working for a large corporation.",
        body1: "First of all, everything is well-organized, and large companies offer great training programs to develop essential career skills.",
        body2: "Second, I can meet many talented coworkers, expand my network, and enjoy a stable, positive work environment.",
        conclusion: "For these reasons, working for a large corporation is the better choice for me."
      },
      modelAnswer: "Between a large corporation and a small startup, I strongly prefer working for a large corporation for two main reasons. First of all, everything is well-organized in a large company, and they usually offer structured training programs. For example, new employees can learn from experienced mentors and develop essential skills for their future careers. Second of all, working at a big company allows me to meet many coworkers from different backgrounds and expand my professional network. It also offers better benefits and a stable work environment. For these reasons, I prefer working for a large corporation."
    },
    {
      id: "P5-06",
      subType: "p5_prefer",
      subTypeName: "양자택일형 (Preference A vs B)",
      question: "Do you prefer working independently on a project or working as part of a team? Give specific reasons and examples to support your preference.",
      recommendedStance: "Team (팀워크 — 아이디어 공유/효율성 + 관계 형성)",
      goldenIds: ["G23", "G12", "G21", "G36"],
      rabbitOutline: {
        intro: "Between working alone and working in a team, I strongly prefer working as part of a team.",
        body1: "First of all, we can share ideas freely and solve problems together more effectively. (예시: 팀 프로젝트에서 다양한 아이디어 결합)",
        body2: "Second, dividing tasks is much more efficient, and working together builds closer relationships.",
        conclusion: "Therefore, I believe working in a team produces much better results."
      },
      modelAnswer: "Between working independently and working as part of a team, I strongly prefer working in a team for two reasons. First of all, we can share ideas freely and solve problems together more effectively. For example, when I worked on a group presentation, my teammates gave me creative perspectives that I never would have thought of alone. Second of all, dividing responsibilities among team members is much more efficient, so we can get more work done in less time. It also helps build closer relationships with coworkers. For these reasons, I prefer teamwork."
    },
    {
      id: "P5-07",
      subType: "p5_prefer",
      subTypeName: "양자택일형 (Preference A vs B)",
      question: "Some people prefer to live in a big city, while others prefer to live in a quiet small town. Which do you prefer and why?",
      recommendedStance: "Big City (대도시 — 편리함/접근성 + 다양한 옵션)",
      goldenIds: ["G26", "G28", "G11", "G44"],
      rabbitOutline: {
        intro: "Between a big city and a small town, I strongly prefer living in a big city.",
        body1: "First of all, big cities are very convenient and accessible with great public transportation, saving a lot of time.",
        body2: "Second, there is a wide variety of options for restaurants, hospitals, cultural events, and jobs.",
        conclusion: "For these reasons, living in a big city suits my lifestyle much better."
      },
      modelAnswer: "Between a big city and a quiet small town, I strongly prefer living in a big city for several reasons. First of all, life in a big city is very convenient and accessible. For example, subway stations, supermarkets, and hospitals are close to my home, so I can save a lot of time every day. Second of all, there is a wide variety of options to choose from, including trendy restaurants, concerts, and better career opportunities. The lively atmosphere also puts me in a good mood. For these reasons, I strongly prefer living in a big city."
    },
    {
      id: "P5-08",
      subType: "p5_prefer",
      subTypeName: "양자택일형 (Preference A vs B)",
      question: "When shopping for clothes, do you prefer shopping online or visiting a physical store? Explain your choice.",
      recommendedStance: "Online Shopping (온라인 쇼핑 — 시간/비용 절약 + 가격 비교/리뷰)",
      goldenIds: ["G06", "G08", "G13", "G19"],
      rabbitOutline: {
        intro: "Between shopping online and visiting a physical store, I prefer shopping online.",
        body1: "First of all, it is much cheaper and I can compare prices easily and check customer reviews before buying.",
        body2: "Second, I don't have to waste time commuting or waiting in long lines, and I can shop anytime on my smartphone.",
        conclusion: "Therefore, online shopping is much more convenient and economical."
      },
      modelAnswer: "When shopping for clothes, I strongly prefer shopping online over visiting a physical store. First of all, it's much cheaper, so I can save a lot of money. Online stores often offer great discounts, and I can compare prices easily and check customer reviews before making a decision. Second of all, online shopping saves a lot of time. I don't have to waste time traveling to a mall or waiting in long lines, and I can browse a wide variety of styles anytime and anywhere on my smartphone. For these reasons, I prefer shopping online."
    },

    // --- 최선선택 / 중요요소형 (Best Choice) ---
    {
      id: "P5-09",
      subType: "p5_best",
      subTypeName: "최선선택 / 중요요소형 (Best Choice)",
      question: "When choosing a new job, which of the following is the most important factor to you: a high salary, supportive coworkers, or a short commute? Give specific reasons.",
      recommendedStance: "Supportive Coworkers (좋은 동료 — 긍정적 근무환경 + 협업/스트레스 해소)",
      goldenIds: ["G21", "G23", "G49", "G01"],
      rabbitOutline: {
        intro: "In my opinion, having supportive coworkers is the most important factor when choosing a new job.",
        body1: "First of all, we spend most of our day at work, so supportive coworkers create a positive work environment and relieve stress.",
        body2: "Second, when teammates support each other, we can share ideas freely and solve problems together more effectively.",
        conclusion: "For these reasons, supportive coworkers matter the most to me."
      },
      modelAnswer: "In my opinion, having supportive coworkers is the most important factor when choosing a new job. First of all, we spend more than eight hours a day at work. Having friendly and supportive coworkers creates a positive work environment, reduces workplace stress, and makes employees stay longer at the company. Second of all, when we have good relationships with our colleagues, we can share ideas freely and solve problems together more effectively. For example, at my previous job, helpful teammates helped me learn quickly and improve my performance. For these reasons, supportive coworkers are the most important factor."
    },
    {
      id: "P5-10",
      subType: "p5_best",
      subTypeName: "최선선택 / 중요요소형 (Best Choice)",
      question: "What do you think is the most important quality of an effective leader: strong communication skills, extensive experience, or creativity? Explain your choice.",
      recommendedStance: "Strong Communication Skills (소통 능력 — 오해 감소 + 피드백/팀 사기)",
      goldenIds: ["G22", "G23", "G48", "G46"],
      rabbitOutline: {
        intro: "In my opinion, strong communication skills are the most important quality of an effective leader.",
        body1: "First of all, clear communication causes less misunderstanding and helps the team share ideas freely.",
        body2: "Second, giving clear feedback helps employees improve quickly and boosts overall team morale and productivity.",
        conclusion: "Therefore, strong communication is the key quality of a great leader."
      },
      modelAnswer: "In my opinion, strong communication skills are the most important quality of an effective leader. First of all, clear communication causes much less misunderstanding within a team. When a leader explains goals clearly and listens to team members, everyone can share ideas freely and solve problems more effectively. Second of all, a communicative leader gives clear and constructive feedback, which helps employees improve their performance quickly. This also boosts employee morale and increases overall productivity. For these reasons, strong communication skills are the most essential quality."
    },
    {
      id: "P5-11",
      subType: "p5_best",
      subTypeName: "최선선택 / 중요요소형 (Best Choice)",
      question: "Which is the best way to spend a week-long vacation: traveling to a foreign country, relaxing at home, or learning a new skill? Support your opinion.",
      recommendedStance: "Traveling to a Foreign Country (해외여행 — 일상 탈출/재충전 + 시야/문화 확장)",
      goldenIds: ["G04", "G02", "G36", "G38"],
      rabbitOutline: {
        intro: "In my opinion, traveling to a foreign country is the best way to spend a week-long vacation.",
        body1: "First of all, it gives me a chance to take a break from my busy daily routine and recharge my batteries.",
        body2: "Second, I can learn about different cultures and traditions, which broadens my horizons and gives me unforgettable memories.",
        conclusion: "For these reasons, traveling abroad is the best way to enjoy a week-long vacation."
      },
      modelAnswer: "In my opinion, traveling to a foreign country is the best way to spend a week-long vacation. First of all, traveling abroad gives me a great chance to take a break from my busy daily routine. I'm stressed out these days, so visiting a completely new place helps me relieve stress and recharge my batteries. Second of all, I can experience different cultures, traditions, and delicious local food, which broadens my horizons and gives me a new perspective. For example, my trip to Europe last year left me with unforgettable memories. For these reasons, traveling abroad is the best choice."
    },
    {
      id: "P5-12",
      subType: "p5_best",
      subTypeName: "최선선택 / 중요요소형 (Best Choice)",
      question: "When choosing a restaurant to dine with friends, which factor matters the most: affordable prices, delicious food, or a nice atmosphere?",
      recommendedStance: "Delicious Food (맛있는 음식 — 스트레스 해소/추억 + 만족감)",
      goldenIds: ["G01", "G25", "G19", "G44"],
      rabbitOutline: {
        intro: "In my opinion, delicious food is the most important factor when choosing a restaurant with friends.",
        body1: "First of all, the main purpose of visiting a restaurant is to enjoy a great meal, which relieves stress and puts everyone in a good mood.",
        body2: "Second, sharing delicious food with friends creates unforgettable memories, which is why I always check food reviews first.",
        conclusion: "For these reasons, delicious food matters the most to me."
      },
      modelAnswer: "In my opinion, delicious food is the most important factor when choosing a restaurant to dine with friends. First of all, the main reason we go to a restaurant is to eat a satisfying meal. Even if the interior looks fancy or the price is cheap, we won't be happy if the food tastes bad. Eating great food relieves my stress and puts everyone in a good mood. Second of all, sharing delicious dishes with friends creates unforgettable memories. That's why I always check customer reviews and ratings for food quality before visiting a place. For these reasons, taste matters the most."
    },

    // --- 가정 / 정책형 (Should / Would) ---
    {
      id: "P5-13",
      subType: "p5_should",
      subTypeName: "가정 / 정책형 (Should / Would)",
      question: "Should companies adopt a four-day workweek for their employees? Give specific reasons and examples to support your opinion.",
      recommendedStance: "Yes (찬성 — 번아웃 방지/휴식 + 업무 효율/생산성 향상)",
      goldenIds: ["G05", "G02", "G12", "G46"],
      rabbitOutline: {
        intro: "In my opinion, companies should definitely adopt a four-day workweek.",
        body1: "First of all, without enough rest, employees can easily burn out. A three-day weekend helps them recharge their batteries.",
        body2: "Second, well-rested employees work much more efficiently, which boosts employee morale and increases overall productivity.",
        conclusion: "For these reasons, I strongly believe a four-day workweek is a great policy."
      },
      modelAnswer: "In my opinion, companies should definitely adopt a four-day workweek. First of all, without enough rest, people can easily burn out and lose motivation. Having a three-day weekend gives employees enough time to relieve stress, spend time with family, and recharge their batteries. Second of all, when employees feel refreshed, they can focus much better and get more work done in less time. For example, several companies that tried a four-day workweek reported higher employee morale and increased overall productivity. For these reasons, I strongly support adopting a four-day workweek."
    },
    {
      id: "P5-14",
      subType: "p5_should",
      subTypeName: "가정 / 정책형 (Should / Would)",
      question: "Should universities require students to complete volunteer work in their local community before graduating? Explain your opinion.",
      recommendedStance: "Yes (찬성 — 실전 경험/시야 확장 + 인맥/사회성)",
      goldenIds: ["G37", "G36", "G24", "G47"],
      rabbitOutline: {
        intro: "In my opinion, universities should require students to complete volunteer work before graduating.",
        body1: "First of all, volunteering gives students valuable hands-on experience that they cannot learn from books, broadening their horizons.",
        body2: "Second, students can meet new people from different backgrounds and develop teamwork and communication skills for their future careers.",
        conclusion: "For these reasons, mandatory volunteer work is very beneficial for college students."
      },
      modelAnswer: "In my opinion, universities should require students to complete volunteer work before graduating. First of all, volunteering gives students valuable hands-on experience that they cannot learn from books alone. Helping others in the community broadens their horizons and gives them a new perspective on society. Second of all, students can meet new people, expand their network, and develop essential teamwork skills for their future careers. For example, when I volunteered at a local community center, I learned how to cooperate with diverse people. For these reasons, I believe volunteer work should be required."
    },
    {
      id: "P5-15",
      subType: "p5_should",
      subTypeName: "가정 / 정책형 (Should / Would)",
      question: "Should local governments spend more money on improving public transportation rather than building new highways? Support your opinion.",
      recommendedStance: "Yes (찬성 — 시민 비용/시간 절약 + 교통체증/환경 개선)",
      goldenIds: ["G06", "G11", "G26", "G34"],
      rabbitOutline: {
        intro: "In my opinion, local governments should invest more in public transportation rather than building new highways.",
        body1: "First of all, better public transit is much cheaper and more convenient for citizens, helping them save both time and money.",
        body2: "Second, encouraging people to use buses and subways reduces traffic congestion and air pollution, making the city healthier.",
        conclusion: "Therefore, investing in public transportation is the smarter choice for the community."
      },
      modelAnswer: "In my opinion, local governments should spend more money on improving public transportation rather than building new highways. First of all, reliable public transportation is much cheaper than owning a car, so it helps citizens save a lot of money. When buses and subways are more accessible, commuters can also save time every day. Second of all, improving public transit encourages more people to leave their cars at home, which reduces traffic congestion and air pollution. Cleaner air makes everyone feel much healthier. For these reasons, governments should prioritize public transportation."
    },
    {
      id: "P5-16",
      subType: "p5_should",
      subTypeName: "가정 / 정책형 (Should / Would)",
      question: "Should employees be allowed to wear casual clothes to the office every day? Give specific reasons and examples.",
      recommendedStance: "Yes (찬성 — 편안함/집중력 향상 + 의류 비용/준비 시간 절약)",
      goldenIds: ["G03", "G43", "G06", "G46"],
      rabbitOutline: {
        intro: "In my opinion, employees should definitely be allowed to wear casual clothes to the office every day.",
        body1: "First of all, people feel much more comfortable and relaxed in casual clothes, so they can focus better and be more productive.",
        body2: "Second, buying and dry-cleaning formal suits is expensive, so a casual dress code saves employees both time and money.",
        conclusion: "For these reasons, allowing casual clothes creates a happier and more productive workplace."
      },
      modelAnswer: "In my opinion, employees should definitely be allowed to wear casual clothes to the office every day. First of all, wearing comfortable clothes makes people feel much more relaxed, so they can focus much better on their work without feeling stiff or uncomfortable. This also boosts employee morale and increases overall productivity. Second of all, formal business suits are expensive to buy and maintain. Allowing casual clothes helps employees save a lot of money and time getting ready in the morning. For these reasons, I strongly support a casual dress code at work."
    }
  ]
};
