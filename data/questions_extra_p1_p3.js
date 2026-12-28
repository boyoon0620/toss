// 토익스피킹 IH 맞춤 30회분 확장팩 (Part 1 +18문항 = 총 30문항 / Part 3 +18세트 = 총 30세트 90문항)
(function () {
  const Q = window.TOSS_QUESTIONS;

  // =========================================================================
  // PART 1 추가 18문항 (P1-13 ~ P1-30) -> 총 30문항 (6유형 x 5문항)
  // =========================================================================
  Q.part1.push(
    {
      id: "P1-13", subType: "p1_ad", subTypeName: "광고 / 프로모션", title: "신규 커피 전문점 오픈 광고",
      text: "Good morning, coffee lovers! Bean & Brew Cafe is opening its newest branch on Oak Street this Monday. Stop by before noon to enjoy a free pastry with any latte, cappuccino, or iced americano. Bring a friend and get fifty percent off your second drink all week long!",
      phrasing: "Good morning, coffee lovers! (1.5초) Bean & Brew Cafe / is opening its newest branch / on Oak Street / this Monday. (1.5초) Stop by before noon / to enjoy a free pastry / with any latte (↗), cappuccino (↗), or iced americano (↘). (1.5초) Bring a friend / and get fifty percent off / your second drink / all week long!",
      stressWords: ["Bean & Brew Cafe", "Oak Street", "Monday", "free pastry", "latte, cappuccino, or iced americano", "fifty percent"],
      rabbitTip: "IH 핵심! 음료 3단 나열(↗, ↗, ↘)과 숫자(fifty percent)만 또렷하게 읽으면 만점 페이스!"
    },
    {
      id: "P1-14", subType: "p1_ad", subTypeName: "광고 / 프로모션", title: "온라인 어학 강의 할인 프로모션",
      text: "Want to speak English with confidence? Sign up for TalkSmart Online today and practice with friendly tutors anytime, anywhere. Our summer package includes live video lessons, daily vocabulary quizzes, and personal feedback. Register before Sunday to save thirty dollars on your first month!",
      phrasing: "Want to speak English / with confidence? (↗) (1.5초) Sign up for TalkSmart Online today / and practice with friendly tutors / anytime, anywhere. (1.5초) Our summer package includes / live video lessons (↗), / daily vocabulary quizzes (↗), / and personal feedback (↘). (1.5초) Register before Sunday / to save thirty dollars / on your first month!",
      stressWords: ["confidence", "TalkSmart Online", "anytime, anywhere", "thirty dollars", "Sunday"],
      rabbitTip: "첫 문장 의문문 끝을 올리고(↗), 3가지 혜택 나열에서 리듬감 있게 끊어 읽으세요."
    },
    {
      id: "P1-15", subType: "p1_ad", subTypeName: "광고 / 프로모션", title: "전자제품 매장 주말 특가",
      text: "Upgrade your home office this weekend at TechWorld! From Friday through Sunday, we are offering special discounts on laptops, monitors, and wireless keyboards. Free same-day delivery is available on all orders over one hundred dollars. Visit our downtown showroom or shop online today.",
      phrasing: "Upgrade your home office / this weekend / at TechWorld! (1.5초) From Friday through Sunday, (0.5초) / we are offering special discounts / on laptops (↗), monitors (↗), and wireless keyboards (↘). (1.5초) Free same-day delivery is available / on all orders / over one hundred dollars. (1.5초) Visit our downtown showroom / or shop online today.",
      stressWords: ["TechWorld", "Friday through Sunday", "laptops, monitors, and wireless keyboards", "one hundred dollars"],
      rabbitTip: "쉬운 단어들이므로 천천히, 마침표마다 1초 이상 확실히 쉬면서 자신감 있게 읽으세요."
    },
    {
      id: "P1-16", subType: "p1_announce", subTypeName: "안내방송 / 공지", title: "기차 출발 및 객차 안내방송",
      text: "Attention, passengers. The express train to Busan will depart from Platform 6 in ten minutes. Please check your ticket for your assigned car and seat number. The dining car is located in Car 4, where hot coffee, snacks, and sandwiches are available throughout the journey.",
      phrasing: "Attention, passengers. (1.5초) The express train to Busan / will depart from Platform 6 / in ten minutes. (1.5초) Please check your ticket / for your assigned car / and seat number. (1.5초) The dining car is located / in Car 4, (0.5초) / where hot coffee (↗), snacks (↗), and sandwiches (↘) / are available throughout the journey.",
      stressWords: ["Attention", "Busan", "Platform 6", "ten minutes", "Car 4", "coffee, snacks, and sandwiches"],
      rabbitTip: "숫자(Platform 6, ten minutes, Car 4)를 또박또박 힘주어 발음하는 것이 핵심!"
    },
    {
      id: "P1-17", subType: "p1_announce", subTypeName: "안내방송 / 공지", title: "도서관 폐관 15분 전 안내",
      text: "Good evening, library visitors. Central Public Library will be closing in fifteen minutes at nine p.m. Please bring any books, magazines, or DVDs you wish to borrow to the front desk now. Don't forget to take all personal belongings with you before leaving. Thank you for visiting!",
      phrasing: "Good evening, library visitors. (1.5초) Central Public Library / will be closing / in fifteen minutes / at nine p.m. (1.5초) Please bring any books (↗), magazines (↗), or DVDs (↘) / you wish to borrow / to the front desk now. (1.5초) Don't forget to take / all personal belongings with you / before leaving. (1.5초) Thank you for visiting!",
      stressWords: ["Central Public Library", "fifteen minutes", "nine p.m.", "books, magazines, or DVDs", "front desk"],
      rabbitTip: "'fifteen'과 'fifty' 혼동 주의! 'fif-TEEN' 뒤쪽 강세를 정확히 주세요."
    },
    {
      id: "P1-18", subType: "p1_announce", subTypeName: "안내방송 / 공지", title: "사내 주차장 보수 공지",
      text: "Hello, everyone. This is a quick notice that the underground parking garage will be closed for repaving this Saturday and Sunday. Employees who plan to come to the office over the weekend should use the visitor lot across the street. Normal parking will resume on Monday morning at six a.m.",
      phrasing: "Hello, everyone. (1.5초) This is a quick notice / that the underground parking garage / will be closed for repaving / this Saturday and Sunday. (1.5초) Employees who plan to come to the office / over the weekend / should use the visitor lot / across the street. (1.5초) Normal parking will resume / on Monday morning / at six a.m.",
      stressWords: ["underground parking garage", "Saturday and Sunday", "visitor lot", "Monday morning", "six a.m."],
      rabbitTip: "긴 주어(Employees who plan to come to the office over the weekend) 뒤에서 잠깐 숨을 쉬고 동사(should use)로 넘어가세요."
    },
    {
      id: "P1-19", subType: "p1_phone", subTypeName: "자동응답 / 전화메시지", title: "레스토랑 예약 확인 음성메시지",
      text: "Hello, this is a confirmation call from Bella Pasta Restaurant. You have a reservation for four guests tomorrow evening at seven-thirty p.m. If you need to change the time, update the number of guests, or cancel your table, please call us back at 555-0192. We look forward to serving you!",
      phrasing: "Hello, (0.5초) / this is a confirmation call / from Bella Pasta Restaurant. (1.5초) You have a reservation / for four guests / tomorrow evening / at seven-thirty p.m. (1.5초) If you need to change the time (↗), / update the number of guests (↗), / or cancel your table (↘), / please call us back / at 555-0192. (1.5초) We look forward to serving you!",
      stressWords: ["Bella Pasta Restaurant", "four guests", "seven-thirty p.m.", "555-0192"],
      rabbitTip: "전화번호는 한 자리씩 끊어서 또박또박(five-five-five, oh-one-nine-two) 읽으세요."
    },
    {
      id: "P1-20", subType: "p1_phone", subTypeName: "자동응답 / 전화메시지", title: "배송 완료 안내 전화",
      text: "Thank you for choosing FastTrack Delivery. Your package from Sunrise Books has arrived and was left at your front door at two-fifteen p.m. If your box is damaged, missing an item, or delivered to the wrong address, please press zero to speak with our support team.",
      phrasing: "Thank you for choosing / FastTrack Delivery. (1.5초) Your package from Sunrise Books / has arrived / and was left at your front door / at two-fifteen p.m. (1.5초) If your box is damaged (↗), / missing an item (↗), / or delivered to the wrong address (↘), / please press zero / to speak with our support team.",
      stressWords: ["FastTrack Delivery", "Sunrise Books", "front door", "two-fifteen p.m.", "press zero"],
      rabbitTip: "damaged(↗), missing an item(↗), or delivered to the wrong address(↘) 3단 나열 리듬 유지!"
    },
    {
      id: "P1-21", subType: "p1_phone", subTypeName: "자동응답 / 전화메시지", title: "호텔 체크인 안내 메시지",
      text: "Welcome to Oceanview Hotel! Thank you for booking your stay with us. Standard check-in begins at three p.m., and complimentary breakfast is served daily from seven to ten a.m. For airport shuttle schedules, press one. For spa reservations, press two, or hold for the front desk.",
      phrasing: "Welcome to Oceanview Hotel! (1.5초) Thank you for booking your stay with us. (1.5초) Standard check-in begins / at three p.m., (0.5초) / and complimentary breakfast is served daily / from seven to ten a.m. (1.5초) For airport shuttle schedules, (0.5초) / press one. (1.5초) For spa reservations, (0.5초) / press two, / or hold for the front desk.",
      stressWords: ["Oceanview Hotel", "three p.m.", "complimentary breakfast", "seven to ten a.m.", "press one", "press two"],
      rabbitTip: "시간 숫자와 'press one / press two'에 살짝 힘을 주어 또렷하게 끊어 읽으세요."
    },
    {
      id: "P1-22", subType: "p1_news", subTypeName: "뉴스 / 일기예보", title: "주말 날씨 예보",
      text: "Here is your weekend weather update for Seoul. Saturday will be warm and sunny, with afternoon highs around seventy-eight degrees—perfect for outdoor picnics, hiking, or cycling. On Sunday, clouds will move in during the evening, bringing light showers overnight.",
      phrasing: "Here is your weekend weather update / for Seoul. (1.5초) Saturday will be warm and sunny, (0.5초) / with afternoon highs / around seventy-eight degrees— / perfect for outdoor picnics (↗), hiking (↗), or cycling (↘). (1.5초) On Sunday, (0.5초) / clouds will move in / during the evening, (0.5초) / bringing light showers overnight.",
      stressWords: ["Seoul", "Saturday", "warm and sunny", "seventy-eight degrees", "Sunday", "light showers"],
      rabbitTip: "요일(Saturday, Sunday)과 날씨 표현을 대조하듯 또렷하게 강조하세요."
    },
    {
      id: "P1-23", subType: "p1_news", subTypeName: "뉴스 / 일기예보", title: "신규 도심 공원 개장 뉴스",
      text: "In community news, Mayor Park officially opened the new Green River Park this morning. The five-acre space features walking trails, a children's playground, and an outdoor stage for weekend concerts. City leaders hope the park will provide residents with a relaxing place to exercise and unwind.",
      phrasing: "In community news, (0.5초) / Mayor Park officially opened / the new Green River Park / this morning. (1.5초) The five-acre space features / walking trails (↗), / a children's playground (↗), / and an outdoor stage / for weekend concerts (↘). (1.5초) City leaders hope / the park will provide residents / with a relaxing place / to exercise and unwind.",
      stressWords: ["Mayor Park", "Green River Park", "five-acre", "walking trails", "playground", "outdoor stage"],
      rabbitTip: "뉴스 리포트는 또박또박 일정한 속도를 유지하는 것이 IH 고득점 비결입니다."
    },
    {
      id: "P1-24", subType: "p1_news", subTypeName: "뉴스 / 일기예보", title: "퇴근길 교통 리포트",
      text: "Good afternoon, commuters! Traffic is moving smoothly on most downtown streets right now. However, road repairs on Bridge Avenue have closed two eastbound lanes until six p.m. Drivers heading toward the airport are advised to take Riverside Highway or use the subway to avoid delays.",
      phrasing: "Good afternoon, commuters! (1.5초) Traffic is moving smoothly / on most downtown streets / right now. (1.5초) However, (0.5초) / road repairs on Bridge Avenue / have closed two eastbound lanes / until six p.m. (1.5초) Drivers heading toward the airport / are advised to take Riverside Highway / or use the subway / to avoid delays.",
      stressWords: ["However", "Bridge Avenue", "two eastbound lanes", "six p.m.", "Riverside Highway", "subway"],
      rabbitTip: "'However,' 뒤 0.5초 정지 + 고유명사(Bridge Avenue, Riverside Highway) 강세!"
    },
    {
      id: "P1-25", subType: "p1_tour", subTypeName: "투어 / 행사 안내", title: "시티 버스 투어 환영 인사",
      text: "Welcome aboard the City Explorer Bus Tour! Over the next two hours, we will pass historic palaces, bustling markets, and scenic river bridges. Complimentary headsets are stored in the pocket in front of you, offering audio guides in English, Korean, and Japanese. Sit back and enjoy the ride!",
      phrasing: "Welcome aboard / the City Explorer Bus Tour! (1.5초) Over the next two hours, (0.5초) / we will pass historic palaces (↗), / bustling markets (↗), / and scenic river bridges (↘). (1.5초) Complimentary headsets are stored / in the pocket in front of you, (0.5초) / offering audio guides / in English (↗), Korean (↗), and Japanese (↘). (1.5초) Sit back / and enjoy the ride!",
      stressWords: ["City Explorer Bus Tour", "two hours", "historic palaces", "English, Korean, and Japanese"],
      rabbitTip: "3단 나열이 2번 나옵니다! 두 번 다 자연스럽게 올려주고 마지막에 내려주세요."
    },
    {
      id: "P1-26", subType: "p1_tour", subTypeName: "투어 / 행사 안내", title: "식물원 가이드 투어 시작",
      text: "Hello, everyone, and thank you for joining our spring tour at Emerald Botanical Garden. Today, we will explore the rose terrace, the tropical greenhouse, and the butterfly pavilion. Please stay on the marked paths and avoid picking any flowers. Let's begin our walk!",
      phrasing: "Hello, everyone, (0.5초) / and thank you for joining our spring tour / at Emerald Botanical Garden. (1.5초) Today, (0.5초) / we will explore the rose terrace (↗), / the tropical greenhouse (↗), / and the butterfly pavilion (↘). (1.5초) Please stay on the marked paths / and avoid picking any flowers. (1.5초) Let's begin our walk!",
      stressWords: ["Emerald Botanical Garden", "rose terrace", "tropical greenhouse", "butterfly pavilion", "marked paths"],
      rabbitTip: "친절하고 밝은 톤으로! 마지막 'Let's begin our walk!'는 활기차게 마무리하세요."
    },
    {
      id: "P1-27", subType: "p1_tour", subTypeName: "투어 / 행사 안내", title: "취업 박람회 오프닝 안내",
      text: "Welcome to the Annual Career Fair at Civic Center! More than eighty companies from technology, finance, and healthcare are waiting to meet you today. Don't forget to visit Booth 12 for free resume reviews and interview tips. We wish you the very best of luck!",
      phrasing: "Welcome to the Annual Career Fair / at Civic Center! (1.5초) More than eighty companies / from technology (↗), finance (↗), and healthcare (↘) / are waiting to meet you today. (1.5초) Don't forget to visit Booth 12 / for free resume reviews / and interview tips. (1.5초) We wish you the very best of luck!",
      stressWords: ["Annual Career Fair", "Civic Center", "eighty companies", "technology, finance, and healthcare", "Booth 12"],
      rabbitTip: "'resume(레주메이)' 발음 주의! 45초 준비 시간에 꼭 한 번 소리 내어 읽어보세요."
    },
    {
      id: "P1-28", subType: "p1_intro", subTypeName: "인물 / 회사 소개", title: "신규 디자인 팀장 소개",
      text: "Good morning, team. I am excited to introduce Kevin Choi, our new Senior Design Lead. Kevin joins us after ten years at Bright Studio, where he won three international awards for mobile app design. Please stop by his desk on the fourth floor to say hello!",
      phrasing: "Good morning, team. (1.5초) I am excited to introduce Kevin Choi, (0.5초) / our new Senior Design Lead. (1.5초) Kevin joins us / after ten years / at Bright Studio, (0.5초) / where he won three international awards / for mobile app design. (1.5초) Please stop by his desk / on the fourth floor / to say hello!",
      stressWords: ["Kevin Choi", "Senior Design Lead", "ten years", "Bright Studio", "three international awards", "fourth floor"],
      rabbitTip: "사람 이름(Kevin Choi)과 직책(Senior Design Lead) 사이 콤마에서 0.5초 쉬어주면 깔끔합니다."
    },
    {
      id: "P1-29", subType: "p1_intro", subTypeName: "인물 / 회사 소개", title: "요리 강사 소개",
      text: "Welcome to tonight's Italian cooking class! Our instructor, Chef Marco Rossi, has worked in famous restaurants across Rome, Milan, and New York. Tonight, he will teach us how to make fresh pasta, tomato sauce, and tiramisu from scratch. Let's give Chef Marco a big hand!",
      phrasing: "Welcome to tonight's Italian cooking class! (1.5초) Our instructor, (0.5초) / Chef Marco Rossi, (0.5초) / has worked in famous restaurants / across Rome (↗), Milan (↗), and New York (↘). (1.5초) Tonight, (0.5초) / he will teach us how to make fresh pasta (↗), / tomato sauce (↗), / and tiramisu (↘) / from scratch. (1.5초) Let's give Chef Marco a big hand!",
      stressWords: ["Chef Marco Rossi", "Rome, Milan, and New York", "fresh pasta, tomato sauce, and tiramisu"],
      rabbitTip: "도시 3개 나열 + 요리 3개 나열 모두 (↗, ↗, ↘) 억양으로 리듬감 있게!"
    },
    {
      id: "P1-30", subType: "p1_intro", subTypeName: "인물 / 회사 소개", title: "친환경 스타트업 회사 소개",
      text: "Hello, everyone, and welcome to EcoPack Solutions. Founded in 2020, our company creates recyclable packaging for restaurants, cafes, and online retailers. Today, our team of fifty engineers is proud to serve over two hundred partners nationwide. Thank you for visiting our headquarters!",
      phrasing: "Hello, everyone, (0.5초) / and welcome to EcoPack Solutions. (1.5초) Founded in 2020, (0.5초) / our company creates recyclable packaging / for restaurants (↗), cafes (↗), and online retailers (↘). (1.5초) Today, (0.5초) / our team of fifty engineers / is proud to serve / over two hundred partners nationwide. (1.5초) Thank you for visiting our headquarters!",
      stressWords: ["EcoPack Solutions", "2020", "recyclable", "fifty engineers", "two hundred partners"],
      rabbitTip: "연도 2020은 'twenty-twenty'로 자연스럽게 읽으면 원어민처럼 들립니다."
    }
  );

  // =========================================================================
  // PART 3 추가 18세트 (P3-S13 ~ P3-S30) -> 총 30세트 (90문항!) IH 맞춤 쉬운 답변
  // =========================================================================
  Q.part3.push(
    {
      id: "P3-S13", topic: "커피 / 카페 (Coffee & Cafes)",
      intro: "Imagine that a local coffee brand is interviewing customers about cafe visits.",
      questions: [
        { qNum: 5, speakTime: 15, subType: "p3_q5_freq", subTypeName: "Q5: 빈도 / 습관 / 수단", question: "How often do you visit a coffee shop, and what do you usually order?", goldenIds: ["G41", "G01"], rabbitTip: "IH 팁: 빈도 + 메뉴 + G41(일상) 한 줄!", modelAnswer: "I visit a coffee shop almost every day. I usually order an iced americano because drinking coffee is part of my daily routine and helps relieve my stress." },
        { qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건", question: "What is the most important thing you look for when choosing a cafe?", goldenIds: ["G26", "G44"], rabbitTip: "집/회사 근처(G26) 또는 편안한 분위기(G44) 선택!", modelAnswer: "The most important thing for me is a comfortable atmosphere and location. I prefer a cafe close to my home where I feel relaxed and can focus well." },
        { qNum: 7, speakTime: 30, subType: "p3_q7_opinion", subTypeName: "Q7: 찬반 / 가정 / 추천", question: "Do you prefer studying or working at a cafe or at home? Why?", goldenIds: ["G03", "G43", "G06"], rabbitTip: "집 선택 시: 편안함(G03) + 집중(G43) + 돈 절약(G06)!", modelAnswer: "I prefer working at home for two reasons. First, I feel much more comfortable and can focus much better without any noise or distractions. Second, staying at home is cheaper, so I can save money instead of buying expensive coffee every day." }
      ]
    },
    {
      id: "P3-S14", topic: "영화 / 스트리밍 (Movies & OTT)",
      intro: "Imagine that an entertainment company is conducting a survey about watching movies.",
      questions: [
        { qNum: 5, speakTime: 15, subType: "p3_q5_past", subTypeName: "Q5: 최근 경험 (과거 시제)", question: "When was the last time you watched a movie, and what kind of movie was it?", goldenIds: ["G01", "G42"], rabbitTip: "과거시제(watched, was)! 영화 장르 + 스트레스 해소(G01)!", modelAnswer: "The last time I watched a movie was last weekend. It was a comedy movie, and I watched it at home. It was really funny and relieved my stress." },
        { qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건", question: "How do you usually decide which movie to watch?", goldenIds: ["G19", "G17"], rabbitTip: "리뷰/평점 확인(G19) + 친구 추천(G17)!", modelAnswer: "I usually check ratings and reviews on the Internet, or ask my friends for recommendations. I can easily find good movies that way." },
        { qNum: 7, speakTime: 30, subType: "p3_q7_opinion", subTypeName: "Q7: 찬반 / 가정 / 추천", question: "Do you prefer watching movies at a theater or streaming them at home? Why?", goldenIds: ["G06", "G03", "G27"], rabbitTip: "집에서 스트리밍 선택: 저렴(G06) + 편안함(G03) + 언제든(G27)!", modelAnswer: "I prefer streaming movies at home for two reasons. First of all, it's much cheaper than buying theater tickets, so I can save a lot of money. Second, I feel much more comfortable on my couch, and I can pause the movie anytime I want." }
      ]
    },
    {
      id: "P3-S15", topic: "음악 / 콘서트 (Music & Concerts)",
      intro: "Imagine that a music streaming service is asking listeners about their music habits.",
      questions: [
        { qNum: 5, speakTime: 15, subType: "p3_q5_freq", subTypeName: "Q5: 빈도 / 습관 / 수단", question: "When do you usually listen to music during the day?", goldenIds: ["G41", "G01"], rabbitTip: "출퇴근길(while commuting) + G41, G01!", modelAnswer: "I usually listen to music while commuting to work on the subway. It's part of my daily routine, and it helps relieve my stress." },
        { qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건", question: "What genre of music do you like most, and why?", goldenIds: ["G01", "G02"], rabbitTip: "팝송(pop music) + 기분전환/재충전(G02)!", modelAnswer: "I like pop music the most because it is upbeat and cheerful. Listening to pop songs boosts my energy and helps me refresh my mind." },
        { qNum: 7, speakTime: 30, subType: "p3_q7_adv", subTypeName: "Q7: 장단점 / 이유 2가지", question: "What are the advantages of going to a live concert compared to listening to recorded music?", goldenIds: ["G44", "G25", "G04"], rabbitTip: "활기찬 분위기(G44) + 잊지 못할 추억(G25)!", modelAnswer: "Going to a live concert has two great advantages. First, the atmosphere is very lively and exciting, which puts me in a great mood. Second, singing along with friends gives me a chance to take a break from my daily routine and creates unforgettable memories." }
      ]
    },
    {
      id: "P3-S16", topic: "스포츠 (Sports)",
      intro: "Imagine that a sports magazine is interviewing readers about watching and playing sports.",
      questions: [
        { qNum: 5, speakTime: 15, subType: "p3_q5_freq", subTypeName: "Q5: 빈도 / 습관 / 수단", question: "What sport do you enjoy watching or playing the most?", goldenIds: ["G42", "G01"], rabbitTip: "야구/축구/배드민턴 중 쉬운 것 하나 + G01!", modelAnswer: "I enjoy watching baseball the most. Watching exciting games on weekends is my favorite thing to do, and it relieves my stress." },
        { qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건", question: "Who do you usually watch sports games with?", goldenIds: ["G21", "G25"], rabbitTip: "가족이나 친구 + 관계/추억(G21, G25)!", modelAnswer: "I usually watch sports games with my friends or family. Cheering for our favorite team together builds a closer relationship and is much more fun." },
        { qNum: 7, speakTime: 30, subType: "p3_q7_adv", subTypeName: "Q7: 장단점 / 이유 2가지", question: "Why is playing team sports good for young people?", goldenIds: ["G31", "G24", "G23"], rabbitTip: "건강(G31) + 친구/협동심(G24, G23)!", modelAnswer: "Playing team sports is great for young people for two reasons. First, it is really good for both their physical and mental health. Second, they can meet new friends, share ideas, and learn teamwork skills that will help them in the future." }
      ]
    },
    {
      id: "P3-S17", topic: "반려동물 (Pets)",
      intro: "Imagine that a local community center is conducting a survey about pets.",
      questions: [
        { qNum: 5, speakTime: 15, subType: "p3_q5_freq", subTypeName: "Q5: 빈도 / 습관 / 수단", question: "Do you have a pet, or would you like to have one in the future?", goldenIds: ["G01", "G03"], rabbitTip: "강아지(a dog) + 스트레스 해소/위로(G01)!", modelAnswer: "I don't have a pet right now, but I would love to have a small dog in the future. Spending time with a dog would relieve my stress and make me happy." },
        { qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건", question: "What is the hardest part about taking care of a pet?", goldenIds: ["G09", "G11"], rabbitTip: "시간과 비용(G09)! 쉬운 단어(time and money)로 깔끔하게!", modelAnswer: "I think the hardest part is spending enough time and money. Pets need daily walks and expensive vet visits, which can be difficult for busy people." },
        { qNum: 7, speakTime: 30, subType: "p3_q7_adv", subTypeName: "Q7: 장단점 / 이유 2가지", question: "What are the benefits of having a pet at home?", goldenIds: ["G01", "G31", "G34"], rabbitTip: "정신건강/스트레스(G01, G31) + 산책 운동(G34)!", modelAnswer: "Having a pet brings two great benefits. First of all, pets help relieve stress and are really good for our mental health because they make us feel less lonely. Second, walking a dog every day encourages us to spend time outdoors in fresh air, which keeps us healthy." }
      ]
    },
    {
      id: "P3-S18", topic: "도서관 (Libraries)",
      intro: "Imagine that your city library is asking citizens how they use library services.",
      questions: [
        { qNum: 5, speakTime: 15, subType: "p3_q5_past", subTypeName: "Q5: 최근 경험 (과거 시제)", question: "When was the last time you visited a public library, and why did you go there?", goldenIds: ["G06", "G43"], rabbitTip: "과거시제(visited, went, borrowed)! 무료(G06) + 조용함(G43)!", modelAnswer: "The last time I visited a public library was last month. I went there to borrow a novel and study. It was quiet, so I could focus much better." },
        { qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건", question: "What service would you like your local library to improve?", goldenIds: ["G28", "G30"], rabbitTip: "운영 시간 연장 또는 최신 책 추가(G28, G30)!", modelAnswer: "I would like my local library to stay open later in the evening. That way, busy workers like me can visit after work more conveniently." },
        { qNum: 7, speakTime: 30, subType: "p3_q7_adv", subTypeName: "Q7: 장단점 / 이유 2가지", question: "Why are public libraries still important in the digital age?", goldenIds: ["G06", "G43", "G18"], rabbitTip: "무료로 책/정보 이용(G06) + 집중 공간(G43)!", modelAnswer: "Public libraries are still very important for two reasons. First, anyone can borrow books and get reliable information for free, which helps people save a lot of money. Second, libraries offer a quiet space where students and adults can focus without distractions." }
      ]
    },
    {
      id: "P3-S19", topic: "날씨 / 계절 (Weather & Seasons)",
      intro: "Imagine that a lifestyle blog is interviewing people about their favorite seasons.",
      questions: [
        { qNum: 5, speakTime: 15, subType: "p3_q5_freq", subTypeName: "Q5: 빈도 / 습관 / 수단", question: "What is your favorite season of the year, and why?", goldenIds: ["G34", "G01"], rabbitTip: "가을(autumn) or 봄(spring) + 야외활동(G34)!", modelAnswer: "My favorite season is autumn because the weather is cool and comfortable. Spending time outdoors in fresh air makes me feel healthier and relieves my stress." },
        { qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건", question: "What do you usually do on a rainy weekend?", goldenIds: ["G03", "G02"], rabbitTip: "집에서 영화/휴식(G03, G02)!", modelAnswer: "On a rainy weekend, I usually stay home, watch movies, and drink hot tea. I feel very comfortable and it helps me recharge my batteries." },
        { qNum: 7, speakTime: 30, subType: "p3_q7_opinion", subTypeName: "Q7: 찬반 / 가정 / 추천", question: "Do you prefer outdoor activities or indoor activities when you have free time? Why?", goldenIds: ["G34", "G31", "G01"], rabbitTip: "야외 활동 선택: 신선한 공기/건강(G34, G31) + 스트레스 해소(G01)!", modelAnswer: "I prefer outdoor activities for two reasons. First of all, spending time outdoors in fresh air is really good for both my physical and mental health. Second, walking in a park or hiking relieves my stress and helps me take a break from my busy daily routine." }
      ]
    },
    {
      id: "P3-S20", topic: "박물관 / 전시회 (Museums & Art)",
      intro: "Imagine that a city art museum is surveying residents about cultural visits.",
      questions: [
        { qNum: 5, speakTime: 15, subType: "p3_q5_past", subTypeName: "Q5: 최근 경험 (과거 시제)", question: "When was the last time you visited a museum or art gallery?", goldenIds: ["G36", "G38"], rabbitTip: "과거시제(visited, went)! 시야 확장(G36)!", modelAnswer: "The last time I visited an art museum was three months ago with my friend. Looking at the paintings was very inspiring and broadened my horizons." },
        { qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건", question: "Do you prefer exploring a museum on your own or with a tour guide?", goldenIds: ["G16", "G18"], rabbitTip: "가이드 투어 선택 시: 유용하고 믿을 만한 정보(G18)!", modelAnswer: "I prefer joining a tour guide because I can get a lot of useful and reliable information about the artworks, which makes the visit much more interesting." },
        { qNum: 7, speakTime: 30, subType: "p3_q7_adv", subTypeName: "Q7: 장단점 / 이유 2가지", question: "Why should students visit museums regularly?", goldenIds: ["G37", "G38", "G36"], rabbitTip: "책 밖의 직접 경험(G37) + 문화/역사 학습(G38)!", modelAnswer: "Students should visit museums regularly for two reasons. First, it gives them valuable hands-on experience that they cannot learn from textbooks alone. Second, they can learn about different cultures and history, which broadens their horizons." }
      ]
    },
    {
      id: "P3-S21", topic: "호텔 / 숙소 (Hotels & Accommodation)",
      intro: "Imagine that a travel booking website is asking travelers about choosing hotels.",
      questions: [
        { qNum: 5, speakTime: 15, subType: "p3_q5_freq", subTypeName: "Q5: 빈도 / 습관 / 수단", question: "How do you usually book a hotel when you travel?", goldenIds: ["G08", "G19"], rabbitTip: "스마트폰 앱 + 가격 비교(G08) + 리뷰(G19)!", modelAnswer: "I usually book hotels using a travel app on my smartphone. I can compare prices easily and check customer reviews before making a decision." },
        { qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건", question: "What is the most important factor for you when choosing a hotel?", goldenIds: ["G26", "G07"], rabbitTip: "위치(location) 또는 가격(price) + G07!", modelAnswer: "The most important factor for me is location. If the hotel is close to subway stations and tourist spots, it's very convenient and saves a lot of travel time." },
        { qNum: 7, speakTime: 30, subType: "p3_q7_opinion", subTypeName: "Q7: 찬반 / 가정 / 추천", question: "Do you prefer staying at a large hotel or a small guesthouse when traveling? Why?", goldenIds: ["G03", "G15", "G28"], rabbitTip: "대형 호텔 선택: 편안함/깔끔함(G03, G15) + 다양한 편의시설(G28)!", modelAnswer: "I prefer staying at a large hotel for two reasons. First, everything is well-organized and clean, so I feel much more comfortable and safe. Second, large hotels offer a wide variety of facilities like breakfast buffets and gyms, which makes my trip much more relaxing." }
      ]
    },
    {
      id: "P3-S22", topic: "공원 / 자연 (Parks & Nature)",
      intro: "Imagine that the city parks department is asking residents about local parks.",
      questions: [
        { qNum: 5, speakTime: 15, subType: "p3_q5_freq", subTypeName: "Q5: 빈도 / 습관 / 수단", question: "How often do you go to a park, and what do you usually do there?", goldenIds: ["G34", "G01"], rabbitTip: "일주일에 2번 산책(take a walk) + G34, G01!", modelAnswer: "I go to a nearby park about twice a week. I usually take a walk or jog there because spending time in fresh air relieves my stress." },
        { qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건", question: "When is the best time of day to visit a park?", goldenIds: ["G02", "G44"], rabbitTip: "이른 아침이나 저녁 + 상쾌함(G02)!", modelAnswer: "I think early evening is the best time to visit a park. The weather is cool, the sunset looks beautiful, and it helps me refresh my mind after work." },
        { qNum: 7, speakTime: 30, subType: "p3_q7_adv", subTypeName: "Q7: 장단점 / 이유 2가지", question: "Why is it important to have green parks in big cities?", goldenIds: ["G31", "G34", "G04"], rabbitTip: "건강(G31, G34) + 일상 속 휴식(G04)!", modelAnswer: "Having green parks in big cities is very important for two reasons. First, parks give busy citizens a chance to breathe fresh air and exercise, which is great for their physical and mental health. Second, parks offer a free, relaxing space to take a break from their stressful daily routine." }
      ]
    },
    {
      id: "P3-S23", topic: "패션 / 의류 (Fashion & Clothes)",
      intro: "Imagine that a clothing retailer is conducting a survey about clothing preferences.",
      questions: [
        { qNum: 5, speakTime: 15, subType: "p3_q5_past", subTypeName: "Q5: 최근 경험 (과거 시제)", question: "What was the last item of clothing you bought, and where did you buy it?", goldenIds: ["G06", "G07"], rabbitTip: "과거시제(bought, was)! 온라인몰 + 합리적 가격(G07)!", modelAnswer: "The last item of clothing I bought was a warm jacket last month. I bought it at an online store because the price was very reasonable." },
        { qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건", question: "Do you prefer comfortable casual clothes or stylish formal clothes?", goldenIds: ["G03", "G45"], rabbitTip: "캐주얼 의류 선택: 편안함(G03) + 내 스타일(G45)!", modelAnswer: "I definitely prefer comfortable casual clothes like jeans and t-shirts. I feel much more relaxed in them, and they suit my daily lifestyle perfectly." },
        { qNum: 7, speakTime: 30, subType: "p3_q7_opinion", subTypeName: "Q7: 찬반 / 가정 / 추천", question: "Do you think it is better to buy a few expensive clothes or many inexpensive clothes? Why?", goldenIds: ["G06", "G07", "G09"], rabbitTip: "비싸도 오래 입는 옷 or 저렴하고 다양한 옷 중 하나 확실히 선택!", modelAnswer: "I think it is better to buy a few high-quality clothes. First, good quality clothes last much longer, so I can actually save money in the long run. Second, they look nicer and fit better, which makes me feel more confident." }
      ]
    },
    {
      id: "P3-S24", topic: "요리 (Cooking)",
      intro: "Imagine that a cooking website is asking people about preparing meals at home.",
      questions: [
        { qNum: 5, speakTime: 15, subType: "p3_q5_freq", subTypeName: "Q5: 빈도 / 습관 / 수단", question: "How often do you cook at home, and what dish do you make best?", goldenIds: ["G06", "G33"], rabbitTip: "빈도 + 쉬운 요리(pasta / fried rice) + 건강/절약!", modelAnswer: "I cook at home about four times a week. The dish I make best is kimchi fried rice because it's quick, delicious, and helps me save money." },
        { qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건", question: "How do you usually learn a new recipe?", goldenIds: ["G16", "G27"], rabbitTip: "유튜브/인터넷(G16, G27)!", modelAnswer: "I usually watch cooking videos on YouTube using my smartphone. I can get a lot of useful recipes anytime, anywhere, and they are very easy to follow." },
        { qNum: 7, speakTime: 30, subType: "p3_q7_opinion", subTypeName: "Q7: 찬반 / 가정 / 추천", question: "Do you think everyone should learn basic cooking skills? Why or why not?", goldenIds: ["G06", "G31", "G33"], rabbitTip: "Yes! 돈 절약(G06) + 건강한 식재료(G31, G33)!", modelAnswer: "Yes, I strongly think everyone should learn basic cooking skills. First of all, cooking at home is much cheaper than eating out every day, so people can save a lot of money. Second, it is good for their health because they can choose fresh ingredients and avoid junk food." }
      ]
    },
    {
      id: "P3-S25", topic: "외국어 학습 (Language Learning)",
      intro: "Imagine that a language institute is interviewing adults about studying foreign languages.",
      questions: [
        { qNum: 5, speakTime: 15, subType: "p3_q5_freq", subTypeName: "Q5: 빈도 / 습관 / 수단", question: "What foreign language are you studying, and how do you practice it?", goldenIds: ["G27", "G47"], rabbitTip: "English + 스마트폰 앱/강의(G27) + 커리어(G47)!", modelAnswer: "I am currently studying English. I practice speaking every day using online videos and smartphone apps to develop skills for my future career." },
        { qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건", question: "What is the most challenging part of learning a new language?", goldenIds: ["G22", "G48"], rabbitTip: "말하기(speaking)가 제일 어렵다 + 연습 기회 부족!", modelAnswer: "The most challenging part for me is speaking naturally without pausing. It's hard to find people to practice English with in daily life." },
        { qNum: 7, speakTime: 30, subType: "p3_q7_adv", subTypeName: "Q7: 장단점 / 이유 2가지", question: "What are the benefits of speaking a foreign language fluently?", goldenIds: ["G47", "G36", "G38"], rabbitTip: "커리어 기회(G47) + 여행/문화 경험(G36, G38)!", modelAnswer: "Speaking a foreign language fluently has two major benefits. First, it helps develop essential skills for my career and opens up better job opportunities. Second, when I travel abroad, I can communicate with local people and learn about different cultures, which broadens my horizons." }
      ]
    },
    {
      id: "P3-S26", topic: "선물 / 기념일 (Gifts & Celebrations)",
      intro: "Imagine that a gift shop is asking shoppers about buying presents.",
      questions: [
        { qNum: 5, speakTime: 15, subType: "p3_q5_past", subTypeName: "Q5: 최근 경험 (과거 시제)", question: "When was the last time you bought a gift for someone, and what was it?", goldenIds: ["G21", "G07"], rabbitTip: "과거시제(bought, was)! 생일 선물 + 관계(G21)!", modelAnswer: "The last time I bought a gift was last month for my friend's birthday. I bought a nice coffee tumbler because it was useful and reasonably priced." },
        { qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건", question: "Do you prefer giving practical items or gift cards as presents?", goldenIds: ["G28", "G11"], rabbitTip: "기프트카드 선택: 상대가 원하는 옵션 선택(G28) + 시간 절약(G11)!", modelAnswer: "I prefer giving gift cards because the person can choose exactly what they need from a wide variety of options, and it also saves me shopping time." },
        { qNum: 7, speakTime: 30, subType: "p3_q7_opinion", subTypeName: "Q7: 찬반 / 가정 / 추천", question: "Do you think handmade gifts are better than store-bought gifts? Why?", goldenIds: ["G21", "G25", "G06"], rabbitTip: "수제 선물 선택: 더 개인적이고 감동(G21) + 추억(G25)!", modelAnswer: "Yes, I think handmade gifts are more meaningful than store-bought gifts. First, a handmade gift is much more personal and shows real effort, which helps build a closer relationship. Second, it creates unforgettable memories that the receiver will treasure for a long time." }
      ]
    },
    {
      id: "P3-S27", topic: "워라밸 / 휴식 (Work-Life Balance)",
      intro: "Imagine that a business magazine is interviewing workers about work-life balance.",
      questions: [
        { qNum: 5, speakTime: 15, subType: "p3_q5_freq", subTypeName: "Q5: 빈도 / 습관 / 수단", question: "What do you usually do to unwind after a long day at work or school?", goldenIds: ["G01", "G02"], rabbitTip: "운동/유튜브/산책 + 스트레스 해소(G01, G02)!", modelAnswer: "After a long day, I usually take a hot shower and watch fun videos on YouTube. It relieves my stress and helps me recharge my batteries." },
        { qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건", question: "Do you prefer taking several short vacations or one long vacation a year?", goldenIds: ["G02", "G04"], rabbitTip: "짧은 휴가 여러 번 선택: 자주 재충전(G02, G04)!", modelAnswer: "I prefer taking several short vacations throughout the year. It gives me regular chances to take a break from my busy routine and avoid burnout." },
        { qNum: 7, speakTime: 30, subType: "p3_q7_adv", subTypeName: "Q7: 장단점 / 이유 2가지", question: "Why is maintaining a good work-life balance important for employees?", goldenIds: ["G05", "G31", "G46"], rabbitTip: "번아웃 방지/건강(G05, G31) + 업무 생산성 향상(G46)!", modelAnswer: "Maintaining a good work-life balance is essential for two reasons. First, without enough rest, people can easily burn out and harm their physical and mental health. Second, happy and well-rested employees have higher morale and better productivity at work." }
      ]
    },
    {
      id: "P3-S28", topic: "유튜브 / 팟캐스트 (YouTube & Podcasts)",
      intro: "Imagine that a media research group is surveying people about online video and audio content.",
      questions: [
        { qNum: 5, speakTime: 15, subType: "p3_q5_freq", subTypeName: "Q5: 빈도 / 습관 / 수단", question: "How often do you watch online videos or listen to podcasts?", goldenIds: ["G41", "G27"], rabbitTip: "매일 스마트폰으로(G41, G27)!", modelAnswer: "I watch YouTube videos every single day on my smartphone. It's part of my daily routine, especially during my commute and before bed." },
        { qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건", question: "What kind of online channels do you subscribe to the most?", goldenIds: ["G16", "G01"], rabbitTip: "영어 공부/정보 채널(G16) + 코미디/여행(G01)!", modelAnswer: "I mostly subscribe to English learning channels and travel vlogs. I can get a lot of useful information for free, and travel videos relieve my stress." },
        { qNum: 7, speakTime: 30, subType: "p3_q7_adv", subTypeName: "Q7: 장단점 / 이유 2가지", question: "What are the advantages of learning new things through online videos?", goldenIds: ["G06", "G27", "G30"], rabbitTip: "무료/저렴(G06) + 언제 어디서나 내 속도로(G27, G30)!", modelAnswer: "Learning through online videos has two great advantages. First, most videos are completely free, so I can save a lot of money compared to private academies. Second, I can watch them anytime, anywhere on my smartphone and pause or replay whenever I need." }
      ]
    },
    {
      id: "P3-S29", topic: "환경 / 재활용 (Environment & Recycling)",
      intro: "Imagine that an environmental group is interviewing citizens about eco-friendly habits.",
      questions: [
        { qNum: 5, speakTime: 15, subType: "p3_q5_freq", subTypeName: "Q5: 빈도 / 습관 / 수단", question: "What do you do in your daily life to protect the environment?", goldenIds: ["G41", "G06"], rabbitTip: "텀블러/에코백/분리수거 + 일상(G41)!", modelAnswer: "I always carry a reusable tumbler and an eco-bag when I go shopping. I also recycle plastic and paper carefully as part of my daily routine." },
        { qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건", question: "How can local governments encourage more people to recycle?", goldenIds: ["G10", "G26"], rabbitTip: "할인/보상 혜택(G10) + 집 근처 편리한 수거함(G26)!", modelAnswer: "Governments can place more recycling bins in convenient locations and offer small discounts or reward points to citizens who recycle actively." },
        { qNum: 7, speakTime: 30, subType: "p3_q7_opinion", subTypeName: "Q7: 찬반 / 가정 / 추천", question: "Do you think cafes should stop offering single-use plastic cups? Why?", goldenIds: ["G34", "G06"], rabbitTip: "Yes! 환경/건강(G34) + 텀블러 할인으로 돈 절약(G06)!", modelAnswer: "Yes, I agree that cafes should stop using single-use plastic cups. First, reducing plastic waste protects our environment and keeps our cities cleaner and healthier. Second, many cafes give discounts when customers bring their own tumblers, so people can save money too." }
      ]
    },
    {
      id: "P3-S30", topic: "자기계발 / 자격증 (Self-Improvement)",
      intro: "Imagine that a career coaching center is asking adults about self-improvement goals.",
      questions: [
        { qNum: 5, speakTime: 15, subType: "p3_q5_freq", subTypeName: "Q5: 빈도 / 습관 / 수단", question: "What new skill are you trying to learn or improve these days?", goldenIds: ["G47", "G39"], rabbitTip: "English speaking / computer skills + 커리어(G47)!", modelAnswer: "These days, I am working hard to improve my English speaking skills. It is essential for my future career and helps me feel more confident." },
        { qNum: 6, speakTime: 15, subType: "p3_q6_pref", subTypeName: "Q6: 선호 / 선택 / 조건", question: "Do you prefer studying alone or joining a study group?", goldenIds: ["G23", "G48"], rabbitTip: "스터디 그룹(G23, G48) 또는 혼자(G43, G30) 중 하나 확실히!", modelAnswer: "I prefer studying alone because I can focus much better without distractions and study at my own pace anytime I want." },
        { qNum: 7, speakTime: 30, subType: "p3_q7_adv", subTypeName: "Q7: 장단점 / 이유 2가지", question: "Why is lifelong learning important for working adults?", goldenIds: ["G47", "G50", "G36"], rabbitTip: "빠르게 변하는 세상 적응(G50) + 커리어 성장/시야 확장(G47, G36)!", modelAnswer: "Lifelong learning is very important for adults for two reasons. First, in today's fast-changing world, adapting quickly and learning new skills is the key to career success. Second, learning new things broadens our horizons and keeps our minds active and motivated." }
      ]
    }
  );

  // =========================================================================
  // PART 2 추가 5문항 (P2-08 ~ P2-12) -> 총 12장 실사 사진 (66개 Q3~Q4 조합!)
  // =========================================================================
  Q.part2.push(
    {
      id: "P2-08", subType: "p2_crowd_indoor", subTypeName: "다수 인물 (실내 공공장소)",
      title: "공항 터미널 여행객들", image: "assets/part2_airport_terminal.jpg",
      sceneSummary: "현대적인 공항 터미널 안에서 여러 여행객이 캐리어를 끌고 걸어가고, 왼쪽 두 사람은 출발 전광판을 보며, 유리창 밖으로 비행기가 보임.",
      rabbitSkeleton: {
        place: "This is a picture taken indoors at a modern airport terminal.",
        people: "There are many travelers walking through the terminal.",
        main: "In the foreground, several people are walking and pulling their rolling suitcases. On the left, two people are looking at a departure screen.",
        details: "In the background, there are large glass windows and an airplane outside.",
        closing: "Overall, everyone looks busy preparing for their trip."
      },
      keyVocab: ["airport terminal", "pulling suitcases", "looking at a screen", "large glass windows", "airplane outside"],
      modelAnswer: "This is a picture taken indoors at a modern airport terminal. There are many travelers in this picture. In the foreground, several people are walking across the floor while pulling their rolling suitcases. On the left side, two people are standing and looking up at a departure screen. In the background, I can see large glass windows with an airplane outside. Overall, everyone looks busy."
    },
    {
      id: "P2-09", subType: "p2_pair_indoor", subTypeName: "2~3인 소그룹 (실내)",
      title: "도서관에서 공부하는 두 사람", image: "assets/part2_library_study.jpg",
      sceneSummary: "밝은 공공 도서관 나무 테이블에 젊은 남녀 두 명이 앉아 책을 펴고 필기하고 있으며, 배경에 책이 가득한 높은 책장들이 있음.",
      rabbitSkeleton: {
        place: "This is a picture taken indoors at a bright library.",
        people: "There are two people studying together at a table.",
        main: "In the middle of the picture, a man and a woman are sitting at a wooden table. They are reading open books and taking notes.",
        details: "In the background, there are tall bookshelves filled with many books.",
        closing: "Overall, they look very quiet and focused."
      },
      keyVocab: ["at a library", "sitting at a wooden table", "reading open books", "taking notes", "tall bookshelves"],
      modelAnswer: "This is a picture taken indoors at a bright public library. There are two people in this picture, a man and a woman. They are sitting at a wooden study table, reading open books, and taking notes. In the background, I can see tall bookshelves filled with many books. Overall, the library looks peaceful and they look very focused."
    },
    {
      id: "P2-10", subType: "p2_single_indoor", subTypeName: "1인 중심 (실내)",
      title: "마트 통로에서 장보는 여성", image: "assets/part2_supermarket_aisle.jpg",
      sceneSummary: "밝은 마트 통로에서 여성이 쇼핑 카트를 밀며 선반 위의 물건에 손을 뻗고 있고, 배경에 상품이 가득 진열된 선반과 신선 코너가 보임.",
      rabbitSkeleton: {
        place: "This is a picture taken indoors at a supermarket.",
        people: "There is a woman shopping in a grocery aisle.",
        main: "In the foreground, a woman is pushing a shopping cart and reaching for a product on a shelf.",
        details: "On both sides of the aisle, there are many shelves stocked with food and colorful produce in the background.",
        closing: "Overall, the store looks bright, clean, and well-stocked."
      },
      keyVocab: ["at a supermarket", "pushing a shopping cart", "reaching for a product", "stocked shelves", "grocery aisle"],
      modelAnswer: "This is a picture taken indoors at a bright supermarket. In the foreground, a woman is pushing a shopping cart down an aisle. She is reaching out her hand to grab a product from a shelf. On both sides, there are neatly stocked shelves and colorful produce displays in the background. Overall, the supermarket looks very clean and organized."
    },
    {
      id: "P2-11", subType: "p2_crowd_outdoor", subTypeName: "다수 인물 (실외/거리/공원)",
      title: "버스 정류장에서 기다리는 직장인들", image: "assets/part2_bus_stop.jpg",
      sceneSummary: "맑은 날 도심 인도 버스 정류장 유리 지붕 아래 직장인 3명이 버스를 기다리고 있으며 한 명은 스마트폰을 보고 있고 배경에 도로와 나무가 보임.",
      rabbitSkeleton: {
        place: "This is a picture taken outdoors at a city bus stop.",
        people: "There are three commuters waiting for a bus.",
        main: "Under the glass shelter, three people wearing casual work clothes are standing and waiting. One of them is looking at a smartphone.",
        details: "In the background, I can see a city street, green trees, and buildings.",
        closing: "Overall, it looks like a calm and sunny morning."
      },
      keyVocab: ["at a bus stop", "waiting for a bus", "under a glass shelter", "looking at a smartphone", "city street and trees"],
      modelAnswer: "This is a picture taken outdoors at a city bus stop. There are three commuters waiting under a glass shelter. They are wearing smart-casual work clothes, and one person is checking a smartphone. In the background, there is a city street lined with green trees and buildings. Overall, everyone looks calm while waiting for their bus."
    },
    {
      id: "P2-12", subType: "p2_crowd_outdoor", subTypeName: "다수 인물 (실외/거리/공원)",
      title: "건설 현장에서 도면을 보는 작업자들", image: "assets/part2_construction_workers.jpg",
      sceneSummary: "야외 건설 현장에서 노란 안전모와 안전 조끼를 입은 작업자 2명이 함께 설계 도면을 보며 논의 중이고, 배경에 공사 중인 건물이 보임.",
      rabbitSkeleton: {
        place: "This is a picture taken outdoors at a construction site.",
        people: "There are two workers in this picture.",
        main: "In the foreground, two workers wearing yellow hard hats and safety vests are standing and looking at blueprints together.",
        details: "In the background, I can see a large building under construction under a bright sky.",
        closing: "Overall, they look very serious and focused on their work."
      },
      keyVocab: ["at a construction site", "wearing yellow hard hats", "safety vests", "looking at blueprints", "building under construction"],
      modelAnswer: "This is a picture taken outdoors at a construction site. In the foreground, there are two workers wearing yellow hard hats and safety vests. They are holding and looking at blueprints together while discussing the project. In the background, there is a building under construction. Overall, they look very professional and focused."
    }
  );
})();
