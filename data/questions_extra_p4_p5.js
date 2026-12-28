// 토익스피킹 IH 맞춤 30회분 확장팩 (Part 4 +24개 표 = 총 30개 표 90문항 / Part 5 +14문항 = 총 30문항)
(function () {
  const Q = window.TOSS_QUESTIONS;

  // Helper to keep 24 rich Part 4 tables clean & uniform
  function addP4(id, subType, subTypeName, title, subtitle, columns, rows, footnote, q8, q9, q10) {
    Q.part4.push({
      id, subType, subTypeName, title, subtitle, columns, rows, footnote,
      questions: [
        { qNum: 8, speakTime: 15, qType: "단순 정보 확인", ...q8 },
        { qNum: 9, speakTime: 15, qType: "오답 정정 / 변경 확인", ...q9 },
        { qNum: 10, speakTime: 30, qType: "2개 이상 복수 나열 (2회 재생)", ...q10 }
      ]
    });
  }

  // =========================================================================
  // PART 4 추가 24개 표 (P4-S07 ~ P4-S30) -> 총 30개 표 (6유형 x 5개 = 90문항!)
  // =========================================================================
  // --- 1) 컨퍼런스/워크숍 (+4 = 총 5개) ---
  addP4("P4-S07", "p4_conference", "컨퍼런스 / 워크숍 일정표",
    "Annual Green Energy Workshop", "Thursday, March 19 | City Tech Hall | Free Admission (Pre-registration required)",
    ["Time", "Session", "Speaker", "Room"],
    [
      ["9:30 AM - 10:30 AM", "Solar Power Basics", "Dr. Eric Han", "Room 101"],
      ["10:45 AM - 12:00 PM", "Smart Grid Systems", "Lisa Wong", "Room 102"],
      ["1:30 PM - 2:45 PM", "Battery Storage Trends *", "Dr. Eric Han", "Room 101"],
      ["3:00 PM - 4:00 PM", "Eco Policy Panel", "Mark Bell", "Main Auditorium"]
    ],
    "* Note: 'Battery Storage Trends' has been moved to Room 205.",
    { question: "When is the Green Energy Workshop being held, and is there an admission fee?", rabbitTip: "on Thursday, March 19 / Free admission.", modelAnswer: "The Green Energy Workshop will be held on Thursday, March 19, at City Tech Hall. Admission is free, but pre-registration is required." },
    { question: "I heard 'Battery Storage Trends' is in Room 101. Is that right?", rabbitTip: "별표(*) 확인! Room 205로 변경!", modelAnswer: "Actually, there has been a change. 'Battery Storage Trends' is no longer in Room 101; it has been moved to Room 205." },
    { question: "Could you tell me about all the sessions led by Dr. Eric Han?", rabbitTip: "Dr. Eric Han 2개 세션(오전 9:30, 오후 1:30 Room 205)!", modelAnswer: "Sure. There are two sessions led by Dr. Eric Han. First, from 9:30 a.m. to 10:30 a.m., he will lead 'Solar Power Basics' in Room 101. Second, from 1:30 p.m. to 2:45 p.m., he will lead 'Battery Storage Trends' in Room 205." }
  );

  addP4("P4-S08", "p4_conference", "컨퍼런스 / 워크숍 일정표",
    "Small Business Leadership Seminar", "Saturday, June 13 | Plaza Hotel | Fee: $40 (Snacks included)",
    ["Time", "Topic", "Presenter", "Hall"],
    [
      ["10:00 AM - 11:00 AM", "Hiring Great Talent", "Amy Cho", "Emerald Room"],
      ["11:15 AM - 12:15 PM", "Budget Planning 101 *", "John Reed", "Sapphire Room"],
      ["1:30 PM - 2:30 PM", "Customer Loyalty Tips", "Amy Cho", "Emerald Room"],
      ["2:45 PM - 3:45 PM", "Social Media Ads", "Paul Kim", "Sapphire Room"]
    ],
    "* Update: 'Budget Planning 101' has been canceled due to presenter illness.",
    { question: "Where is the seminar taking place, and how much does it cost?", rabbitTip: "at Plaza Hotel / $40.", modelAnswer: "The seminar is taking place at Plaza Hotel on Saturday, June 13. The fee is 40 dollars, and snacks are included." },
    { question: "I plan to attend 'Budget Planning 101' at 11:15 a.m. Is it still on?", rabbitTip: "취소됨(has been canceled)!", modelAnswer: "Actually, there has been a change. 'Budget Planning 101' has been canceled due to the presenter's illness." },
    { question: "Can you give me the details of all sessions presented by Amy Cho?", rabbitTip: "Amy Cho 2개 세션(10:00, 1:30)!", modelAnswer: "Of course. Amy Cho is presenting two sessions in the Emerald Room. First, from 10:00 a.m. to 11:00 a.m., she will present 'Hiring Great Talent.' Second, from 1:30 p.m. to 2:30 p.m., she will present 'Customer Loyalty Tips.'" }
  );

  addP4("P4-S09", "p4_conference", "컨퍼런스 / 워크숍 일정표",
    "UX Design Summit 2026", "Monday, September 7 | Metro Design Center | Ticket: $120",
    ["Time", "Session", "Speaker", "Location"],
    [
      ["9:00 AM - 10:15 AM", "Mobile App Design", "Chris Park", "Studio A"],
      ["10:30 AM - 11:45 AM", "User Testing Workshop", "Nina Patel", "Studio B"],
      ["1:30 PM - 2:45 PM", "Accessibility in Design", "Chris Park", "Studio A"],
      ["3:00 PM - 4:30 PM", "Portfolio Review *", "All Mentors", "Lounge"]
    ],
    "* Note: Portfolio Review requires bringing a printed portfolio or laptop.",
    { question: "When is the UX Design Summit, and how much is the ticket?", rabbitTip: "on Monday, September 7 / $120.", modelAnswer: "The UX Design Summit will be held on Monday, September 7, at Metro Design Center. The ticket costs 120 dollars." },
    { question: "Do I need to bring anything for the Portfolio Review at 3:00 p.m., or is nothing required?", rabbitTip: "별표 주석! printed portfolio or laptop 필요!", modelAnswer: "Actually, you do need to bring something. The Portfolio Review requires bringing either a printed portfolio or a laptop." },
    { question: "Could you tell me about all the sessions in Studio A?", rabbitTip: "Studio A 2개 세션(9:00, 1:30)!", modelAnswer: "Sure. There are two sessions in Studio A, both led by Chris Park. First, from 9:00 a.m. to 10:15 a.m., there is 'Mobile App Design.' Second, from 1:30 p.m. to 2:45 p.m., there is 'Accessibility in Design.'" }
  );

  addP4("P4-S10", "p4_conference", "컨퍼런스 / 워크숍 일정표",
    "Global HR Innovation Forum", "Wednesday, October 21 | Grand Convention Hall | Fee: $95",
    ["Time", "Program", "Host", "Room"],
    [
      ["9:30 AM - 10:45 AM", "Remote Work Policies", "Sarah Lim", "Hall 1"],
      ["11:00 AM - 12:00 PM", "Employee Wellness", "David Cole", "Hall 2"],
      ["1:30 PM - 2:30 PM", "AI in Recruiting *", "Sarah Lim", "Hall 1"],
      ["2:45 PM - 4:00 PM", "Closing Networking", "All Guests", "Sky Lounge"]
    ],
    "* Change: 'AI in Recruiting' will start 30 minutes later at 2:00 PM.",
    { question: "When and where is the Global HR Innovation Forum held?", rabbitTip: "on Wednesday, October 21 / at Grand Convention Hall.", modelAnswer: "It will be held on Wednesday, October 21, at Grand Convention Hall. The registration fee is 95 dollars." },
    { question: "Does 'AI in Recruiting' start at 1:30 p.m. as listed?", rabbitTip: "30분 지연 -> 2:00 p.m. 시작!", modelAnswer: "Actually, there has been a change. 'AI in Recruiting' will start 30 minutes later at 2:00 p.m." },
    { question: "Can you tell me about all sessions hosted by Sarah Lim?", rabbitTip: "Sarah Lim 2개 세션(9:30, 변경된 2:00)!", modelAnswer: "Certainly. Sarah Lim hosts two sessions in Hall 1. First, from 9:30 a.m. to 10:45 a.m., she hosts 'Remote Work Policies.' Second, she hosts 'AI in Recruiting,' which has been changed to start at 2:00 p.m." }
  );

  // --- 2) 출장/투어 일정표 (+4 = 총 5개) ---
  addP4("P4-S11", "p4_itinerary", "출장 / 투어 일정표",
    "Busan Client Visit Itinerary", "Traveler: Jihoon Kang | Date: Friday, May 15 | Train: KTX #105",
    ["Time", "Schedule", "Place", "Note"],
    [
      ["8:00 AM", "Depart Seoul Station", "Platform 5", "Car 3, Seat 12A"],
      ["10:45 AM", "Arrive Busan Station", "Exit 2", "Taxi to office"],
      ["11:30 AM - 1:00 PM", "Lunch Meeting", "Harbor Kitchen", "With Ms. Min"],
      ["2:00 PM - 3:30 PM", "Factory Tour *", "East Industrial Zone", "Safety helmet provided"],
      ["5:30 PM", "Return Train (KTX #142)", "Busan Station", "Arrives Seoul 8:15 PM"]
    ],
    "* Note: The Factory Tour has been shortened and will end at 3:00 PM.",
    { question: "What time does Jihoon's train leave Seoul Station, and which seat is he in?", rabbitTip: "at 8:00 a.m. / Platform 5 / Car 3, Seat 12A.", modelAnswer: "Jihoon's train, KTX 105, departs Seoul Station at 8:00 a.m. from Platform 5. His seat is Car 3, Seat 12A." },
    { question: "Will the Factory Tour finish at 3:30 p.m.?", rabbitTip: "단축됨 -> 3:00 p.m. 종료!", modelAnswer: "Actually, there has been a change. The Factory Tour has been shortened and will end at 3:00 p.m." },
    { question: "Could you tell me about both of Jihoon's train rides on Friday?", rabbitTip: "가는 기차(KTX 105, 8:00 AM) + 오는 기차(KTX 142, 5:30 PM)!", modelAnswer: "Sure. First, he takes KTX 105 departing Seoul Station at 8:00 a.m. and arriving in Busan at 10:45 a.m. Second, his return train is KTX 142 departing Busan Station at 5:30 p.m. and arriving in Seoul at 8:15 p.m." }
  );

  addP4("P4-S12", "p4_itinerary", "출장 / 투어 일정표",
    "Jeju Island One-Day Guided Tour", "Date: Sunday, August 9 | Guide: Mr. Hyun | Meeting Point: Hotel Lobby at 8:30 AM",
    ["Time", "Stop", "Activity", "Lunch / Fee"],
    [
      ["9:00 AM - 10:30 AM", "Hallim Park", "Botanical Garden Walk", "Included"],
      ["11:00 AM - 12:30 PM", "Hyeopjae Beach", "Free Time & Photos", "Free"],
      ["12:45 PM - 2:00 PM", "Seaside Grill", "Seafood Lunch", "Included"],
      ["2:30 PM - 4:00 PM", "Tea Museum *", "Green Tea Tasting", "Included"],
      ["4:30 PM - 5:30 PM", "Local Market", "Souvenir Shopping", "Personal expense"]
    ],
    "* Update: The Tea Museum is closed for repairs; we will visit the Folk Village instead.",
    { question: "Where and when should tour guests meet the guide?", rabbitTip: "at the Hotel Lobby at 8:30 a.m. on Sunday, August 9.", modelAnswer: "Guests should meet the guide, Mr. Hyun, at the hotel lobby at 8:30 a.m. on Sunday, August 9." },
    { question: "Are we visiting the Tea Museum at 2:30 p.m.?", rabbitTip: "휴관 -> Folk Village로 대체!", modelAnswer: "Actually, there has been a change. The Tea Museum is closed for repairs, so we will visit the Folk Village instead from 2:30 p.m. to 4:00 p.m." },
    { question: "Could you tell me about all the morning stops before lunch?", rabbitTip: "오전 일정 2개(Hallim Park, Hyeopjae Beach)!", modelAnswer: "Of course. There are two morning stops before lunch. First, from 9:00 a.m. to 10:30 a.m., we will walk through the botanical garden at Hallim Park. Second, from 11:00 a.m. to 12:30 p.m., we will have free time and take photos at Hyeopjae Beach." }
  );

  addP4("P4-S13", "p4_itinerary", "출장 / 투어 일정표",
    "London Office Inspection Trip", "Traveler: Clara Jung | Date: Tuesday, November 17 | Hotel: Royal Park Hotel",
    ["Time", "Event", "Location", "Contact"],
    [
      ["9:00 AM - 10:30 AM", "Branch Orientation", "London HQ, Room 3A", "Mr. Oliver Scott"],
      ["11:00 AM - 12:30 PM", "Sales Review Meeting", "London HQ, Room 3A", "Sales Director"],
      ["12:45 PM - 2:00 PM", "Team Lunch", "Thames Cafe", "All Staff"],
      ["3:00 PM - 4:30 PM", "Retail Store Visit *", "Oxford Street Branch", "Ms. Emma Hall"]
    ],
    "* Note: Ms. Emma Hall is out of office; Mr. Liam Brown will host the Retail Store Visit.",
    { question: "Which hotel is Clara staying at, and what is her first morning event?", rabbitTip: "Royal Park Hotel / Branch Orientation at 9:00 a.m.", modelAnswer: "Clara is staying at the Royal Park Hotel. Her first event is the Branch Orientation from 9:00 a.m. to 10:30 a.m. in Room 3A." },
    { question: "Will Ms. Emma Hall host the Retail Store Visit at 3:00 p.m.?", rabbitTip: "담당자 변경 -> Mr. Liam Brown!", modelAnswer: "Actually, there has been a change. Ms. Emma Hall is out of the office, so Mr. Liam Brown will host the Retail Store Visit instead." },
    { question: "Can you tell me about all the meetings taking place at London HQ?", rabbitTip: "London HQ 회의 2개(9:00 Orientation, 11:00 Sales Review)!", modelAnswer: "Sure. There are two meetings at London HQ in Room 3A. First, from 9:00 a.m. to 10:30 a.m., there is the Branch Orientation with Mr. Oliver Scott. Second, from 11:00 a.m. to 12:30 p.m., there is the Sales Review Meeting with the Sales Director." }
  );

  addP4("P4-S14", "p4_itinerary", "출장 / 투어 일정표",
    "New Employee Campus Orientation Tour", "Date: Monday, March 2 | Guide: HR Team | Start: Main Lobby",
    ["Time", "Stop", "Building", "Details"],
    [
      ["9:30 AM - 10:15 AM", "Welcome Briefing", "Main Building", "ID card pickup"],
      ["10:30 AM - 11:30 AM", "R&D Lab Tour", "West Wing", "Product demo"],
      ["11:45 AM - 1:00 PM", "Welcome Lunch", "Cafeteria, 2F", "Free meal"],
      ["1:30 PM - 2:30 PM", "IT Setup Session *", "Main Building, Rm 202", "Laptop & email setup"]
    ],
    "* Update: The IT Setup Session has been moved to Room 208.",
    { question: "Where do new employees pick up their ID cards, and at what time?", rabbitTip: "Main Building / from 9:30 a.m. to 10:15 a.m.", modelAnswer: "New employees will pick up their ID cards during the Welcome Briefing from 9:30 a.m. to 10:15 a.m. in the Main Building." },
    { question: "Is the IT Setup Session taking place in Room 202?", rabbitTip: "Room 208로 변경!", modelAnswer: "Actually, there has been a change. The IT Setup Session has been moved from Room 202 to Room 208." },
    { question: "Could you tell me about all the events held in the Main Building?", rabbitTip: "Main Building 2개(9:30 Briefing, 1:30 IT Setup in Rm 208)!", modelAnswer: "Certainly. There are two events in the Main Building. First, from 9:30 a.m. to 10:15 a.m., there is the Welcome Briefing for ID card pickup. Second, from 1:30 p.m. to 2:30 p.m., there is the IT Setup Session, which has been moved to Room 208." }
  );

  // --- 3) 면접/채용 일정표 (+4 = 총 5개) ---
  addP4("P4-S15", "p4_interview", "면접 / 채용 일정표",
    "Software Engineer Interview Schedule", "Date: Thursday, April 16 | Location: Tech Tower, 8F | Lead: Mr. Jason Choi",
    ["Time", "Applicant", "Role", "Room"],
    [
      ["10:00 AM - 10:45 AM", "Mina Park", "Frontend Dev", "Room 801"],
      ["11:00 AM - 11:45 AM", "Alex Turner", "Backend Dev", "Room 802"],
      ["2:00 PM - 2:45 PM", "Sora Kim *", "Frontend Dev", "Room 801"],
      ["3:00 PM - 3:45 PM", "Ryan Lee", "QA Engineer", "Room 802"]
    ],
    "* Note: Sora Kim withdrew her application; the 2:00 PM slot is now open.",
    { question: "Who is leading the interviews, and on which floor are they held?", rabbitTip: "Mr. Jason Choi / on the 8th floor of Tech Tower.", modelAnswer: "Mr. Jason Choi is leading the interviews, and they are held on the 8th floor of Tech Tower." },
    { question: "Is Sora Kim coming for her interview at 2:00 p.m.?", rabbitTip: "지원 철회(withdrew)!", modelAnswer: "Actually, there has been a change. Sora Kim withdrew her application, so the 2:00 p.m. slot is now open." },
    { question: "Could you tell me about all the interviews scheduled in Room 802?", rabbitTip: "Room 802 2명(Alex Turner, Ryan Lee)!", modelAnswer: "Sure. There are two interviews scheduled in Room 802. First, Alex Turner is interviewing for the Backend Dev role from 11:00 a.m. to 11:45 a.m. Second, Ryan Lee is interviewing for the QA Engineer role from 3:00 p.m. to 3:45 p.m." }
  );

  addP4("P4-S16", "p4_interview", "면접 / 채용 일정표",
    "Summer Internship Interviews", "Date: Tuesday, May 26 | Location: Annex Building, 3F | HR Contact: Ms. Yoon",
    ["Time", "Candidate", "Department", "Interviewer"],
    [
      ["9:30 AM - 10:00 AM", "Hannah Song", "Marketing", "Mr. Kim"],
      ["10:15 AM - 10:45 AM", "Ben Adams", "Finance", "Ms. Park"],
      ["1:30 PM - 2:00 PM", "Chloe Han", "Marketing", "Mr. Kim"],
      ["2:15 PM - 2:45 PM", "Eric Seo *", "Operations", "Ms. Lee"]
    ],
    "* Change: Eric Seo's interview will be held online via video call.",
    { question: "When and where are the summer internship interviews being held?", rabbitTip: "on Tuesday, May 26 / Annex Building, 3rd floor.", modelAnswer: "They are being held on Tuesday, May 26, on the 3rd floor of the Annex Building." },
    { question: "Will Eric Seo visit the Annex Building in person at 2:15 p.m.?", rabbitTip: "화상 면접(online via video call)으로 변경!", modelAnswer: "Actually, there has been a change. Eric Seo will not visit in person; his interview will be held online via video call." },
    { question: "Can you tell me about all candidates applying for the Marketing department?", rabbitTip: "Marketing 2명(Hannah Song, Chloe Han)!", modelAnswer: "Certainly. There are two candidates applying for Marketing, both interviewed by Mr. Kim. First, Hannah Song is scheduled from 9:30 a.m. to 10:00 a.m. Second, Chloe Han is scheduled from 1:30 p.m. to 2:00 p.m." }
  );

  addP4("P4-S17", "p4_interview", "면접 / 채용 일정표",
    "Hotel Staff Hiring Day", "Date: Friday, July 3 | Location: Grand Hotel, Banquet Room B",
    ["Time", "Candidate", "Position", "Note"],
    [
      ["10:00 AM", "Olivia Cruz", "Front Desk", "Bilingual"],
      ["10:30 AM", "Noah Park", "Concierge", "3 yrs exp."],
      ["11:00 AM", "Mia Kang *", "Front Desk", "Evening shift"],
      ["1:30 PM", "Liam Cho", "Event Staff", "Weekend only"]
    ],
    "* Note: Mia Kang's interview was moved to 2:00 PM.",
    { question: "Where is the Hotel Staff Hiring Day taking place?", rabbitTip: "at Grand Hotel in Banquet Room B on Friday, July 3.", modelAnswer: "The Hotel Staff Hiring Day is taking place on Friday, July 3, at Grand Hotel in Banquet Room B." },
    { question: "Is Mia Kang scheduled at 11:00 a.m.?", rabbitTip: "2:00 p.m.으로 변경!", modelAnswer: "Actually, there has been a change. Mia Kang's interview has been moved from 11:00 a.m. to 2:00 p.m." },
    { question: "Could you tell me about all applicants for the Front Desk position?", rabbitTip: "Front Desk 2명(Olivia Cruz 10:00, Mia Kang 변경 2:00)!", modelAnswer: "Sure. There are two applicants for the Front Desk position. First, Olivia Cruz is scheduled at 10:00 a.m., and she is bilingual. Second, Mia Kang applied for the evening shift, and her interview has been moved to 2:00 p.m." }
  );

  addP4("P4-S18", "p4_interview", "면접 / 채용 일정표",
    "Customer Support Team Interviews", "Date: Monday, October 5 | Location: Center Plaza, Suite 400",
    ["Time", "Applicant", "Shift Preference", "Interviewer"],
    [
      ["9:00 AM", "David Lim", "Morning", "Ms. Gomez"],
      ["9:45 AM", "Jenny Wu", "Night", "Mr. Shin"],
      ["1:00 PM", "Samira Ali", "Morning", "Ms. Gomez"],
      ["1:45 PM", "Tom Baker *", "Weekend", "Mr. Shin"]
    ],
    "* Update: Mr. Shin is sick; Ms. Gomez will interview Tom Baker instead.",
    { question: "When and where are the Customer Support interviews held?", rabbitTip: "on Monday, October 5 / at Center Plaza, Suite 400.", modelAnswer: "The interviews are held on Monday, October 5, at Center Plaza in Suite 400." },
    { question: "Will Mr. Shin interview Tom Baker at 1:45 p.m.?", rabbitTip: "면접관 변경 -> Ms. Gomez!", modelAnswer: "Actually, there has been a change. Mr. Shin is sick, so Ms. Gomez will interview Tom Baker at 1:45 p.m. instead." },
    { question: "Can you tell me about all applicants who prefer the Morning shift?", rabbitTip: "Morning shift 2명(David Lim 9:00, Samira Ali 1:00)!", modelAnswer: "Of course. Two applicants prefer the morning shift, and both will be interviewed by Ms. Gomez. First, David Lim is scheduled at 9:00 a.m. Second, Samira Ali is scheduled at 1:00 p.m." }
  );

  // --- 4) 수업/강좌 시간표 (+4 = 총 5개) ---
  addP4("P4-S19", "p4_class", "수업 / 강좌 시간표",
    "City Fitness Center - Group Classes", "Month: August | Member Fee: Free | Non-Member: $15 per class",
    ["Class", "Day & Time", "Instructor", "Studio"],
    [
      ["Morning Pilates", "Mon/Wed, 8:00 AM", "Clara Kim", "Studio A"],
      ["Spin Cycling *", "Tue/Thu, 6:30 PM", "Jake Ross", "Studio B"],
      ["Power Yoga", "Mon/Wed, 7:00 PM", "Clara Kim", "Studio A"],
      ["Zumba Dance", "Sat, 10:00 AM", "Sofia Cruz", "Studio B"]
    ],
    "* Notice: Spin Cycling is canceled this Thursday due to bike maintenance.",
    { question: "How much does a group class cost for non-members?", rabbitTip: "$15 per class (members are free).", modelAnswer: "For non-members, each class costs 15 dollars, while it is free for members." },
    { question: "Can I join the Spin Cycling class this Thursday evening?", rabbitTip: "목요일 취소(bike maintenance)!", modelAnswer: "Actually, Spin Cycling is canceled this Thursday due to bike maintenance, so you can't join this Thursday." },
    { question: "Could you tell me about all the classes taught by Clara Kim?", rabbitTip: "Clara Kim 2개(Morning Pilates, Power Yoga)!", modelAnswer: "Sure. Clara Kim teaches two classes in Studio A on Mondays and Wednesdays. First, she teaches Morning Pilates at 8:00 a.m. Second, she teaches Power Yoga at 7:00 p.m." }
  );

  addP4("P4-S20", "p4_class", "수업 / 강좌 시간표",
    "Global Language Academy - Evening Courses", "Term: Fall (8 Weeks) | Early Bird Discount: $20 off before Sept 1",
    ["Course", "Schedule", "Teacher", "Tuition"],
    [
      ["TOEIC Speaking Basic", "Mon/Wed, 7:00 PM", "Jenny Park", "$180"],
      ["Business English", "Tue/Thu, 7:30 PM", "Mark Lee", "$200"],
      ["TOEIC Speaking IH *", "Tue/Thu, 7:00 PM", "Jenny Park", "$190"],
      ["Travel Japanese", "Sat, 11:00 AM", "Yuki Sato", "$150"]
    ],
    "* Note: TOEIC Speaking IH is FULL; a new Saturday section opens next week.",
    { question: "How long is the fall term, and how can I get a discount?", rabbitTip: "8 weeks / $20 off if you register before September 1.", modelAnswer: "The fall term lasts 8 weeks. You can get a 20-dollar early bird discount if you register before September 1." },
    { question: "I'd like to enroll in the Tuesday/Thursday TOEIC Speaking IH class. Are seats available?", rabbitTip: "정원 마감(FULL)! 다음 주 토요일반 오픈!", modelAnswer: "I'm afraid the Tuesday and Thursday TOEIC Speaking IH class is currently full. However, a new Saturday section will open next week." },
    { question: "Could you give me all details about Jenny Park's courses?", rabbitTip: "Jenny Park 2개 강좌(Basic $180, IH $190 마감 주의)!", modelAnswer: "Certainly. Jenny Park teaches two courses. First, TOEIC Speaking Basic meets on Mondays and Wednesdays at 7:00 p.m. for 180 dollars. Second, TOEIC Speaking IH meets on Tuesdays and Thursdays at 7:00 p.m. for 190 dollars, though it is currently full." }
  );

  addP4("P4-S21", "p4_class", "수업 / 강좌 시간표",
    "Downtown Cooking School - Weekend Workshops", "Location: Chef Plaza, 2F | All ingredients & aprons provided",
    ["Workshop", "Day & Time", "Chef", "Price"],
    [
      ["French Baking", "Sat, 10:00 AM - 12:30 PM", "Chef Pierre", "$65"],
      ["Korean Home Cooking", "Sat, 2:00 PM - 4:30 PM", "Chef Min", "$55"],
      ["Homemade Pizza *", "Sun, 11:00 AM - 1:30 PM", "Chef Marco", "$60"],
      ["Dessert Tart Class", "Sun, 3:00 PM - 5:00 PM", "Chef Pierre", "$70"]
    ],
    "* Update: Homemade Pizza has been moved to 1:00 PM - 3:30 PM on Sunday.",
    { question: "Where is the cooking school located, and do I need to bring my own apron?", rabbitTip: "Chef Plaza, 2F / No, all ingredients and aprons are provided.", modelAnswer: "The cooking school is located on the 2nd floor of Chef Plaza. You don't need to bring an apron because all ingredients and aprons are provided." },
    { question: "Does the Homemade Pizza workshop start at 11:00 a.m. on Sunday?", rabbitTip: "1:00 p.m. ~ 3:30 p.m.으로 변경!", modelAnswer: "Actually, there has been a change. The Homemade Pizza workshop on Sunday has been moved to 1:00 p.m. to 3:30 p.m." },
    { question: "Can you tell me about all workshops led by Chef Pierre?", rabbitTip: "Chef Pierre 2개(French Baking 토요일, Dessert Tart 일요일)!", modelAnswer: "Sure. Chef Pierre leads two workshops. First, French Baking is on Saturday from 10:00 a.m. to 12:30 p.m. for 65 dollars. Second, the Dessert Tart Class is on Sunday from 3:00 p.m. to 5:00 p.m. for 70 dollars." }
  );

  addP4("P4-S22", "p4_class", "수업 / 강좌 시간표",
    "Tech Hub - Coding Bootcamp Mini-Courses", "Format: Hybrid (Room 301 or Zoom) | Certificate issued upon completion",
    ["Course", "Day & Time", "Instructor", "Fee"],
    [
      ["Python Basics", "Mon, 6:30 PM - 8:30 PM", "Dr. Seo", "$120"],
      ["Excel Data Analysis", "Wed, 6:30 PM - 8:30 PM", "Ms. Han", "$100"],
      ["Web Design HTML/CSS *", "Thu, 6:30 PM - 8:30 PM", "Mr. Kim", "$110"],
      ["AI Prompting 101", "Fri, 6:30 PM - 8:30 PM", "Dr. Seo", "$95"]
    ],
    "* Note: Web Design HTML/CSS will be held online via Zoom ONLY.",
    { question: "Will I receive a certificate after finishing a course, and where are in-person classes held?", rabbitTip: "Yes, certificate issued / Room 301.", modelAnswer: "Yes, a certificate is issued upon completion. In-person classes are held in Room 301, and you can also join via Zoom." },
    { question: "Can I attend Web Design HTML/CSS in person in Room 301?", rabbitTip: "Zoom 온라인 전용(Zoom ONLY)!", modelAnswer: "Actually, you can't attend in person. Web Design HTML/CSS will be held online via Zoom only." },
    { question: "Could you tell me about all courses taught by Dr. Seo?", rabbitTip: "Dr. Seo 2개(Python Basics 월요일 $120, AI Prompting 금요일 $95)!", modelAnswer: "Of course. Dr. Seo teaches two courses from 6:30 p.m. to 8:30 p.m. First, Python Basics is on Mondays for 120 dollars. Second, AI Prompting 101 is on Fridays for 95 dollars." }
  );

  // --- 5) 행사/축제 프로그램표 (+4 = 총 5개) ---
  addP4("P4-S23", "p4_event", "행사 / 축제 프로그램표",
    "Autumn Book & Coffee Festival", "Saturday, October 10 | Central Square | Admission: Free",
    ["Time", "Event", "Area", "Guest / Note"],
    [
      ["10:30 AM - 12:00 PM", "Used Book Market", "North Plaza", "Over 30 booths"],
      ["1:00 PM - 2:00 PM", "Author Book Signing", "Main Tent", "Author Grace Kim"],
      ["2:30 PM - 3:30 PM", "Latte Art Contest *", "Coffee Zone", "Free tasting"],
      ["4:00 PM - 5:30 PM", "Acoustic Guitar Live", "Main Tent", "Indie Band 'Leaf'"]
    ],
    "* Change: The Latte Art Contest will start at 3:00 PM instead of 2:30 PM.",
    { question: "When and where is the Autumn Book & Coffee Festival held, and how much is admission?", rabbitTip: "on Saturday, October 10 / at Central Square / Free.", modelAnswer: "The festival is held on Saturday, October 10, at Central Square, and admission is completely free." },
    { question: "Does the Latte Art Contest begin at 2:30 p.m.?", rabbitTip: "3:00 p.m.으로 변경!", modelAnswer: "Actually, there has been a change. The Latte Art Contest will start at 3:00 p.m. instead of 2:30 p.m." },
    { question: "Could you tell me about all the events taking place in the Main Tent?", rabbitTip: "Main Tent 2개(Author Book Signing 1:00, Acoustic Guitar Live 4:00)!", modelAnswer: "Sure. There are two events in the Main Tent. First, from 1:00 p.m. to 2:00 p.m., there is an Author Book Signing with Grace Kim. Second, from 4:00 p.m. to 5:30 p.m., Indie Band 'Leaf' will perform Acoustic Guitar Live." }
  );

  addP4("P4-S24", "p4_event", "행사 / 축제 프로그램표",
    "Winter Charity Concert", "Sunday, December 13 | Symphony Hall | Tickets: $30 (All proceeds donated)",
    ["Time", "Performance", "Performer", "Stage"],
    [
      ["5:00 PM - 5:30 PM", "Opening Choir", "Youth Chorus", "Main Stage"],
      ["5:45 PM - 6:30 PM", "Classical Piano Solo *", "Minho Park", "Main Stage"],
      ["6:45 PM - 7:15 PM", "Charity Auction", "Host Lisa Han", "Lobby"],
      ["7:30 PM - 8:30 PM", "Holiday Orchestra", "City Symphony", "Main Stage"]
    ],
    "* Update: Minho Park will perform a Violin Duet with Sora Lee instead of a Piano Solo.",
    { question: "How much are tickets for the Winter Charity Concert, and where do the proceeds go?", rabbitTip: "$30 / all proceeds donated to charity.", modelAnswer: "Tickets cost 30 dollars, and all proceeds will be donated to charity." },
    { question: "Is Minho Park performing a Classical Piano Solo at 5:45 p.m.?", rabbitTip: "프로그램 변경 -> Sora Lee와 Violin Duet!", modelAnswer: "Actually, there has been a change. Instead of a piano solo, Minho Park will perform a violin duet with Sora Lee at 5:45 p.m." },
    { question: "Could you tell me about the first and last performances on the Main Stage?", rabbitTip: "첫 공연(Opening Choir 5:00) + 마지막 공연(Holiday Orchestra 7:30)!", modelAnswer: "Certainly. First, from 5:00 p.m. to 5:30 p.m., the Youth Chorus will perform the Opening Choir. Finally, from 7:30 p.m. to 8:30 p.m., the City Symphony will perform the Holiday Orchestra." }
  );

  addP4("P4-S25", "p4_event", "행사 / 축제 프로그램표",
    "Spring Tech & Startup Expo", "Friday, April 24 | Expo Center, Hall A | Entry: $10 online / $15 at door",
    ["Time", "Activity", "Zone", "Details"],
    [
      ["10:00 AM - 11:30 AM", "Robot Demo Show", "Future Zone", "Interactive"],
      ["12:00 PM - 1:30 PM", "Startup Pitch Battle", "Center Stage", "10 teams"],
      ["2:00 PM - 3:00 PM", "VR Gaming Experience *", "Future Zone", "Age 12+"],
      ["3:30 PM - 4:30 PM", "Investor Q&A", "Center Stage", "Open seating"]
    ],
    "* Note: VR Gaming Experience requires a free timed ticket from the Info Desk.",
    { question: "How much is entry to the Expo if I buy a ticket online versus at the door?", rabbitTip: "$10 online / $15 at the door.", modelAnswer: "Entry costs 10 dollars if you buy your ticket online, and 15 dollars if you buy it at the door." },
    { question: "Can I just walk into the VR Gaming Experience without a ticket?", rabbitTip: "Info Desk에서 무료 지정시간 티켓 필요!", modelAnswer: "Actually, you can't just walk in. The VR Gaming Experience requires picking up a free timed ticket from the Info Desk." },
    { question: "Could you tell me about all activities happening on the Center Stage?", rabbitTip: "Center Stage 2개(Startup Pitch Battle 12:00, Investor Q&A 3:30)!", modelAnswer: "Sure. There are two activities on the Center Stage. First, from 12:00 p.m. to 1:30 p.m., there is the Startup Pitch Battle featuring 10 teams. Second, from 3:30 p.m. to 4:30 p.m., there is the Investor Q&A with open seating." }
  );

  addP4("P4-S26", "p4_event", "행사 / 축제 프로그램표",
    "Family Science Day", "Saturday, May 9 | National Science Museum | Free for kids under 12 ($12 adults)",
    ["Time", "Program", "Location", "Note"],
    [
      ["10:00 AM - 11:00 AM", "Space Planetarium Show", "Dome Theater", "Every hour"],
      ["11:30 AM - 12:30 PM", "Volcano Experiment", "Lab 2", "Hands-on"],
      ["1:30 PM - 2:30 PM", "Dinosaur Fossil Dig *", "Outdoor Yard", "Kids 5-10"],
      ["3:00 PM - 4:00 PM", "Magic Chemistry Show", "Dome Theater", "All ages"]
    ],
    "* Update: Due to wet grass, the Dinosaur Fossil Dig has been moved indoors to Lab 1.",
    { question: "How much does Family Science Day cost for adults and young children?", rabbitTip: "$12 for adults / free for kids under 12.", modelAnswer: "Admission is 12 dollars for adults, and it is free for children under 12." },
    { question: "Is the Dinosaur Fossil Dig taking place in the Outdoor Yard?", rabbitTip: "실내 Lab 1으로 이동!", modelAnswer: "Actually, there has been a change. Due to wet grass, the Dinosaur Fossil Dig has been moved indoors to Lab 1." },
    { question: "Can you tell me about all programs held in the Dome Theater?", rabbitTip: "Dome Theater 2개(Space Planetarium 10:00, Magic Chemistry 3:00)!", modelAnswer: "Of course. There are two programs in the Dome Theater. First, from 10:00 a.m. to 11:00 a.m., there is the Space Planetarium Show. Second, from 3:00 p.m. to 4:00 p.m., there is the Magic Chemistry Show for all ages." }
  );

  // --- 6) 이력서/경력표 (+4 = 총 5개) ---
  addP4("P4-S27", "p4_resume", "이력서 / 지원자 경력표",
    "Applicant Profile: Daniel Cho", "Applying for: Marketing Manager | Education: B.A. in Communications, Korea Univ. (2017)",
    ["Period", "Role", "Company", "Highlight"],
    [
      ["2017 - 2019", "Marketing Assistant", "BlueSky Media", "Managed social media"],
      ["2019 - 2022", "Brand Specialist", "FreshFood Co.", "Grew online sales 25%"],
      ["2022 - Present", "Senior Brand Lead", "UrbanStyle Inc.", "Leads team of 8"],
      ["Certifications", "Google Analytics (2021) *", "Google", "Active"]
    ],
    "* Additional Info: Won 'Best Digital Campaign' award in 2023.",
    { question: "When did Daniel Cho graduate, and what was his major?", rabbitTip: "in 2017 / Communications at Korea University.", modelAnswer: "Daniel Cho graduated from Korea University in 2017 with a degree in Communications." },
    { question: "I heard Daniel worked as a Marketing Assistant at FreshFood Co. Is that right?", rabbitTip: "오답 정정! FreshFood Co.에서는 Brand Specialist, BlueSky Media에서 Marketing Assistant!", modelAnswer: "Actually, you have the wrong information. At FreshFood Co., he worked as a Brand Specialist from 2019 to 2022. He worked as a Marketing Assistant at BlueSky Media." },
    { question: "Could you tell me about his certification and any awards he has won?", rabbitTip: "자격증(Google Analytics 2021) + 수상(별표 주석 2023 Best Digital Campaign)!", modelAnswer: "Sure. First, he earned his Google Analytics certification in 2021, and it is still active. Second, he won the 'Best Digital Campaign' award in 2023." }
  );

  addP4("P4-S28", "p4_resume", "이력서 / 지원자 경력표",
    "Applicant Profile: Emily Park", "Applying for: Hotel Manager | Education: B.S. in Hospitality, Busan Univ. (2019)",
    ["Period", "Position", "Hotel", "Achievement"],
    [
      ["2019 - 2021", "Front Desk Clerk", "Bayview Inn", "98% guest satisfaction"],
      ["2021 - 2024", "Guest Relations Lead", "Grand Harbor Hotel", "Trained 12 new staff"],
      ["2024 - Present", "Assistant Manager", "Skyline Resort", "Boosted VIP bookings 30%"],
      ["Languages", "English & Chinese *", "Fluent", "Certified"]
    ],
    "* Note: Available to start immediately; willing to relocate.",
    { question: "What position is Emily Park applying for, and where did she go to university?", rabbitTip: "Hotel Manager / Busan University (2019).", modelAnswer: "Emily Park is applying for the Hotel Manager position. She graduated from Busan University in 2019 with a degree in Hospitality." },
    { question: "I heard she worked at Grand Harbor Hotel as an Assistant Manager. Is that correct?", rabbitTip: "Grand Harbor에서는 Guest Relations Lead, 현재 Skyline Resort에서 Assistant Manager!", modelAnswer: "Actually, you have the wrong information. At Grand Harbor Hotel, she worked as a Guest Relations Lead. She currently works as an Assistant Manager at Skyline Resort." },
    { question: "Could you tell me about her language skills and availability to start?", rabbitTip: "언어(English & Chinese fluent) + 별표(즉시 출근 가능, 이주 가능)!", modelAnswer: "Certainly. First, she is fluent and certified in both English and Chinese. Second, she is available to start immediately and is willing to relocate." }
  );

  addP4("P4-S29", "p4_resume", "이력서 / 지원자 경력표",
    "Applicant Profile: Kevin Yoon", "Applying for: Data Analyst | Education: M.S. in Statistics, Yonsei Univ. (2020)",
    ["Period", "Title", "Organization", "Key Result"],
    [
      ["2020 - 2022", "Junior Analyst", "FinTech Plus", "Built weekly dashboards"],
      ["2022 - Present", "Data Specialist", "CloudRetail", "Automated 5 reports"],
      ["Skills", "Python, SQL, Tableau *", "Advanced", "5+ years"],
      ["Award (2023)", "Innovation Prize", "CloudRetail", "Best automation tool"]
    ],
    "* Note: Completed AWS Cloud Practitioner certification in 2024.",
    { question: "What is Kevin Yoon's educational background?", rabbitTip: "M.S. in Statistics from Yonsei University in 2020.", modelAnswer: "Kevin Yoon holds a Master's degree in Statistics from Yonsei University, which he earned in 2020." },
    { question: "Did Kevin win the Innovation Prize at FinTech Plus?", rabbitTip: "FinTech Plus가 아니라 CloudRetail에서 2023년 수상!", modelAnswer: "Actually, you have the wrong information. He won the Innovation Prize in 2023 at CloudRetail, not FinTech Plus." },
    { question: "Could you tell me about all of his technical skills and certifications?", rabbitTip: "기술(Python, SQL, Tableau) + 별표 자격증(2024 AWS Cloud Practitioner)!", modelAnswer: "Sure. First, he has advanced skills in Python, SQL, and Tableau with over five years of experience. Second, he completed his AWS Cloud Practitioner certification in 2024." }
  );

  addP4("P4-S30", "p4_resume", "이력서 / 지원자 경력표",
    "Applicant Profile: Grace Lim", "Applying for: Senior Graphic Designer | Education: B.F.A. in Visual Design (2018)",
    ["Period", "Position", "Agency", "Portfolio"],
    [
      ["2018 - 2020", "Junior Designer", "PixelWorks", "Created 40+ ad banners"],
      ["2020 - 2023", "UI/UX Designer", "BrightApp Studio", "Redesigned mobile app"],
      ["2023 - Present", "Lead Designer", "Nova Creative", "Manages 6 designers"],
      ["Awards", "Red Dot Winner (2022) *", "Design Award", "Mobile category"]
    ],
    "* Note: Portfolio website available upon request; freelance-friendly.",
    { question: "Where does Grace Lim currently work, and what is her role?", rabbitTip: "Nova Creative / Lead Designer (since 2023).", modelAnswer: "Grace Lim currently works at Nova Creative as a Lead Designer, where she manages six designers." },
    { question: "I heard she won the Red Dot Design Award in 2020. Is that right?", rabbitTip: "2020년이 아니라 2022년 수상!", modelAnswer: "Actually, you have the wrong information. She won the Red Dot Design Award in 2022, not 2020, in the mobile category." },
    { question: "Could you tell me about her previous two jobs before Nova Creative?", rabbitTip: "이전 경력 2개(2018-2020 PixelWorks, 2020-2023 BrightApp Studio)!", modelAnswer: "Of course. First, from 2018 to 2020, she worked as a Junior Designer at PixelWorks, creating over 40 ad banners. Second, from 2020 to 2023, she worked as a UI/UX Designer at BrightApp Studio, where she redesigned their mobile app." }
  );

  // =========================================================================
  // PART 5 추가 14문항 (P5-17 ~ P5-30) -> 총 30문항! IH 맞춤 쉬운 단어 + 만능문장
  // =========================================================================
  Q.part5.push(
    {
      id: "P5-17", subType: "p5_agree", subTypeName: "찬반형 (Agree / Disagree)",
      question: "Do you agree or disagree that taking regular breaks during work helps employees perform better?",
      recommendedStance: "Agree (동의 — 번아웃 방지/재충전 + 집중력/효율성)",
      goldenIds: ["G02", "G05", "G43", "G12"],
      rabbitOutline: { intro: "I completely agree that taking regular breaks helps employees perform better.", body1: "First, without enough rest, people burn out. Short breaks help recharge batteries.", body2: "Second, after a break, employees focus better and work more efficiently.", conclusion: "For these reasons, regular breaks improve work performance." },
      modelAnswer: "I completely agree that taking regular breaks during work helps employees perform better. First of all, without enough rest, people can easily burn out and lose motivation. Taking a short break helps me recharge my batteries and refresh my mind. For example, when I take a ten-minute walk after lunch, I feel much more energetic. Second of all, after resting, I can focus much better and get more work done in less time. For these reasons, I strongly believe regular breaks improve job performance."
    },
    {
      id: "P5-18", subType: "p5_agree", subTypeName: "찬반형 (Agree / Disagree)",
      question: "Do you agree or disagree that social media has a positive effect on personal relationships?",
      recommendedStance: "Agree (동의 — 언제 어디서나 소통/정보 + 새로운 인맥)",
      goldenIds: ["G27", "G20", "G24", "G11"],
      rabbitOutline: { intro: "I agree that social media has a positive effect on personal relationships.", body1: "First, I can stay in touch with friends anytime, anywhere on my smartphone.", body2: "Second, I can meet new people who share similar interests and expand my network.", conclusion: "Therefore, social media helps strengthen relationships." },
      modelAnswer: "I agree with the statement that social media has a positive effect on personal relationships. First of all, I can stay in touch with family and friends anytime and anywhere using my smartphone. Even when my friends live far away, seeing their photos keeps us updated and close. Second of all, social media helps me meet new people who share similar hobbies and expand my network. For example, I joined a running group online and made great friends. For these reasons, I believe social media positively affects relationships."
    },
    {
      id: "P5-19", subType: "p5_agree", subTypeName: "찬반형 (Agree / Disagree)",
      question: "Do you agree or disagree that traveling abroad is the best way to learn about other cultures?",
      recommendedStance: "Agree (동의 — 직접 경험 + 시야 확장/추억)",
      goldenIds: ["G37", "G38", "G36", "G25"],
      rabbitOutline: { intro: "I completely agree that traveling abroad is the best way to learn about other cultures.", body1: "First, it gives hands-on experience that you can't learn from books.", body2: "Second, meeting local people and trying local food broadens my horizons.", conclusion: "Therefore, traveling abroad is the best cultural education." },
      modelAnswer: "I completely agree that traveling abroad is the best way to learn about other cultures. First of all, traveling gives us valuable hands-on experience that we cannot learn from books or videos. When I visit another country, I can try traditional food, hear the local language, and experience daily life directly. Second of all, seeing how other people live broadens my horizons and gives me a new perspective. It also creates unforgettable memories. For these reasons, I strongly agree with this statement."
    },
    {
      id: "P5-20", subType: "p5_agree", subTypeName: "찬반형 (Agree / Disagree)",
      question: "Do you agree or disagree that reading books is better than watching TV for relaxing?",
      recommendedStance: "Disagree (반대 — TV/영상이 더 편하고 스트레스 해소 빠름)",
      goldenIds: ["G01", "G03", "G28", "G02"],
      rabbitOutline: { intro: "I disagree with the statement. I think watching TV is better for relaxing.", body1: "First, after a tiring day, watching TV is easier and relieves stress immediately.", body2: "Second, there is a wide variety of shows to enjoy with family and recharge.", conclusion: "For these reasons, watching TV is better for relaxation." },
      modelAnswer: "I disagree with the statement. I think watching TV is much better than reading books for relaxing. First of all, when I am tired and stressed out after work, reading requires concentration, while watching TV lets me feel comfortable and relieve my stress right away. Second of all, there is a wide variety of fun shows and movies to choose from, and I can enjoy them with my family to recharge my batteries. For these reasons, I believe watching TV is better for relaxing."
    },
    {
      id: "P5-21", subType: "p5_prefer", subTypeName: "양자택일형 (Preference A vs B)",
      question: "Do you prefer taking online classes or attending in-person classes? Explain your preference.",
      recommendedStance: "Online Classes (온라인 수업 — 통근 절약/유연한 일정 + 비용 절약)",
      goldenIds: ["G13", "G30", "G06", "G27"],
      rabbitOutline: { intro: "Between online classes and in-person classes, I strongly prefer online classes.", body1: "First, I don't waste time commuting and can study at my own pace anytime.", body2: "Second, online courses are much cheaper, so I can save a lot of money.", conclusion: "Therefore, online classes are the better option for me." },
      modelAnswer: "Between online classes and in-person classes, I strongly prefer taking online classes. First of all, online classes save a lot of time. I don't have to waste time commuting to school, and they offer flexible scheduling so I can study anytime and anywhere on my smartphone or laptop. Second of all, online courses are usually much cheaper than traditional classes, which helps me save a lot of money. For these reasons, I strongly prefer online classes."
    },
    {
      id: "P5-22", subType: "p5_prefer", subTypeName: "양자택일형 (Preference A vs B)",
      question: "When traveling, do you prefer following a detailed schedule or traveling spontaneously without a plan?",
      recommendedStance: "Detailed Schedule (계획 여행 — 시간 절약/효율성 + 스트레스 감소)",
      goldenIds: ["G15", "G11", "G16", "G09"],
      rabbitOutline: { intro: "Between a detailed schedule and no plan, I prefer following a detailed schedule.", body1: "First, everything is well-organized, so I can save time and see more places.", body2: "Second, I can check reviews and compare prices in advance to save money.", conclusion: "For these reasons, planning ahead makes trips much better." },
      modelAnswer: "Between following a detailed schedule and traveling without a plan, I strongly prefer following a detailed schedule. First of all, when everything is well-organized, the whole trip is smooth and quick, so I can save a lot of time and visit more famous places. Second of all, planning in advance lets me check customer reviews and compare hotel prices easily, which helps me save money and avoid unexpected stress. For these reasons, I prefer planned travel."
    },
    {
      id: "P5-23", subType: "p5_prefer", subTypeName: "양자택일형 (Preference A vs B)",
      question: "Do you prefer communicating with coworkers by email or in face-to-face meetings?",
      recommendedStance: "Face-to-Face (대면 소통 — 오해 감소/친밀감 + 빠른 문제 해결)",
      goldenIds: ["G21", "G22", "G23", "G11"],
      rabbitOutline: { intro: "Between email and face-to-face meetings, I prefer face-to-face communication.", body1: "First, face-to-face communication is more personal and causes less misunderstanding.", body2: "Second, we can share ideas freely and solve problems faster together.", conclusion: "Therefore, talking in person is much more effective." },
      modelAnswer: "Between email and face-to-face meetings, I strongly prefer face-to-face communication. First of all, talking in person is more personal, builds a closer relationship, and causes much less misunderstanding than reading plain text emails. Second of all, in a face-to-face meeting, we can share ideas freely, get immediate feedback, and solve problems together much faster. For these reasons, I prefer face-to-face communication at work."
    },
    {
      id: "P5-24", subType: "p5_prefer", subTypeName: "양자택일형 (Preference A vs B)",
      question: "Do you prefer eating at a familiar restaurant you know well or trying a brand-new restaurant?",
      recommendedStance: "Familiar Restaurant (단골 식당 — 실패 없음/편안함 + 시간 절약)",
      goldenIds: ["G03", "G11", "G07", "G45"],
      rabbitOutline: { intro: "Between a familiar restaurant and a new one, I prefer a familiar restaurant.", body1: "First, I already know the food is delicious and the price is reasonable, so I feel comfortable.", body2: "Second, I don't waste time searching reviews or waiting in long lines.", conclusion: "For these reasons, visiting a familiar restaurant is better." },
      modelAnswer: "Between a familiar restaurant and a brand-new restaurant, I prefer eating at a familiar restaurant. First of all, I already know that the food suits my taste and the price is reasonable, so I feel comfortable and never get disappointed. Second of all, going to my favorite spot saves a lot of time because I don't have to spend hours searching online reviews or worrying about bad service. For these reasons, I prefer familiar restaurants."
    },
    {
      id: "P5-25", subType: "p5_best", subTypeName: "최선선택 / 중요요소형 (Best Choice)",
      question: "When buying a new smartphone, which feature is most important to you: battery life, camera quality, or affordable price?",
      recommendedStance: "Battery Life (배터리 수명 — 언제 어디서나 사용 + 스트레스 감소)",
      goldenIds: ["G27", "G41", "G11", "G01"],
      rabbitOutline: { intro: "In my opinion, battery life is the most important feature when buying a smartphone.", body1: "First, I use my phone all day for work, news, and maps, so I need it to last.", body2: "Second, a strong battery saves time and stress because I don't need to carry chargers.", conclusion: "Therefore, long battery life matters most to me." },
      modelAnswer: "In my opinion, battery life is the most important feature when buying a new smartphone. First of all, using my smartphone is part of my daily routine. I use it anytime and anywhere for messaging, navigation, and getting useful information, so a dead battery causes huge inconvenience. Second of all, a long-lasting battery relieves my stress and saves time because I don't have to carry a heavy power bank or look for outlets. For these reasons, battery life is the most important factor."
    },
    {
      id: "P5-26", subType: "p5_best", subTypeName: "최선선택 / 중요요소형 (Best Choice)",
      question: "What is the best way for a new employee to adapt quickly to a company: asking coworkers for help, attending training sessions, or observing quietly?",
      recommendedStance: "Asking Coworkers for Help (동료에게 질문 — 빠른 실무 학습 + 관계 형성)",
      goldenIds: ["G21", "G48", "G11", "G23"],
      rabbitOutline: { intro: "In my opinion, asking coworkers for help is the best way to adapt quickly.", body1: "First, coworkers give practical advice and clear feedback, saving a lot of time.", body2: "Second, talking with colleagues builds closer relationships and a positive work environment.", conclusion: "For these reasons, asking coworkers is the best approach." },
      modelAnswer: "In my opinion, asking coworkers for help is the best way for a new employee to adapt quickly. First of all, experienced coworkers can give useful advice and clear feedback, which helps me learn my tasks much faster and avoid big mistakes. Second of all, asking questions naturally starts conversations and helps build closer relationships with my team. That creates a positive work environment where we can solve problems together. For these reasons, asking coworkers for help is the best way."
    },
    {
      id: "P5-27", subType: "p5_best", subTypeName: "최선선택 / 중요요소형 (Best Choice)",
      question: "Which is the most important factor when choosing an apartment to rent: low rent, safety, or proximity to public transportation?",
      recommendedStance: "Proximity to Public Transportation (대중교통 접근성 — 출퇴근 시간 절약 + 편리함)",
      goldenIds: ["G26", "G11", "G13", "G14"],
      rabbitOutline: { intro: "In my opinion, proximity to public transportation is the most important factor.", body1: "First, living near a subway station is very convenient and saves commuting time every day.", body2: "Second, I can use my extra free time productively for exercise or rest.", conclusion: "Therefore, easy access to public transit matters most." },
      modelAnswer: "In my opinion, proximity to public transportation is the most important factor when renting an apartment. First of all, living close to a subway or bus station is very convenient and accessible. I don't have to waste time walking far or getting stuck in traffic, so I can save a lot of time every single day. Second of all, saving commuting time lets me use my free time more productively for exercise, hobbies, or getting enough rest. For these reasons, location near public transit matters the most."
    },
    {
      id: "P5-28", subType: "p5_should", subTypeName: "가정 / 정책형 (Should / Would)",
      question: "Should schools teach financial management skills like budgeting and saving to high school students?",
      recommendedStance: "Yes (찬성 — 불필요한 지출 감소/돈 절약 + 미래 실전 준비)",
      goldenIds: ["G09", "G37", "G47", "G06"],
      rabbitOutline: { intro: "In my opinion, high schools should definitely teach financial management skills.", body1: "First, it helps students reduce unnecessary expenses and save money for the future.", body2: "Second, budgeting is a practical life skill that prepares them for adulthood.", conclusion: "For these reasons, financial education should be taught in schools." },
      modelAnswer: "In my opinion, high schools should definitely teach financial management skills like budgeting and saving. First of all, learning how to manage a budget helps young people reduce unnecessary expenses and save money from an early age. Many adults struggle with debt because they never learned these basics. Second of all, financial literacy is a valuable hands-on skill that prepares students for independent life and future career success. For these reasons, schools should teach financial management."
    },
    {
      id: "P5-29", subType: "p5_should", subTypeName: "가정 / 정책형 (Should / Would)",
      question: "Should companies allow employees to choose their own working hours (flexible hours)?",
      recommendedStance: "Yes (찬성 — 유연성/워라밸 + 생산성 및 직원 사기 상승)",
      goldenIds: ["G30", "G01", "G46", "G13"],
      rabbitOutline: { intro: "In my opinion, companies should allow employees to choose flexible working hours.", body1: "First, flexible scheduling lets employees avoid rush-hour traffic and relieve stress.", body2: "Second, people work when they focus best, which boosts morale and overall productivity.", conclusion: "Therefore, flexible hours benefit both workers and companies." },
      modelAnswer: "In my opinion, companies should definitely allow employees to choose flexible working hours. First of all, flexible scheduling helps workers avoid crowded rush-hour commutes, which saves time and relieves daily stress. For example, parents can drop off their kids at school without rushing. Second of all, everyone has different peak focus hours, so letting employees adjust their own pace boosts employee morale and increases overall productivity. For these reasons, I strongly support flexible working hours."
    },
    {
      id: "P5-30", subType: "p5_should", subTypeName: "가정 / 정책형 (Should / Would)",
      question: "Should cities create more car-free walking streets in downtown areas?",
      recommendedStance: "Yes (찬성 — 건강/신선한 공기 + 활기찬 분위기/지역 상권)",
      goldenIds: ["G34", "G31", "G44", "G01"],
      rabbitOutline: { intro: "In my opinion, cities should create more car-free walking streets downtown.", body1: "First, fewer cars mean cleaner air and safer spaces to walk, which is good for health.", body2: "Second, walking streets create a lively atmosphere where people relax and enjoy shops.", conclusion: "For these reasons, car-free streets make cities much better." },
      modelAnswer: "In my opinion, cities should create more car-free walking streets in downtown areas. First of all, reducing cars lowers air pollution and noise, so spending time outdoors in fresh air becomes much safer and healthier for everyone. Second of all, car-free streets create a lively and welcoming atmosphere where people can walk comfortably, relieve stress, and visit local cafes and shops. This also helps small businesses grow. For these reasons, I strongly support creating more car-free streets."
    }
  );
})();
