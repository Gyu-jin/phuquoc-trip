/* ============================================================
   여행 데이터 파일 — 일정/금액을 바꿀 때는 이 파일만 고치면 됩니다.
   고친 뒤:  git add -A  →  git commit -m "일정 수정"  →  git push
   (1~2분 뒤 사이트에 반영)

   ⚠ 이 파일은 인터넷에 공개됩니다.
     예약번호, 티켓번호, 여권 영문이름, 전화번호는 적지 마세요.
   ============================================================ */

window.TRIP = {
  title: "설아와 가을이 푸꾸옥 여행",
  subtitle: "우리 가족 베트남 푸꾸옥 여행",
  startDate: "2027-02-03",
  endDate: "2027-02-08",
  travelers: 5, // 인원 (명)

  // 메인 배너 이미지. 가족 사진으로 바꾸려면 images 폴더에 사진을 넣고
  // 아래를 "images/사진이름.jpg" 로 바꾸세요. (가로로 긴 사진 추천)
  bannerImage: "images/banner.jpg",
  bannerCredit: "배너 사진: 푸꾸옥 사오 비치 © Trantuonglam / Wikimedia Commons (CC BY-SA 4.0)", // 내 사진으로 바꾸면 "" 로 비우세요

  /* ---------- 항공 ---------- */
  flights: [
    {
      label: "가는 편",
      airline: "제주항공",
      flightNo: "7C2315",
      from: { code: "ICN", city: "인천", terminal: "제1터미널", date: "2027-02-03", time: "18:00" },
      to:   { code: "PQC", city: "푸꾸옥", terminal: "", date: "2027-02-03", time: "22:15" },
      duration: "6시간 15분",
      baggage: "위탁수하물 15kg",
      note: "출발 3시간 전(15:00)까지 공항 도착",
    },
    {
      label: "오는 편",
      airline: "썬 푸꾸옥 항공",
      flightNo: "9G456",
      from: { code: "PQC", city: "푸꾸옥", terminal: "", date: "2027-02-07", time: "21:40" },
      to:   { code: "ICN", city: "인천", terminal: "제1터미널", date: "2027-02-08", time: "04:55" },
      duration: "5시간 15분",
      baggage: "위탁수하물 1개",
      note: "출발 3시간 전(18:40)까지 공항 도착",
    },
  ],

  /* ---------- 숙소 ----------
     예약하면 아래 예시의 주석(//)을 지우고 내용을 채우세요.
     여러 곳이면 { } 블록을 복사해서 추가하면 됩니다. */
  stays: [
    // {
    //   name: "호텔 이름",
    //   checkIn: "2027-02-03",
    //   checkOut: "2027-02-07",
    //   room: "패밀리룸 2개",
    //   address: "주소",
    //   map: "https://maps.google.com/?q=호텔이름",
    //   note: "조식 포함",
    // },
  ],

  /* ---------- 날짜별 일정 ----------
     type: "flight"(비행) | "stay"(숙소) | "spot"(관광) | "food"(식사) | "move"(이동) | "etc"(기타)
     time, note, map 은 없으면 빼도 됩니다. */
  days: [
    {
      date: "2027-02-03",
      title: "출발",
      items: [
        { time: "15:00", type: "move", title: "인천공항 제1터미널 도착", note: "출국 수속" },
        { time: "18:00", type: "flight", title: "인천 출발 (제주항공 7C2315)" },
        { time: "22:15", type: "flight", title: "푸꾸옥 도착", note: "현지 시각 기준" },
      ],
    },
    { date: "2027-02-04", title: "", items: [] },
    { date: "2027-02-05", title: "", items: [] },
    { date: "2027-02-06", title: "", items: [] },
    {
      date: "2027-02-07",
      title: "귀국",
      items: [
        { time: "18:40", type: "move", title: "푸꾸옥 공항 도착", note: "출국 수속" },
        { time: "21:40", type: "flight", title: "푸꾸옥 출발 (썬 푸꾸옥 항공 9G456)" },
      ],
    },
    {
      date: "2027-02-08",
      title: "도착",
      items: [
        { time: "04:55", type: "flight", title: "인천 도착", note: "제1터미널" },
      ],
    },
  ],

  /* ---------- 예약 체크리스트 ----------
     status: "미예약" | "예약완료" | "결제완료"
     deadline: 이 날짜까지 예약하기 (없으면 "" 로 비우기)
     예약하면 status 만 바꾸면 됩니다. 항목은 { } 줄을 복사해서 추가하세요.
     ※ 아래 마감일은 Claude가 임의로 정한 추정치입니다. 실제 계획에 맞게 고치세요. */
  bookings: [
    { name: "항공권 (왕복)", status: "결제완료", deadline: "", note: "제주항공 · 썬 푸꾸옥 항공" },
    { name: "숙소", status: "미예약", deadline: "2026-12-31", note: "2/3 ~ 2/7, 4박" },
    { name: "공항 픽업", status: "미예약", deadline: "2027-01-20", note: "2/3 밤 22:15 도착 · 5인 + 짐" },
    { name: "투어", status: "미예약", deadline: "2027-01-20", note: "2~4일차 일정 정한 뒤 예약" },
    { name: "eSIM / 유심", status: "미예약", deadline: "2027-01-31", note: "" },
    { name: "여행자보험", status: "미예약", deadline: "2027-02-02", note: "출발 전날까지 가입" },
  ],

  /* ---------- 예약 금액 ----------
     category: "항공" | "숙소" | "관광" | "교통" | "기타" (자유롭게 써도 됨)
     paid: true(결제 완료) / false(결제 예정) */
  costs: [
    { category: "항공", name: "가는 편 · 제주항공 (5인)", amount: 897000, paid: true },
    { category: "항공", name: "오는 편 · 썬 푸꾸옥 항공 (5인)", amount: 2032100, paid: true },
  ],
};
