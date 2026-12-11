/* ============================================================
   여행 데이터 파일 — 일정/금액을 바꿀 때는 이 파일만 고치면 됩니다.
   고친 뒤:  git add -A  →  git commit -m "일정 수정"  →  git push
   (1~2분 뒤 사이트에 반영)

   ⚠ 이 파일은 인터넷에 공개됩니다.
     예약번호, 티켓번호, 여권 영문이름, 가족 개인 전화번호는 적지 마세요.
     (영사관·병원 같은 공공 연락처는 괜찮습니다)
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
      pnr: "이티켓 참고", // 공개 사이트라 번호는 넣지 않음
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
      pnr: "이티켓 참고", // 공개 사이트라 번호는 넣지 않음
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
      room: "프리미엄 빌라 · 조식 포함",
      address: "푸꾸옥 남부 켐 비치(Bai Khem) · 공항에서 차로 약 20~30분",
      map: "https://maps.google.com/?q=New+World+Phu+Quoc+Resort",
      note: "트립온 예약",
      image: "https://i0.wp.com/phuquoc.newworldhotels.com/wp-content/uploads/2025/05/NWPQ_final_1.jpg?resize=1200%2C800&ssl=1",
      imageCredit: "사진: New World Phu Quoc Resort 공식 사이트", // 내 사진으로 바꾸려면 images 폴더에 넣고 image: "images/사진.jpg"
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
      title: "리조트 휴식 + 즈엉동 야시장",
      items: [
        { time: "08:30", type: "food", title: "조식", note: "전날 늦게 도착해서 느긋하게" },
        { time: "10:00", type: "spot", title: "리조트 수영장 · 켐 비치", note: "낮에는 리조트에서 쉬기" },
        { time: "12:00", type: "food", title: "점심 (리조트 또는 근처)" },
        { time: "13:00", type: "etc", title: "낮잠 · 휴식", note: "설아 낮잠 시간" },
        { time: "16:30", type: "move", title: "즈엉동 야시장으로 이동", note: "차로 약 30~40분 (추측) · 그랩 7인승" },
        { time: "17:30", type: "food", title: "즈엉동 야시장 구경 · 저녁", note: "해산물·길거리 음식 · 사람 많으니 유모차보다 아기띠 추천 (추천안)", map: "https://maps.google.com/?q=Phu+Quoc+Night+Market" },
        { time: "19:30", type: "move", title: "리조트 복귀", note: "약 30~40분 (추측)" },
      ],
    },
    {
      date: "2027-02-05",
      title: "북부: 사파리 · 빈원더스 · 그랜드월드",
      items: [
        { time: "07:30", type: "food", title: "조식", note: "조금 일찍" },
        { time: "08:15", type: "move", title: "북부로 이동 (차량 대절 추천)", note: "약 1시간 이상 (추측) · 카시트 필요하면 미리 요청 · 토요일(2/6)과 바꿔도 됨" },
        { time: "09:30", type: "spot", title: "빈펄 사파리", note: "버스 사파리 + 걷는 구역 · 유모차 챙기기", map: "https://maps.google.com/?q=Vinpearl+Safari+Phu+Quoc" },
        { time: "12:00", type: "food", title: "점심", note: "사파리 또는 빈원더스 안에서 (추천안)" },
        { time: "13:00", type: "spot", title: "빈원더스", note: "09:00~19:30 운영, 구역별로 더 일찍 닫음 · 유아용 구역 위주, 설아 낮잠은 유모차에서 (추천안)", map: "https://maps.google.com/?q=VinWonders+Phu+Quoc" },
        { time: "16:30", type: "move", title: "그랜드월드로 이동", note: "빈원더스에서 가까움 (추측)" },
        { time: "17:00", type: "spot", title: "그랜드월드 산책 · 곤돌라", note: "해 질 무렵 조명 켜질 때가 예뻐요 (추천안)", map: "https://maps.google.com/?q=Grand+World+Phu+Quoc" },
        { time: "18:00", type: "food", title: "그랜드월드 저녁", note: "추천안" },
        { time: "19:30", type: "move", title: "리조트 복귀", note: "약 1시간 (추측) · 긴 하루라 무리되면 사파리나 빈원더스 중 하나만" },
      ],
    },
    {
      date: "2027-02-06",
      title: "혼텀 케이블카 + 선셋타운",
      items: [
        { time: "08:30", type: "food", title: "조식", note: "전날 북부 일정이 길었으니 느긋하게" },
        { time: "09:30", type: "spot", title: "리조트 수영장 · 휴식" },
        { time: "12:00", type: "food", title: "점심" },
        { time: "13:00", type: "move", title: "케이블카역(안터이)으로 이동", note: "그랩 (추측) · 설아는 차에서 낮잠", map: "https://maps.google.com/?q=Hon+Thom+Cable+Car+Station" },
        { time: "13:30", type: "spot", title: "혼텀 케이블카 탑승", note: "편도 약 15분 · 키 1m 미만 아이 무료 · 오후 운행 13:30~14:00 (2026년 기준, 현장 확인)" },
        { time: "14:00", type: "spot", title: "혼텀섬 풍경 · 해변", note: "놀이시설 없이 해변·그늘에서 쉬엄쉬엄" },
        { time: "16:00", type: "move", title: "케이블카로 복귀", note: "복귀 운행 15:30~17:30 · 마지막 케이블카 시간 꼭 확인" },
        { time: "16:30", type: "spot", title: "선셋타운 산책 · 키스 브릿지 일몰", note: "케이블카역 바로 옆 · 2월 일몰은 18시 전후 (추측)", map: "https://maps.google.com/?q=Kiss+Bridge+Phu+Quoc" },
        { time: "18:30", type: "food", title: "선셋타운 저녁" },
        { time: "19:30", type: "etc", title: "(선택) 바다 쇼 관람 후 리조트 복귀", note: "Symphony of the Sea 19:30, Kiss of the Sea 21:00 · 아이가 피곤하면 생략" },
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

  /* ---------- 예약 체크리스트 ----------
     status: "미예약" | "예약완료" | "결제완료"
     deadline: 이 날짜까지 예약하기 (없으면 "" 로 비우기)
     예약하면 status 만 바꾸면 됩니다. 항목은 { } 줄을 복사해서 추가하세요.
     ※ 아래 마감일은 Claude가 임의로 정한 추정치입니다. 실제 계획에 맞게 고치세요. */
  bookings: [
    { name: "항공권 (왕복)", status: "결제완료", deadline: "", note: "제주항공 · 썬 푸꾸옥 항공" },
    { name: "숙소", status: "결제완료", deadline: "", note: "뉴월드 푸꾸옥 리조트 · 2/3 ~ 2/7, 4박" },
    { name: "공항 픽업", status: "미예약", deadline: "2027-01-20", note: "2/3 밤 22:15 도착 · 5인 + 짐" },
    { name: "빈펄 사파리 입장권", status: "미예약", deadline: "2027-01-20", note: "2/5(금) 오전 · 5인 (설아는 키 기준 확인)" },
    { name: "빈원더스 입장권", status: "미예약", deadline: "2027-01-20", note: "2/5(금) 오후 · 사파리와 묶음 티켓 있는지 확인" },
    { name: "북부 하루 차량 대절", status: "미예약", deadline: "2027-01-20", note: "2/5(금) 리조트 ↔ 사파리·빈원더스·그랜드월드 · 카시트 요청" },
    { name: "혼텀 케이블카 티켓", status: "미예약", deadline: "2027-01-20", note: "2/6(토) 오후 · 키 1m 미만 무료" },
    { name: "eSIM / 유심", status: "미예약", deadline: "2027-01-31", note: "" },
    { name: "여행자보험", status: "미예약", deadline: "2027-02-02", note: "출발 전날까지 가입" },
  ],

  /* ---------- 예약 금액 ----------
     category: "항공" | "숙소" | "관광" | "교통" | "기타" (자유롭게 써도 됨)
     paid: true(결제 완료) / false(결제 예정) */
  costs: [
    { category: "항공", name: "가는 편 · 제주항공 (5인)", amount: 897000, paid: true },
    { category: "항공", name: "오는 편 · 썬 푸꾸옥 항공 (5인)", amount: 2032100, paid: true },
    { category: "숙소", name: "뉴월드 푸꾸옥 리조트 4박 (트립온)", amount: 4805603, paid: true },
  ],

  /* ---------- 준비물 ----------
     체크한 상태는 각자 휴대폰(브라우저)에만 저장됩니다. 가족끼리 공유되지는 않아요.
     항목을 추가하려면 items 에 "글자" 를 넣거나, 설명이 필요하면 { name: "...", tip: "..." } 로 쓰세요.
     2월 푸꾸옥: 건기, 낮 30~31℃ · 밤 22~23℃, 바다 28℃, 자외선 매우 강함(UV 11 이상). */
  packing: [
    {
      group: "서류 · 돈",
      icon: "🛂",
      items: [
        { name: "여권 (5명 모두)", tip: "입국일 기준 유효기간 6개월 이상 남아야 함 · 아이 여권도 꼭 확인" },
        { name: "여권 사본 · 여권 사진 2장", tip: "분실 대비. 휴대폰에도 사진으로 저장" },
        { name: "항공 e-티켓 (휴대폰 저장)" },
        { name: "숙소 예약 확인서" },
        { name: "가족관계증명서 (영문)", tip: "아이와 함께 출입국할 때 요청받을 수 있어 챙기면 안심 (필수 아님 · 추정)" },
        { name: "여행자 보험 가입 · 보험증서" },
        { name: "베트남 동(VND) 현금 약간 + 해외결제 카드" },
      ],
    },
    {
      group: "옷 · 물놀이",
      icon: "👕",
      items: [
        { name: "반팔 · 반바지 (넉넉히)", tip: "낮 30℃ 안팎, 아이들은 하루 2벌 이상" },
        { name: "얇은 긴팔 겉옷", tip: "비행기 · 에어컨 · 저녁 바닷바람" },
        { name: "수영복 · 래시가드", tip: "자외선이 강해 아이들은 래시가드 추천" },
        { name: "모자 · 선글라스" },
        { name: "아쿠아슈즈 · 샌들" },
        { name: "튜브 · 구명조끼 (아이용)" },
        { name: "방수팩 (휴대폰용)" },
        { name: "인천 도착(새벽 4:55)용 따뜻한 옷", tip: "2월 한국 새벽은 영하. 기내 가방에 패딩 · 외투" },
      ],
    },
    {
      group: "약 · 건강",
      icon: "💊",
      items: [
        { name: "선크림 (SPF50+)", tip: "아이용 따로" },
        { name: "모기 기피제", tip: "아이 나이에 맞는 제품으로" },
        { name: "해열제 · 감기약 (아이용 시럽 포함)" },
        { name: "지사제 · 소화제 · 정장제" },
        { name: "멀미약", tip: "배 투어나 차 이동 대비" },
        { name: "밴드 · 소독약 · 화상 연고 (알로에젤)" },
        { name: "체온계" },
        { name: "평소 먹는 약 · 처방전" },
      ],
    },
    {
      group: "전자기기",
      icon: "🔌",
      items: [
        { name: "휴대폰 충전기 · 보조배터리", tip: "보조배터리는 기내에만 (위탁 불가)" },
        { name: "멀티 어댑터", tip: "베트남 220V · 한국 플러그 대부분 그대로 사용 (추정, 예비로 1개)" },
        { name: "유심 · eSIM 또는 로밍" },
        { name: "아이 태블릿 · 이어폰", tip: "비행 6시간 대비" },
      ],
    },
    {
      group: "아이 용품",
      icon: "🧸",
      items: [
        { name: "물티슈 · 손소독제" },
        { name: "간식 · 기내용 장난감 · 색칠북" },
        { name: "목베개 · 담요 (야간 비행)", tip: "오는 편은 밤 비행이라 아이가 잘 수 있게" },
        { name: "아이 수영 기저귀 (필요하면)" },
      ],
    },
  ],

  /* ---------- 비상 연락처 ----------
     번호를 누르면 바로 전화가 걸립니다. 확인일: 2026-12-10 (출발 전 한 번 더 확인)
     unverified: true 이면 "확인 필요" 표시가 붙습니다. */
  contacts: [
    {
      group: "베트남 긴급 번호",
      icon: "🚨",
      note: "베트남 현지에서 휴대폰으로 바로 걸 수 있는 번호",
      items: [
        { name: "구급차", tel: "115" },
        { name: "경찰", tel: "113" },
        { name: "화재", tel: "114" },
      ],
    },
    {
      group: "대한민국 공관 · 영사",
      icon: "🇰🇷",
      note: "푸꾸옥은 남부 지역이라 주호치민 총영사관 담당",
      source: "https://overseas.mofa.go.kr/vn-hochiminh-ko/wpge/m_29824/index.do",
      items: [
        { name: "영사안전콜센터 (서울, 24시간)", tel: "+82-2-3210-0404", tip: "여권 분실 · 사건사고 · 통역 등 무엇이든. 제일 먼저 여기로" },
        { name: "주호치민 총영사관 · 긴급 (근무시간 외)", tel: "+84-93-850-0238", tip: "사건사고 · 긴급상황" },
        { name: "주호치민 총영사관 · 대표번호", tel: "+84-28-3822-5757", tip: "평일 08:30~12:00, 13:30~17:30" },
        { name: "주호치민 총영사관 · 여권 (분실 재발급)", tel: "+84-28-3824-2593", tip: "107 Nguyen Du, Ben Thanh Ward, HCMC" },
      ],
    },
    {
      group: "푸꾸옥 병원",
      icon: "🏥",
      items: [
        {
          name: "빈멕 푸꾸옥 국제병원 · 응급실 (24시간)",
          tel: "+84-297-398-5511",
          tip: "영어 가능 사립병원 · 바이다이(Bai Dai) 북쪽, 빈원더스 · 사파리 근처",
          map: "https://maps.google.com/?q=Vinmec+Phu+Quoc+International+Hospital",
          source: "https://www.vinmec.com/vie/bai-viet/danh-sach-trung-tam-cap-cuu-o-phu-quoc",
        },
        {
          name: "빈멕 푸꾸옥 국제병원 · 대표번호",
          tel: "+84-297-398-5588",
          source: "https://www.vinmec.com/eng/hospital/vinmec-phu-quoc-hospital",
        },
        {
          name: "푸꾸옥 종합병원 (공립) · 응급",
          tel: "+84-297-398-2236",
          tip: "즈엉동 시내 (128 Duong 30/4) · 베트남어 위주",
          map: "https://maps.google.com/?q=Phu+Quoc+General+Hospital",
          source: "https://www.vietnamtourism.com/en/health/phu-quoc",
          unverified: true,
        },
      ],
    },
  ],
};
