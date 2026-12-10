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
    {
      name: "뉴월드 푸꾸옥 리조트 (New World Phu Quoc Resort)",
      checkIn: "2027-02-03",
      checkOut: "2027-02-07",
      room: "객실 타입 확인 필요", // 예약 접수 메일에 옵션 정보가 비어 있음
      address: "푸꾸옥 남부 켐 비치(Bai Khem) · 공항에서 차로 약 20~30분",
      map: "https://maps.google.com/?q=New+World+Phu+Quoc+Resort",
      note: "트립온 예약 · 조식 포함 여부 확인 필요",
    },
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
        { time: "23:00", type: "move", title: "리조트로 이동", note: "차로 약 20~30분 · 픽업 차량 또는 그랩 7인승 (픽업 예약 여부 확인 필요)" },
        { time: "23:30", type: "stay", title: "뉴월드 푸꾸옥 리조트 체크인", note: "늦은 도착이라 리조트에 미리 알려두기" },
      ],
    },
    {
      date: "2027-02-04",
      title: "리조트 휴식 + 선셋타운 일몰",
      items: [
        { time: "08:30", type: "food", title: "조식", note: "전날 늦게 도착해서 느긋하게 (추천안)" },
        { time: "10:00", type: "spot", title: "리조트 수영장 · 켐 비치", note: "오전은 리조트에서 쉬기 (추천안)" },
        { time: "12:00", type: "food", title: "점심 (리조트 또는 근처)", note: "추천안" },
        { time: "13:00", type: "etc", title: "낮잠 · 휴식", note: "설아 낮잠 시간 (추천안)" },
        { time: "16:30", type: "move", title: "선셋타운으로 이동", note: "그랩으로 약 15~20분 (추측)" },
        { time: "17:30", type: "spot", title: "키스 브릿지 일몰 · 선셋타운 산책", note: "2월 일몰은 18시 전후 (추측)", map: "https://maps.google.com/?q=Kiss+Bridge+Phu+Quoc" },
        { time: "18:30", type: "food", title: "선셋타운 저녁", note: "추천안" },
        { time: "19:30", type: "etc", title: "(선택) 바다 쇼 관람 후 리조트 복귀", note: "Symphony of the Sea 19:30, Kiss of the Sea 21:00 · 아이가 피곤하면 생략" },
      ],
    },
    {
      date: "2027-02-05",
      title: "혼텀섬 케이블카",
      items: [
        { time: "08:00", type: "food", title: "조식" },
        { time: "09:00", type: "move", title: "케이블카역(안터이)으로 이동", note: "리조트에서 가까운 편 · 그랩 (추측)", map: "https://maps.google.com/?q=Hon+Thom+Cable+Car+Station" },
        { time: "09:30", type: "spot", title: "혼텀 케이블카 탑승", note: "편도 약 15분 · 키 1m 미만 아이 무료 · 운행 시간은 현장 확인" },
        { time: "10:00", type: "spot", title: "혼텀섬 해변 · 유아용 놀이시설", note: "어른들은 무리한 놀이기구 대신 해변·그늘에서 쉬기 (추천안)" },
        { time: "12:00", type: "food", title: "섬에서 점심", note: "추천안" },
        { time: "13:30", type: "move", title: "케이블카로 복귀 → 리조트", note: "오후 운행 13:30~14:00, 15:30~17:30 (2026년 기준, 바뀔 수 있음)" },
        { time: "15:00", type: "etc", title: "리조트 휴식 · 수영", note: "추천안" },
        { time: "18:30", type: "food", title: "리조트 저녁", note: "추천안" },
      ],
    },
    {
      date: "2027-02-06",
      title: "빈펄 사파리 + 야시장",
      items: [
        { time: "08:00", type: "food", title: "조식" },
        { time: "08:30", type: "move", title: "북부로 이동 (차량 대절 추천)", note: "약 1시간 이상 (추측) · 카시트 필요하면 미리 요청" },
        { time: "09:30", type: "spot", title: "빈펄 사파리", note: "버스 사파리 + 걷는 구역 · 유모차 챙기기 (추천안)", map: "https://maps.google.com/?q=Vinpearl+Safari+Phu+Quoc" },
        { time: "12:30", type: "food", title: "점심", note: "추천안" },
        { time: "14:00", type: "etc", title: "즈엉동 쪽 카페 · 휴식", note: "설아는 차에서 낮잠 (추천안)" },
        { time: "17:00", type: "food", title: "즈엉동 야시장 저녁", note: "추천안", map: "https://maps.google.com/?q=Phu+Quoc+Night+Market" },
        { time: "19:00", type: "move", title: "리조트 복귀", note: "약 30~40분 (추측) · 힘들면 이 날은 리조트 휴식으로 바꿔도 됨" },
      ],
    },
    {
      date: "2027-02-07",
      title: "체크아웃 · 귀국",
      items: [
        { time: "08:30", type: "food", title: "조식" },
        { time: "09:30", type: "spot", title: "마지막 수영 · 짐 정리", note: "추천안" },
        { time: "12:00", type: "stay", title: "체크아웃 · 짐 보관", note: "체크아웃 시간 확인 필요 · 레이트 체크아웃 요청해보기" },
        { time: "12:30", type: "food", title: "점심", note: "추천안" },
        { time: "14:00", type: "etc", title: "선셋타운 카페 또는 마사지", note: "출국 전 쉬는 시간 (추천안)" },
        { time: "17:00", type: "food", title: "이른 저녁", note: "추천안" },
        { time: "18:00", type: "move", title: "리조트에서 짐 찾아 공항 이동", note: "차로 약 20~30분" },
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

  /* ---------- 예약 금액 ----------
     category: "항공" | "숙소" | "관광" | "교통" | "기타" (자유롭게 써도 됨)
     paid: true(결제 완료) / false(결제 예정) */
  costs: [
    { category: "항공", name: "가는 편 · 제주항공 (5인)", amount: 897000, paid: true },
    { category: "항공", name: "오는 편 · 썬 푸꾸옥 항공 (5인)", amount: 2032100, paid: true },
    { category: "숙소", name: "뉴월드 푸꾸옥 리조트 4박 (트립온)", amount: 4805603, paid: true },
  ],
};
