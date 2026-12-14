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
      seats: "좌석 6A~6E (나란히 5석, 사전좌석 지정)",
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
      seats: "좌석 31A·31B·31C·31H·31J (유료 3석 + 무료 2석)",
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
      room: "프리미엄 3베드룸 풀빌라 1채 · 조식 포함 (07:00~10:00, The Bay Kitchen)",
      address: "푸꾸옥 남부 켐 비치(Bai Khem) · 공항에서 차로 약 20~30분",
      map: "https://maps.google.com/?q=New+World+Phu+Quoc+Resort",
      note: "트립온 예약 확정 (바우처 프런트 제시) · 체크인 15:00 / 체크아웃 12:00 · 뗏 기간 의무 갈라디너 추가요금 있을 수 있음",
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
        { time: "17:30", type: "food", title: "즈엉동 야시장 구경 · 저녁", note: "⚠ 야시장 이전 논의 중이라 운영 여부 확인 필요 · 대안: 즈엉동 식당 또는 선셋타운 VuiFest 야시장 (아래 맛집 목록 참고) · 사람 많으니 유모차보다 아기띠 추천", map: "https://maps.google.com/?q=Phu+Quoc+Night+Market" },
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
        { time: "12:00", type: "stay", title: "체크아웃 · 짐 보관", note: "체크아웃 12:00 · 레이트 체크아웃 요청해보기" },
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
    { name: "좌석 지정 (왕복)", status: "결제완료", deadline: "", note: "가는 편 6A~6E · 오는 편 31A·31B·31C·31H·31J" },
    { name: "제주항공 사전 기내식", status: "미예약", deadline: "2027-01-31", note: "가는 편 7C2315 · 출발 72시간 전(1/31 18:00)까지 홈페이지·앱에서 신청, 일부 메뉴는 24시간 전까지" },
    { name: "숙소", status: "결제완료", deadline: "", note: "뉴월드 푸꾸옥 리조트 · 2/3 ~ 2/7, 4박 · 예약 확정 · 12/30까지만 무료 취소, 이후 환불 불가" },
    { name: "리조트에 뗏 갈라디너 여부 문의", status: "미예약", deadline: "2026-12-30", note: "바우처에 춘절 기간 의무 디너 추가요금 안내 · 무료 취소 마감 전에 트립온 카톡으로 확인" },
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
    { category: "항공", name: "가는 편 좌석 지정 · 제주항공 (5석)", amount: 75000, paid: true },
    { category: "항공", name: "오는 편 좌석 지정 · 썬 푸꾸옥 항공 (유료 3석)", amount: 45000, paid: true },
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
  /* ---------- 뗏(설) 안내 ----------
     우리 여행 기간이 베트남 설 연휴(뗏)와 겹칩니다. 확인일: 2026-12-11.
     level: "warn"(주의) | "info"(참고) · guess: true 면 "추측" 표시 */
  tetCheckedOn: "2026-12-11",
  tet: [
    { date: "", title: "공식 연휴 2/4(목) ~ 2/10(수), 설날은 2/6(토)", note: "섣달그믐(뗏 전날 밤)은 2/5(금). 우리 일정 전체가 연휴 한가운데예요.", level: "info", source: "https://e.vnexpress.net/news/news/vietnam-picks-7-day-tet-break-for-2027-over-10-day-option-5127825.html" },
    { date: "2027-02-04", title: "연휴 첫날: 로컬 가게가 하나둘 일찍 닫기 시작", note: "가족 식당·작은 가게는 며칠 일찍 닫는 곳이 많아요. 로컬 식당·야시장은 이날이 그나마 가장 무난해요.", level: "info", source: "https://junglebosstours.com/explorer/tourism-blog/vietnam-tet-2027" },
    { date: "2027-02-05", title: "그믐날: 저녁부터 로컬 식당 대부분 문 닫음 · 밤엔 차 잡기 어려움", note: "빈원더스·사파리·그랜드월드는 대형 관광지라 영업할 가능성이 높지만 뗏 운영시간은 아직 미공개. 자정 불꽃놀이로 붐비니 왕복 차량 대절하고 너무 늦지 않게 복귀 추천.", level: "warn", guess: true, source: "https://junglebosstours.com/explorer/tourism-blog/vietnam-tet-2027" },
    { date: "2027-02-06", title: "설날 당일: 작은 식당·로컬 카페 대부분 휴무 (설 1~3일)", note: "선셋타운·리조트·호텔 식당·체인점은 영업. 이날 식사는 선셋타운이나 리조트 안에서 해결하는 게 안전해요.", level: "warn", source: "https://junglebosstours.com/explorer/tourism-blog/vietnam-tet-2027" },
    { date: "2027-02-06", title: "혼텀 케이블카: 뗏 2~4일차(2/7~2/9)가 가장 붐빔", note: "2026년 공식 안내 기준 9:30~11:30, 14:00~16:00에 사람이 몰림. 온라인 예매 추천 · 1m 미만 무료, 1m~1.4m 아동요금.", level: "info", source: "https://sunworld.vn/en/hon-thom/travel-news/tat-tan-tat-how-to-buy-and-ticket-prices-Hon-Thom-Tet-Nguyen-Dan-2026-16223" },
    { date: "2027-02-07", title: "설 2일차: 로컬 가게는 아직 휴무", note: "점심·이른 저녁은 리조트, 호텔 레스토랑, 선셋타운 위주로. 공항 가는 길 식당은 영업 여부 전날 확인.", level: "warn", source: "https://junglebosstours.com/explorer/tourism-blog/vietnam-tet-2027" },
    { date: "", title: "즈엉동 야시장: 운영 여부 확인 필요", note: "박당 야시장 임대가 2025년 말 끝나 2026-02-28까지만 연장됐고, 2026-04에 '없애진 않고 이전 검토'라는 발표가 마지막. 대안: 선셋타운 VuiFest 야시장, 그랜드월드 야시장(17~22시).", level: "warn", source: "https://tienphong.vn/chu-tich-dac-khu-phu-quoc-khong-co-chuyen-dep-bo-cho-dem-post1832167.tpo" },
    { date: "", title: "그랩(Grab) 뗏 할증", note: "2026년 뗏에 Grab이 전국 할증을 붙였어요(금액은 앱에 표시). 2027년도 비슷할 것으로 예상 · 일부 식당도 '뗏 추가요금'을 붙일 수 있으니 메뉴판·영수증 확인.", level: "info", guess: true, source: "https://www.grab.com/vn/en/blog/driver/phuphi-tetbinhngo2026/" },
    { date: "", title: "관광객 몰림: 인기 식당은 예약", note: "2026년 뗏에는 푸꾸옥 호텔 95% 이상이 예약될 만큼 붐볐어요. 저녁 인기 식당은 미리 예약하거나 이른 시간에.", level: "info", source: "https://e.vnexpress.net/news/travel/places/asia-s-most-beautiful-island-braces-for-deluge-of-visitors-during-tet-holiday-5009381.html" },
    { date: "", title: "리조트 뗏 갈라디너·추가요금 여부 문의", note: "연휴 기간에 갈라디너를 의무로 붙이는 리조트가 있어요. 숙소에 미리 확인하면 좋아요.", level: "info", guess: true },
    { date: "", title: "현금은 출발 전에 · 세뱃돈(리시) 풍습", note: "연휴엔 ATM·환전소가 쉬거나 비는 경우가 있어 2/3 전에 준비. 아이에게 빨간 봉투로 2만~10만동 새 지폐를 주는 풍습이 있어요.", level: "info", source: "https://junglebosstours.com/explorer/tourism-blog/vietnam-tet-2027" },
  ],

  /* ---------- 일정별 맛집 ----------
     cat: "로컬" | "한식" | "해산물" | "카페" | "디저트" | "양식" (여러 개 가능)
     kid: 아이(매운 것 X)가 먹기 좋은 메뉴 · q: 구글 지도 검색어(사진·메뉴판 사진 보기용)
     tet: 뗏 기간 영업 정보 (없으면 "뗏 영업 미확인" 표시)
     photos: 실제 가게 사진 주소(저장소에 복사하지 않고 원본에서 불러옴) · photoCredit: 사진 출처
     ♥ 찜하기는 이 기기에만 저장돼요. 확인일: 2026-12-11. */
  food: [
    {
      date: "2027-02-04",
      title: "리조트 점심 · 켐 비치",
      note: "리조트에서 쉬는 날 점심. 숙소 안이나 차로 5~10분 거리 (추측)",
      places: [
        { name: "코코 비치 하우스", local: "Coco Beach House (뉴월드 리조트 안)", cat: ["로컬", "해산물"], menu: "와규 쌀국수, 분짜, 함닌 꽃게 국수, 스프링롤, 코코넛 새우 뚝배기", kid: "스프링롤 · 쌀국수(고추·라임 빼고)", info: "리조트 안 · 봉사료 5% + 세금 별도", tet: "리조트 식당이라 영업 예상", q: "Coco Beach House New World Phu Quoc Resort", source: "https://phuquoc.newworldhotels.com/en/wp-content/uploads/2025/10/CocoBeachHouse_EN_20250316.pdf", photos: ["https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7GvDlSQ7-lSDhoYDK_hiIxQxPmQDMMsU0SDBgTn-ON15eXEye9bH79Iy_G8NIrsPJOHaKDO0W2QYogOAHdldpqaKTpoJ138-ORbgMiyJ_kHdlnNc9EuD9ZlB71T_ZK_TjgEvINl9KQuY4=w640-h480-k-no", "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7GvAjEDUIgFqaavIIp4hkM5lua11nEiZx87YC4WXCuARioQoY_lTcUaZG7tO1tA7NToDAqFDSdf8_0zwspMlGXN-JxKQJx7ulmucgEt12sY1fg89fqwc2H80MfSwf9_cDzd2pT7f9ZgYKN=w640-h480-k-no"], photoCredit: "Google 지도 이용자" },
        { name: "루아 그릴 & 바", local: "LUA Grill & Bar (뉴월드 리조트 안)", cat: ["양식"], menu: "그릴·파스타·바", kid: "파스타 · 구운 닭고기", info: "리조트 안 · 버기로 이동", tet: "리조트 식당이라 영업 예상", q: "LUA Grill & Bar New World Phu Quoc", source: "https://myphuquoc.net/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%ED%95%9C%EA%B5%AD%EA%B4%80/", photos: ["https://myphuquoc.net/covers-photo/lua-grill-bar-new-world-1.webp", "https://myphuquoc.net/covers-photo/lua-grill-bar-new-world-2.webp", "https://myphuquoc.net/covers-photo/lua-grill-bar-new-world-3.webp"], photoCredit: "마이푸꾸옥", photoLink: "https://myphuquoc.net/ko/business/lua-grill-bar-new-world" },
        { name: "앤 씨푸드", local: "Ann Seafood", cat: ["해산물"], menu: "해산물 요리 · 채식 메뉴도 있음", kid: "볶음밥 · 구운 새우 (추측)", info: "켐 비치 KB-03 · 식사하면 비치베드 무료", q: "Ann Seafood Khem Beach Phu Quoc", source: "https://myphuquoc.net/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%ED%95%9C%EA%B5%AD%EA%B4%80/", photos: ["https://myphuquoc.net/covers-photo/ann-seafood-khem-beach-1.webp", "https://myphuquoc.net/covers-photo/ann-seafood-khem-beach-2.webp", "https://myphuquoc.net/covers-photo/ann-seafood-khem-beach-3.webp", "https://myphuquoc.net/covers-photo/ann-seafood-khem-beach-4.webp"], photoCredit: "마이푸꾸옥", photoLink: "https://myphuquoc.net/ko/business/ann-seafood-khem-beach" },
        { name: "타임 비스트로", local: "Thyme Bistro", cat: ["양식"], menu: "양식 비스트로", kid: "파스타 (추측)", info: "켐 비치 R-175 · 정오부터 영업", q: "Thyme Bistro Phu Quoc", source: "https://myphuquoc.net/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%ED%95%9C%EA%B5%AD%EA%B4%80/", photos: ["https://myphuquoc.net/covers-photo/thyme-bistro-restaurant-phu-quoc-1.webp", "https://myphuquoc.net/covers-photo/thyme-bistro-restaurant-phu-quoc-2.webp", "https://myphuquoc.net/covers-photo/thyme-bistro-restaurant-phu-quoc-3.webp", "https://myphuquoc.net/covers-photo/thyme-bistro-restaurant-phu-quoc-4.webp"], photoCredit: "마이푸꾸옥", photoLink: "https://myphuquoc.net/ko/business/thyme-bistro-restaurant-phu-quoc" },
      ],
    },
    {
      date: "2027-02-04",
      title: "즈엉동 저녁 · 카페",
      note: "야시장 운영이 불확실해서, 즈엉동 식당 + 카페 조합을 같이 골라두면 좋아요",
      places: [
        { name: "분꾸어이 끼엔사이", local: "Bún Quậy Kiến Xây", cat: ["로컬"], famous: true, menu: "푸꾸옥 명물 분꾸어이(새우·생선 완자 국수) · 소스를 직접 만들어 먹음", kid: "국물이 순해요 · 소스에 고추 빼면 OK", info: "즈엉동 본점 · 그랜드월드에도 지점(15:15~21:30)", q: "Bun Quay Kien Xay Duong Dong Phu Quoc", source: "https://blog.premierresidencesphuquoc.com/ko/vietnamese-restaurant-in-phu-quoc/", photos: ["https://lh3.googleusercontent.com/gps-cs-s/ANWiy9RcIGZy9ekLBdQe6E2gnx6K1qScVNF8jGDJQRhWGTAQfxeF16O64ijwtjxhAC59ilnVj2009ic3IZpOLUDxNsqDHdY7gLEwGn_dsQlk4oHASzkvQrEN1l4WLHTqmtZnXFYARK4=w640-h480-k-no", "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9T9-qGx_O2qxjLO-xikWLbQGG3lSb-OlnSYlkVLF_V1au3BPTfFDyNojfHYb0dusIB6KIZYH-nnglX7VIPTfF96nQ_QjNRO331x79_8DeI_1GhUXsIwd6uWJk9xrgMfFONMa7Np0JxTo7e-=w640-h480-k-no"], photoCredit: "Google 지도 이용자" },
        { name: "라커이 레스토랑", local: "Ra Khơi Restaurant", cat: ["해산물", "로컬"], menu: "타이거새우 구이, 꽃게찜", kid: "새우구이 · 볶음밥", info: "즈엉동 30/4 거리 131", q: "Ra Khoi Restaurant Phu Quoc", source: "https://blog.premierresidencesphuquoc.com/ko/vietnamese-restaurant-in-phu-quoc/", photos: ["https://lh3.googleusercontent.com/gps-cs-s/ANWiy9SkVF1teqfAXb1P4C9JQ8xHIfWzNMZIx0-MM5GzJTY2TW2jQCl9rI9ZPiFlbOHAKLSiqaCqovmdblUhdv2qQhZiHhQ1RQa_xlfsaP8p4ZbZ2_adRKa8IyzO2Zel-cotSoE6EKDu=w640-h480-k-no", "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9So3aY29Gfvi0kBp0yDkRMvbej4nY_i64v2idnmHILkXrtSxT1URFShLEH6obEMVZwshAyAZ1nb3ihUFxg7J1KSXlz_Kuhxv3SX89ivg5GDzShGKkc0DgYuiGehBm7AYfZA7qURhKdqAFdV=w640-h480-k-no"], photoCredit: "Google 지도 이용자" },
        { name: "시스 크랩 하우스", local: "Si's Crab House Seafood Restaurant", cat: ["해산물"], menu: "게 요리 (찜·구이·볶음)", kid: "게찜 살 발라주기 (추측)", info: "즈엉동", q: "Si's Crab House Seafood Restaurant Phu Quoc", source: "https://blog.premierresidencesphuquoc.com/ko/vietnamese-restaurant-in-phu-quoc/", photos: ["https://lh3.googleusercontent.com/gps-cs-s/ANWiy9TL36vtayz0v4xElzbvO7kfz84f0X-60FMXrltYWAwzmlQqTxp9Xu4ablTZAQL9Qjx4OPkF3G_xf-rdfCqwILNvk_u6KBzd4vlJvvgysrJy6IP1_awejGbxmj-NHVYE25st3OUwpt5GFFvU=w640-h480-k-no", "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9SbPEbwCKK5HRrOc13yXbhrMxPY-qUoAvlLEWqllpvgWhDfdgfRBNgtdi2SjNdlDaB9VITBQf4lgqqkGIN1RMIytCmcHib5TBpUwSqejK9DTMh_hNYutkngutV2rl2kyJXeynMJRcbDtqs=w640-h480-k-no"], photoCredit: "Google 지도 이용자" },
        { name: "냐쑤아 68", local: "Nhà Xưa 68", cat: ["로컬"], menu: "생선 뚝배기 조림, 라이스페이퍼 쌈", kid: "쌈 · 흰밥 + 조림 (안 매운지 확인)", info: "즈엉동 리트엉끼엣 68", q: "Nha Xua 68 Phu Quoc", source: "https://blog.premierresidencesphuquoc.com/ko/vietnamese-restaurant-in-phu-quoc/", photos: ["https://lh3.googleusercontent.com/gps-cs-s/ANWiy9RF9tIakeyVFpRAXXmBkskBj03E36ocWBBCivqTtg18mgENoIDLKbzN9FdFtbbe1My54qWodqKu6Rj-sL2uVuw_BQFySB0YTEqlkHi4sTRwLKs4M1i9_2e2wJowej5QZuG0DsaXQDuKPOo3=w640-h480-k-no", "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9S_FAHna0Fqf1f_2reMddVO02NUS_RE9SLYUqmiAEiHc4aNxl4hyCtTqLMdf_kMNWD_C_3ZIlFAL6W_RZBi_qgV1g-RY2GBZcNfW5VnSmmoaA92Q1Uf8_j0QxfnclCEg9X07m5_SKkQF6h_=w640-h480-k-no"], photoCredit: "Google 지도 이용자" },
        { name: "마담킴 · 양자강 · 킴다방", local: "MADAMKIM (킹콩마트 옆, 한 건물에 한식·중식·카페)", cat: ["한식", "로컬", "카페"], menu: "쌀국수 10만, 반쎄오 13만, 김치찌개 18만, 돈까스 19만 · 양자강 짜장면 14만, 탕수육 31만 · 2층 킴다방 망고빙수 18만동", kid: "돈까스 · 소고기볶음밥 · 짜장면 · 망고빙수", info: "즈엉또 쩐흥다오 거리 KP7 · 마담킴 07:00~22:00", q: "MADAMKIM Phu Quoc", source: "https://www.phuquoclove.com/post/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%EC%A7%80%EC%97%AD%EB%B3%84-6%EA%B3%B3-%EB%B6%81%EB%B6%80-%EC%A4%91%EB%B6%80-%EB%82%A8%EB%B6%80%EB%A1%9C-%EB%82%98%EB%88%A0-%EA%B0%92%EA%B9%8C%EC%A7%80-%EC%A0%81%EC%97%88%EC%8A%B5%EB%8B%88%EB%8B%A4", photos: ["https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QETIfnJCa0MQfn4FoD2W_dxKEp0XOlqhE54nxaiqDysvIuIPjR4j_ElssouHM-JjhHsZ5nWnwMBPEdu5NX0EHS4rUoL0d-im4v8-8ujgIc0ICXglnzy3icd1HAve-o3w46fobZBt26IVMW=w640-h480-k-no", "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9TAtHy3YIfXcjzqVxJ2NKfixCuFYWQzaJeuAnncMb68gG9-8AG28xsCF2lPTUWpWsNfGO4TSjOpN4K9FDbU2-506kAs5iRuKigNbl6UgXr7znmp1ASF4iOj2G6FdVPsGCnfUqEp6cAPDaeJ=w640-h480-k-no"], photoCredit: "Google 지도 이용자" },
        { name: "안바 카페", local: "An Ba (Anba) Cafe", cat: ["카페", "디저트"], menu: "크림커피, 코코넛커피, 바닐라 아이스크림", kid: "아이스크림 · 큰 나무 정원 + 에어컨 실내", info: "쩐흥다오 131 · 한국어 메뉴", q: "Anba Cafe Phu Quoc", source: "https://www.trvlogue.com/en/phu-quoc-central-dining", photos: ["https://lh3.googleusercontent.com/gps-cs-s/ANWiy9S3LC9lS2fKMlf3fVsNad-vjrpzuKMpOsEwiIipdgx_RXd25wxy081gLw2mTaLWwXoRc5iSklELTorqsrMTl8VVGuSCyPVXlpnsavpwCpnpBWNZh53J_WRNMTsuqyM8BzkEDlZE6g=w640-h480-k-no", "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QA7S6ZdUGX3GoHcYwLs1fxAWequ2jDch49Vfw5jAWh1_UL8mLsV-JrQ52L8wyLWmsBY9A1XHqmCDjlKT_lkCk3BUvhyAjdfpWlBUXq1fFq7KFhqrR2rlU6ead-GAY7fW_fLoe18xEXT20=w640-h480-k-no"], photoCredit: "Google 지도 이용자" },
        { name: "쭈온쭈온 비스트로 & 스카이바", local: "Chuồn Chuồn Bistro & Sky Bar", cat: ["카페"], famous: true, menu: "언덕 위 전망 카페·비스트로 (석양 명소)", kid: "주스 · 간단한 식사", info: "즈엉동 언덕 위", q: "Chuon Chuon Bistro Sky Bar Phu Quoc", source: "https://visitphuquoc.com.vn/en/chuon-chuon-bistro-skybar-767", photos: ["https://lh3.googleusercontent.com/gps-cs-s/ANWiy9Ri64-CiF0MHmc-JEX55zyph3hnK8m9HYH1N-6Y6ckbHlnW4TK4blB0UDURoJxWsD4CIzg1WcsIMr_uklAj-A53TGdOU6Pwx8S2nBI-9ZVdIj68v8H-PaNUEhrhhho0CXUihsA8EWI7Gro=w640-h480-k-no", "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QsF5jg4cZTvO_dirRBgBAjdYPU-eI59iEDzUEGrk7U9ndfQXjLIlgOfXW-j2oiyUJGzVilixQBfzTx0Kzs6GJunv8VAhqZTQFi3lGFaMbZAmJQaGyq5_K68_Ie-_-v812jyqeVWyTcdXU=w640-h480-k-no"], photoCredit: "Google 지도 이용자" },
      ],
    },
    {
      date: "2027-02-05",
      title: "북부: 빈원더스 · 그랜드월드",
      note: "그믐날이라 로컬 식당보다 테마파크·그랜드월드 안 식당이 안전해요",
      places: [
        { name: "빈원더스 안 식당", local: "Lotteria · Popeyes · Deepsea Cafeteria 등", cat: ["양식"], menu: "버거·치킨·간단한 식사", kid: "치킨 · 감자튀김 · 밥", info: "롯데리아 08:00~17:30, 대부분 10:00~18:00", tet: "파크 운영 시간 따라감 (뗏 운영 미확인)", q: "VinWonders Phu Quoc", source: "https://vinwonders.com/en/wonderpedia/news/what-to-eat-at-grand-world-phu-quoc/", photos: ["https://lh3.googleusercontent.com/gps-cs-s/ALf8eb6om23d5bKpDTHZqASXCkxKmuPG8o--b5TqVWtvrztMbONQTUjZreNDxqMbcehsdq0cqusPCmP7yeCVyTtHHLK3xy0o39sbHlM_Y5GWF64lQ5j1ucJ2i5COyKYDOS9cnv6pHH8=w640-h480-k-no", "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7DkeaZ2P3MNEBa43zQneg0-2vqhrLfWKFB0QhcdOziPcZMdOUdnQU0z39gkLqrV-CIaDTztXOvG8FQOjspVpQEBbFeuLOtsGCGGg29MQEzVxIPpbWfrs0OTcxXly8EgoeDvw8vzj67V-VW=w640-h480-k-no"], photoCredit: "Google 지도 이용자" },
        { name: "포 리꾸옥스", local: "Phở Lý Quốc Sư", cat: ["로컬"], menu: "하노이식 쌀국수", kid: "쌀국수 (고추·라임 빼고)", info: "그랜드월드 상하이 거리 SA-03-18 · 08:00~23:00", q: "Pho Ly Quoc Su Grand World Phu Quoc", source: "https://vinwonders.com/en/wonderpedia/news/what-to-eat-at-grand-world-phu-quoc/", photos: ["https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QRxtCg3OQ86rM5YDeoJVHYUq30hkrRCIOnExYPI7AbkJCR6-WKeU1hSP-gI-ODJnsuQQpG1ByxKukLbHCzcov4apaRXza-AoefUFpqlUIwmU0PNnYzXUe-FMBo_0Qg69yuwaQX=w640-h480-k-no", "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9R1okLztQUzskHp-F_Ezz48nunxqelrxASfK89s4cf2yZ0Bmlf_2_E7odYXYc2XHUhKrKNhh7_Vz4vWb8ILkbhh-_653GpqEa0DBuHzWr-Dbt2rXpYvLBds3IIw54MBipTgFWP-qRIruts=w640-h480-k-no"], photoCredit: "Google 지도 이용자 · 같은 체인 즈엉동 지점 사진" },
        { name: "퍼떰 · 반꾸온", local: "Phở Tâm | True Vietnamese Restaurant", cat: ["로컬"], menu: "소고기 쌀국수, 반꾸온(얇은 쌀피 고기말이)", kid: "반꾸온 · 부드럽고 안 매워요", info: "그랜드월드 상하이 거리 TH1-31", q: "Phở Tâm True Vietnamese Restaurant Grand World Phú Quốc", source: "https://blog.premierresidencesphuquoc.com/ko/vietnamese-restaurant-in-phu-quoc/", photos: ["https://lh3.googleusercontent.com/gps-cs-s/ANWiy9Tw9rXKv3u0gOA2CURAf1b-CrkQ7vD2JKRkRqdlJY11Ztk3FmIopZqccSEuwRWXQPAAGS35MABBhB9d7aflFCIT4iKO6_L4ah0zjAk2wQyPlR6m3vvMR4u-URFZDc4tGG36i6_gn3d_8Fkm=w640-h480-k-no", "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9RZjjqt7D-j0HoVEuuvCFCdzYCShXK8Tkdgt3hcLkfHACsSWL30I66baMdm009v57BUCgTAbn6ENi_L4PaHXtwjxAteVl4te1hF19Cs-Y-9NiguM09iLYpya1EVZ1L0a9s_n1l23F8bBBk=w640-h480-k-no"], photoCredit: "Google 지도 이용자" },
        { name: "존맛탱 (JMT)", local: "한식당", cat: ["한식"], menu: "김치찌개 18만, 숙성 소갈비살 180g 40만, 분짜·짜조 각 8만동 · 반찬 6~7가지", kid: "소갈비살 · 짜조 · 공기밥", info: "그랜드월드 상하이 거리", q: "JMT Korean restaurant Grand World Phu Quoc", source: "https://www.phuquoclove.com/post/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%EC%A7%80%EC%97%AD%EB%B3%84-6%EA%B3%B3-%EB%B6%81%EB%B6%80-%EC%A4%91%EB%B6%80-%EB%82%A8%EB%B6%80%EB%A1%9C-%EB%82%98%EB%88%A0-%EA%B0%92%EA%B9%8C%EC%A7%80-%EC%A0%81%EC%97%88%EC%8A%B5%EB%8B%88%EB%8B%A4", photos: ["https://lh3.googleusercontent.com/gps-cs-s/ANWiy9S5RBLXu83PyEzFYA589WpleWYP9HeBxcapOvYtqsshprKNRYJiYgiVn6fIpuGIF9uYfC_ZuDh3G6exEykF3sFMyIMbTiIdTbpTgZ2eZVLxE5a9HCaRMJVNCgZytU6uS-oEGml3=w640-h480-k-no", "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QfrQxtLCdHUDpSgQtWRZVpMizkHlwNq73tlSrQN-qEr5gPP33uH6gJ-B_Hi5fS9bkbk7LCzeX6jeuYj_dBBGbahu7TMaxjO9s59ubaT-55mA6Ba2B3_OsaIzUP6oVDLm_1M5WlluI6kK8=w640-h480-k-no"], photoCredit: "Google 지도 이용자" },
        { name: "김부삼 BBQ", local: "Kimbusam BBQ", cat: ["한식"], menu: "한식 BBQ · 샤브샤브 뷔페", kid: "고기 · 밥", info: "그랜드월드 인도차이나 타운 IN-08-01 · 10:00~22:00", q: "Kimbusam BBQ Grand World Phu Quoc", source: "https://vinwonders.com/en/wonderpedia/news/what-to-eat-at-grand-world-phu-quoc/", photos: ["https://lh3.googleusercontent.com/gps-cs-s/ANWiy9TZUMKrsS8WOYiuXgckJYEumJ19VvF8hZVfCTSH38hpx3RnJLNBo11xKLZAHAlWwqedsZytHOgunSIu7YbpFyJqeZc1tEU7mLTZuqBLN6oN-TxJbJtIiFzoAOlIteqTxivP2o2i=w640-h480-k-no", "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9R5eS1SdnOWza0gKIrC3--gpOGzgt0TBWnxy411eOGS4ORKEcx9WZFATrD4tEDnyoq57TS2_ttiASPA_dPU2ynKAFWgzBVQ4HGJ0dFVMmEt9Ki-3hptdQfAA_AvKDquapkyDNyv5w=w640-h480-k-no"], photoCredit: "Google 지도 이용자" },
        { name: "피자 빌라", local: "Pizza Villa", cat: ["양식"], menu: "이탈리안 피자", kid: "마르게리타 피자", info: "그랜드월드 인도차이나 타운 SG-06 · 10:00~22:00", q: "Pizza Villa Grand World Phu Quoc", source: "https://vinwonders.com/en/wonderpedia/news/what-to-eat-at-grand-world-phu-quoc/", photos: ["https://lh3.googleusercontent.com/gps-cs-s/ANWiy9Tj8D8zwY5I-uHov91Akq36lh_YAMgdGtwafEw2Ks4z7-hydSiqHxFYZd3nYDxKieXIftTMMmjK6-elgKA_XFYjWY-WpjgmkGCfo-roh4fqnLXVhXHOeTuMIHFIFmi1ge9XduwAmw=w640-h480-k-no", "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9RkYU8ai8B-e3ofxDqd_YTixeuU57xOnZb9EOWaLVWhRNteMTvWJwap_AHDYSFO7CsHZeqPtfki4a7ApC-99p2066m-8XaK35GSlI4zvcFQgUWinQ9qPWtRmA6mo_UqlAKLF1Y1=w640-h480-k-no"], photoCredit: "Google 지도 이용자" },
        { name: "구푸 젤라또", local: "GooFoo Gelato", cat: ["디저트"], menu: "젤라또", kid: "젤라또", info: "그랜드월드 SA-02-77, SA-01-25 · 08:00~22:00", q: "GooFoo Gelato Grand World Phu Quoc", source: "https://vinwonders.com/en/wonderpedia/news/what-to-eat-at-grand-world-phu-quoc/", photos: ["https://lh3.googleusercontent.com/gps-cs-s/ANWiy9TSH5mMmRGgPf0aEiUhOfUy9xCmFxhO3laB8WqN0bpS0hZzqwsv9haIJ3ZPyyJJIAX1zhHUTxS_itBCdOcs5xmrm9u--gKyM3bxIUpAiW091tU2k37ix7cL6w_BADIUWXX7_8o=w640-h480-k-no", "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QKU2NjSsrlfYgwOKzQZrbKQu4AYujtU3FwPsbqDOou0CAI9OiIwk4UboOasuVEp3bS9492D_ByNGdU748c7vCH-42Kgc-IVnarYK00bR5eA5AqrxHOFLEqpue3xRczoXOtA2PJ=w640-h480-k-no"], photoCredit: "Google 지도 이용자" },
        { name: "홋카이도 치즈타르트", local: "Hokkaido Baked Cheese Tart", cat: ["디저트"], menu: "구운 치즈타르트", kid: "치즈타르트", info: "그랜드월드 IN-05-25 · 10:00~23:00", q: "Hokkaido Baked Cheese Tart Grand World Phu Quoc", source: "https://vinwonders.com/en/wonderpedia/news/what-to-eat-at-grand-world-phu-quoc/", photos: ["https://lh3.googleusercontent.com/gps-cs-s/ANWiy9T9AuwMd8rx8badnAUtNZKC_T_gHgGBs8yzEUZfvJt0oBv9DJUKKOvIvvOcxLyrZ59OJPVp3AcYh3xY99cQU3IlfGAlGcdPnOAngOKwwfsW8r1KVepptW8IW_XIvfCVvHEwosubBw=w640-h480-k-no", "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9STB-A6pqymCc1aPKjH05ASG_LWK4nErvssLwLLRXJzUYTZRCJ6wHxcRaDCTouM7R5V0a4mbqgW_n-KjmxU6Dj0lFCWnAMZXrcyXE17OZMnU8CPhzTLZA9uS9AgM9KYX2utU_Jd=w640-h480-k-no"], photoCredit: "Google 지도 이용자" },
        { name: "펀 포레스트 커피", local: "Fern Forest Coffee", cat: ["카페"], menu: "커피·음료", kid: "주스·스무디", info: "그랜드월드 베니스 타운 SA-02-31 · 07:00~23:00", q: "Fern Forest Coffee Grand World Phu Quoc", source: "https://vinwonders.com/en/wonderpedia/news/what-to-eat-at-grand-world-phu-quoc/", photos: ["https://lh3.googleusercontent.com/gps-cs-s/ANWiy9Sc9aA2SK6In0tDbZxU7cEmsLbkd1CvRDb6Ae7Gm6bsVriuYm4cmwYOb1AIvaD6fR8dcUDX5CDK7xuDcrfxn0mAZjx93QuR3JOqzCg91P1TuTcyPX3DG72s4A4O58jhA5UzMcAG=w640-h480-k-no"], photoCredit: "Google 지도 이용자" },
      ],
    },
    {
      date: "2027-02-06",
      title: "혼텀 · 선셋타운",
      note: "설날 당일. 선셋타운은 관광단지라 영업하는 곳이 많을 것으로 예상 (추측)",
      places: [
        { name: "망고 뷔페 (혼텀섬)", local: "Mango Buffet · Sun World Hon Thom", cat: ["양식", "로컬"], menu: "케이블카+점심 뷔페 콤보 (2026 뗏: 성인 115만, 1m~1.4m 90만동)", kid: "뷔페라 골라 먹기 쉬움", info: "11:00~14:30 · 13:30 케이블카 타면 늦은 점심으로 빠듯 (추측)", tet: "2026년 뗏에도 운영", q: "Sun World Hon Thom Phu Quoc", source: "https://sunworld.vn/en/hon-thom/travel-news/tat-tan-tat-how-to-buy-and-ticket-prices-Hon-Thom-Tet-Nguyen-Dan-2026-16223", photos: ["https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5sFcz7aalRT6RlYvSehGfz8q2GAKdLIjHe7xgmzSRDUJF0I7KgasyvMpLkEBf8USUM_-Uu1TrheVMKi0NJNpa9sXvrvhS2m71ctP1J2KCHEtDoJeOw0gq4FgtsZFSGWuiZFeu0ma8Whjs=w640-h480-k-no", "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb6NQ8C8rTQQxmycTnk_Q_W2uAwU1B9iqorWsNLD4dimVxK30vWLFBI8Z6nHYQXMUxnnDiLqIN8kVH6V6e451-Et6vOoBP-tNEFAEmVMM-VWDj0b-fVcgK6XYSEmogEn03fyWHVI3wHGOeKr=w640-h480-k-no"], photoCredit: "Google 지도 이용자" },
        { name: "남보 키친", local: "NamBo Kitchen", cat: ["로컬"], menu: "남부식 가정식", kid: "흰밥 + 계란·고기 반찬 (추측)", info: "포지타노 거리 81 · 에어컨", q: "NamBo Kitchen Sunset Town Phu Quoc", source: "https://myphuquoc.net/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%ED%95%9C%EA%B5%AD%EA%B4%80/", photos: ["https://myphuquoc.net/covers-photo/nambo-kitchen-1.webp", "https://myphuquoc.net/covers-photo/nambo-kitchen-2.webp", "https://myphuquoc.net/covers-photo/nambo-kitchen-3.webp", "https://myphuquoc.net/covers-photo/nambo-kitchen-4.webp"], photoCredit: "마이푸꾸옥", photoLink: "https://myphuquoc.net/ko/business/nambo-kitchen" },
        { name: "곡 비엣", local: "Góc Việt (Taste of Vietnam)", cat: ["로컬"], menu: "베트남 요리 종일 운영", kid: "가족 친화 식당으로 소개됨", info: "소렌토 거리 An Thới 201", q: "Goc Viet Sunset Town Phu Quoc", source: "https://myphuquoc.net/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%ED%95%9C%EA%B5%AD%EA%B4%80/", photos: ["https://lh3.googleusercontent.com/gps-cs-s/ANWiy9RWfQYj77Nn6bCWX3TGiR8tB0y0DaeFOMsQFYBpds2QsrX1m2RWchXVrip7r0r1jZIQb4r2JqYpUYIXIUA3VKpjKbnLpT7rMJ9zPu0exzqbJt5Zz_C3Nr7Iy_PBy0JNYAO5OtAck8f95iIT=w640-h480-k-no", "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9TRTzGonbp7X8XBZ-YjdGM-r-7MkzQZOjNdZD8o_K9eQ5_jjtgPnxybPFROQz7QbI_S-l6Iv_jtHHuaouyi2sf3n0bsCIpOtMhUgDc8BF5LtTQ2LutHSjWOlyHKR9mzioEytzqI3sTCOEA=w640-h480-k-no"], photoCredit: "Google 지도 이용자" },
        { name: "포틴", local: "Phở Thìn", cat: ["로컬"], famous: true, menu: "하노이 유명 쌀국수 체인 · 75,000동부터", kid: "쌀국수 (고추 빼고)", info: "베니스 거리 40", q: "Pho Thin Sunset Town Phu Quoc", source: "https://myphuquoc.net/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%ED%95%9C%EA%B5%AD%EA%B4%80/", photos: ["https://myphuquoc.net/covers-photo/pho-thin-phu-quoc-top-3-pho-hot-pot-1.webp", "https://myphuquoc.net/covers-photo/pho-thin-phu-quoc-top-3-pho-hot-pot-2.webp", "https://myphuquoc.net/covers-photo/pho-thin-phu-quoc-top-3-pho-hot-pot-3.webp", "https://myphuquoc.net/covers-photo/pho-thin-phu-quoc-top-3-pho-hot-pot-4.webp"], photoCredit: "마이푸꾸옥", photoLink: "https://myphuquoc.net/ko/business/pho-thin-phu-quoc-top-3-pho-hot-pot" },
        { name: "선셋분식", local: "Sunset Bunsik", cat: ["한식"], menu: "떡볶이, 김밥, 라면", kid: "김밥 · 계란 (떡볶이는 매움)", info: "선셋타운 중심가 A56", q: "Sunset Bunsik Phu Quoc", source: "https://myphuquoc.net/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%ED%95%9C%EA%B5%AD%EA%B4%80/", photos: ["https://myphuquoc.net/covers-photo/sunset-bunsik-1.webp", "https://myphuquoc.net/covers-photo/sunset-bunsik-2.webp", "https://myphuquoc.net/covers-photo/sunset-bunsik-3.webp", "https://myphuquoc.net/covers-photo/sunset-bunsik-4.webp"], photoCredit: "마이푸꾸옥", photoLink: "https://myphuquoc.net/ko/business/sunset-bunsik" },
        { name: "한국관 BBQ House for You", local: "한식 BBQ", cat: ["한식"], menu: "한식 BBQ · 한국어 가능 직원", kid: "고기 · 공기밥 · 계란찜 (추측)", info: "선셋타운 프리마베라 FB2-04", q: "BBQ House for You Sunset Town Phu Quoc", source: "https://myphuquoc.net/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%ED%95%9C%EA%B5%AD%EA%B4%80/", photos: ["https://myphuquoc.net/covers-photo/bbq-house-for-you-1.webp", "https://myphuquoc.net/covers-photo/bbq-house-for-you-2.webp", "https://myphuquoc.net/covers-photo/bbq-house-for-you-3.webp", "https://myphuquoc.net/covers-photo/bbq-house-for-you-4.webp"], photoCredit: "마이푸꾸옥", photoLink: "https://myphuquoc.net/ko/business/bbq-house-for-you" },
        { name: "수라 코리안 BBQ", local: "SURA Korean BBQ", cat: ["한식"], menu: "한식 BBQ", kid: "고기 · 공기밥", info: "베니스 거리 66 · 11:00~22:00", q: "SURA Korean BBQ Sunset Town Phu Quoc", source: "https://myphuquoc.net/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%ED%95%9C%EA%B5%AD%EA%B4%80/", photos: ["https://myphuquoc.net/covers-photo/sura-korean-bbq-sunset-town-1.webp", "https://myphuquoc.net/covers-photo/sura-korean-bbq-sunset-town-2.webp", "https://myphuquoc.net/covers-photo/sura-korean-bbq-sunset-town-3.webp", "https://myphuquoc.net/covers-photo/sura-korean-bbq-sunset-town-4.webp"], photoCredit: "마이푸꾸옥", photoLink: "https://myphuquoc.net/ko/business/sura-korean-bbq-sunset-town" },
        { name: "하이산 함닌", local: "Hải Sản Hàm Ninh", cat: ["해산물"], menu: "수조에서 골라 요리하는 해산물", kid: "새우구이 · 볶음밥", info: "선셋타운 Sun Grand City · 시가, 무게·조리 후 가격 꼭 확인", q: "Hai San Ham Ninh Sunset Town Phu Quoc", source: "https://myphuquoc.net/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%ED%95%9C%EA%B5%AD%EA%B4%80/", photos: ["https://myphuquoc.net/covers-photo/hai-san-ham-ninh-1.webp", "https://myphuquoc.net/covers-photo/hai-san-ham-ninh-2.webp", "https://myphuquoc.net/covers-photo/hai-san-ham-ninh-3.webp", "https://myphuquoc.net/covers-photo/hai-san-ham-ninh-4.webp"], photoCredit: "마이푸꾸옥", photoLink: "https://myphuquoc.net/ko/business/hai-san-ham-ninh" },
        { name: "투안끼에우 2", local: "Thuận Kiều 2", cat: ["해산물"], menu: "정찰제 해산물 · 한국어 메뉴", kid: "새우·오징어 구이 (안 매운 양념 요청)", info: "선셋타운 New Blvd", q: "Thuan Kieu 2 Sunset Town Phu Quoc", source: "https://myphuquoc.net/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%ED%95%9C%EA%B5%AD%EA%B4%80/", photos: ["https://myphuquoc.net/covers-photo/nha-hang-hai-san-thuan-kieu-2-seafood-grill-1.webp", "https://myphuquoc.net/covers-photo/nha-hang-hai-san-thuan-kieu-2-seafood-grill-2.webp", "https://myphuquoc.net/covers-photo/nha-hang-hai-san-thuan-kieu-2-seafood-grill-3.webp", "https://myphuquoc.net/covers-photo/nha-hang-hai-san-thuan-kieu-2-seafood-grill-4.webp"], photoCredit: "마이푸꾸옥", photoLink: "https://myphuquoc.net/ko/business/nha-hang-hai-san-thuan-kieu-2-seafood-grill" },
        { name: "VuiFest 야시장", local: "VuiFest Bazaar · 옥토퍼스 아일랜드 · Đảo Vị 등", cat: ["해산물", "로컬"], famous: true, menu: "해산물 꼬치·길거리 음식 노점이 모인 야시장", kid: "에그와플 · 구운 옥수수 (추측)", info: "선셋타운 · 즈엉동 야시장 대안", q: "VuiFest Bazaar Sunset Town Phu Quoc", source: "https://myphuquoc.net/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%ED%95%9C%EA%B5%AD%EA%B4%80/", photos: ["https://myphuquoc.net/covers-photo/dao-vi-vuifest-bazaar-1.webp", "https://myphuquoc.net/covers-photo/dao-vi-vuifest-bazaar-2.webp", "https://myphuquoc.net/covers-photo/dao-vi-vuifest-bazaar-3.webp", "https://myphuquoc.net/covers-photo/dao-vi-vuifest-bazaar-4.webp"], photoCredit: "마이푸꾸옥", photoLink: "https://myphuquoc.net/ko/business/dao-vi-vuifest-bazaar" },
        { name: "로드 오브 더 바오", local: "Lord of the Bao", cat: ["로컬", "디저트"], menu: "바오(찐빵)·딤섬", kid: "고기 바오 · 딤섬", info: "포지타노 거리 69 · VuiFest P24", q: "Lord of the Bao Sunset Town Phu Quoc", source: "https://myphuquoc.net/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%ED%95%9C%EA%B5%AD%EA%B4%80/", photos: ["https://myphuquoc.net/covers-photo/lord-of-the-bao-sunset-town-1.webp", "https://myphuquoc.net/covers-photo/lord-of-the-bao-sunset-town-2.webp", "https://myphuquoc.net/covers-photo/lord-of-the-bao-sunset-town-3.webp", "https://myphuquoc.net/covers-photo/lord-of-the-bao-sunset-town-4.webp"], photoCredit: "마이푸꾸옥", photoLink: "https://myphuquoc.net/ko/business/lord-of-the-bao-sunset-town" },
        { name: "메디테란", local: "MEDITERRAN", cat: ["양식"], menu: "그리스·이탈리안 · 세금·봉사료 포함", kid: "피자 · 파스타", info: "선셋타운", q: "Mediterran Sunset Town Phu Quoc", source: "https://myphuquoc.net/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%ED%95%9C%EA%B5%AD%EA%B4%80/", photos: ["https://myphuquoc.net/covers-photo/mediterran-sunset-town-greek-italian-restaurant-pizza-pasta-souvlaki-1.webp", "https://myphuquoc.net/covers-photo/mediterran-sunset-town-greek-italian-restaurant-pizza-pasta-souvlaki-2.webp", "https://myphuquoc.net/covers-photo/mediterran-sunset-town-greek-italian-restaurant-pizza-pasta-souvlaki-3.webp", "https://myphuquoc.net/covers-photo/mediterran-sunset-town-greek-italian-restaurant-pizza-pasta-souvlaki-4.webp"], photoCredit: "마이푸꾸옥", photoLink: "https://myphuquoc.net/ko/business/mediterran-sunset-town-greek-italian-restaurant-pizza-pasta-souvlaki" },
        { name: "H 코너", local: "H Corner · VuiFest", cat: ["디저트"], menu: "에그와플, 젤라또", kid: "에그와플 · 젤라또", info: "VuiFest 야시장 안", q: "H Corner VuiFest Phu Quoc", source: "https://myphuquoc.net/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%ED%95%9C%EA%B5%AD%EA%B4%80/", photos: ["https://myphuquoc.net/covers-photo/h-corner-cho-dem-vuifest-1.webp", "https://myphuquoc.net/covers-photo/h-corner-cho-dem-vuifest-2.webp", "https://myphuquoc.net/covers-photo/h-corner-cho-dem-vuifest-3.webp", "https://myphuquoc.net/covers-photo/h-corner-cho-dem-vuifest-4.webp"], photoCredit: "마이푸꾸옥", photoLink: "https://myphuquoc.net/ko/business/h-corner-cho-dem-vuifest" },
        { name: "카페 루남 선셋타운", local: "Cafe RuNam", cat: ["카페", "디저트"], menu: "에그커피 · 종일 식사", kid: "망고 스무디 · 케이크 (추측)", info: "해변 앞 육각형 건물", q: "RuNam Sunset Town Phu Quoc", source: "https://myphuquoc.net/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%ED%95%9C%EA%B5%AD%EA%B4%80/", photos: ["https://myphuquoc.net/covers-photo/sunset-place-2-1.webp", "https://myphuquoc.net/covers-photo/sunset-place-2-2.webp", "https://myphuquoc.net/covers-photo/sunset-place-2-3.webp", "https://myphuquoc.net/covers-photo/sunset-place-2-4.webp"], photoCredit: "마이푸꾸옥", photoLink: "https://myphuquoc.net/ko/business/sunset-place-2" },
        { name: "베니스 카페 & 이터리", local: "Venice Cafe & Eatery", cat: ["카페"], menu: "커피 · 조식 뷔페", kid: "빵 · 과일", info: "베니스 거리 15-17 · 06:30~22:00", q: "Venice Cafe Eatery Sunset Town Phu Quoc", source: "https://myphuquoc.net/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%ED%95%9C%EA%B5%AD%EA%B4%80/", photos: ["https://myphuquoc.net/covers-photo/venice-cafe-1.webp", "https://myphuquoc.net/covers-photo/venice-cafe-2.webp", "https://myphuquoc.net/covers-photo/venice-cafe-3.webp", "https://myphuquoc.net/covers-photo/venice-cafe-4.webp"], photoCredit: "마이푸꾸옥", photoLink: "https://myphuquoc.net/ko/business/venice-cafe" },
      ],
    },
    {
      date: "2027-02-07",
      title: "체크아웃 · 공항 가는 길",
      note: "설 2일차라 로컬 가게는 쉬는 곳이 많아요. 호텔 레스토랑이나 선셋타운(위 2/6 목록)도 대안",
      places: [
        { name: "템푸스 푸짓 (JW 메리어트)", local: "Tempus Fugit · JW Marriott", cat: ["양식", "로컬"], famous: true, menu: "올데이 다이닝 · 뉴월드 옆 켐 비치", kid: "키즈 메뉴 있을 가능성 높음 (추측)", info: "브레이크 10:30~12:00, 15:00~18:00", tet: "호텔 레스토랑이라 영업 예상", q: "Tempus Fugit JW Marriott Phu Quoc", source: "https://myphuquoc.net/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%ED%95%9C%EA%B5%AD%EA%B4%80/", photos: ["https://myphuquoc.net/covers-photo/tempus-fugit-jw-marriott-1.webp", "https://myphuquoc.net/covers-photo/tempus-fugit-jw-marriott-2.webp", "https://myphuquoc.net/covers-photo/tempus-fugit-jw-marriott-3.webp", "https://myphuquoc.net/covers-photo/tempus-fugit-jw-marriott-4.webp"], photoCredit: "마이푸꾸옥", photoLink: "https://myphuquoc.net/ko/business/tempus-fugit-jw-marriott" },
        { name: "냐항 까방", local: "Nhà hàng Cá Vàng", cat: ["로컬", "해산물"], menu: "베트남 요리", kid: "볶음밥 (추측)", info: "켐 비치 R163 · 22시까지", q: "Ca Vang Restaurant Khem Beach Phu Quoc", source: "https://myphuquoc.net/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%ED%95%9C%EA%B5%AD%EA%B4%80/", photos: ["https://myphuquoc.net/covers-photo/nha-hang-ca-vang-phu-quoc-1.webp", "https://myphuquoc.net/covers-photo/nha-hang-ca-vang-phu-quoc-2.webp", "https://myphuquoc.net/covers-photo/nha-hang-ca-vang-phu-quoc-3.webp", "https://myphuquoc.net/covers-photo/nha-hang-ca-vang-phu-quoc-4.webp"], photoCredit: "마이푸꾸옥", photoLink: "https://myphuquoc.net/ko/business/nha-hang-ca-vang-phu-quoc" },
        { name: "메오 키친", local: "MEO Kitchen", cat: ["로컬"], menu: "패밀리 세트 58만동, 반쎄오, 소고기 쌀국수, 반미 짜오", kid: "쌀국수 · 반쎄오 · 넓고 에어컨", info: "즈엉또 쩐흥다오 126 · 공항 가까움 · 한국어 메뉴", q: "MEO Kitchen Phu Quoc", source: "https://www.trvlogue.com/en/phu-quoc-central-dining", photos: ["https://lh3.googleusercontent.com/gps-cs-s/ANWiy9T64Ki3wSwS2lBq43ydA7CX_8GXeXYgfrkwqOqp0FtxkNRk-Bq0UhS4_nZ36GCzbQoKhYELSfiXXo_ARw8dX1D6sM-uLiCLgga0meCBB4cLj-NvPrKPZ2yBhx8o0SMdJYoxxJV3=w640-h480-k-no", "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QMpbbSajMc2g8lwsFDYPR0ksAkooM7uNsXcDY1pwAI3yspMCbeq-7d_yxZVMIGwSIPmllNWuWnCoFSrAw1K9gnYyOUz3_dPzs-5Q2F5svj650YR-7IKHGJea0m2zA7NHxZPF3eEaL4EnE=w640-h480-k-no"], photoCredit: "Google 지도 이용자" },
        { name: "엠어이 반미", local: "Em Ơi", cat: ["로컬", "카페"], menu: "소고기 치즈 반미, 코코넛 스무디", kid: "반미 (고추·소스 빼고)", info: "쩐흥다오 116 · 2층 좌석", q: "Em Oi banh mi Phu Quoc Tran Hung Dao", source: "https://www.trvlogue.com/en/phu-quoc-central-dining" },
        { name: "망고 언니", local: "Mango Unnie", cat: ["디저트"], menu: "망고 2kg 8만동 · 즉석에서 깎아 포장", kid: "망고", info: "즈엉또 쩐흥다오 114 · 간판이 잘 안 보임", q: "Mango Unnie Phu Quoc", source: "https://www.trvlogue.com/en/phu-quoc-central-dining", photos: ["https://lh3.googleusercontent.com/gps-cs-s/ANWiy9Qq5MxbreHPncA-n7AB3ib6dOU_yYC9gptSe8R8jDkOw1kTJnsNoNeI7DX3arxoduObSknFCq0QOLzI0z85Wag2mhZRNuhBTm8v-nbQ5wHwle9-VG12ynm0NjA4WZ2QPGlJBO2r=w640-h480-k-no", "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9SSAxJrovI2R6vpVaDpEFJx0t5dVomSgQZRDP856nXqK9JExzyPdDWM9wdcvDF_Hg4aqEeeCkhMo8EIeQBjpBstxhmmYBlQqXIIIixmbPU0KpC6Ur-XpQQq2BPJxKaKEJilN7T5-EYC3_Xu=w640-h480-k-no"], photoCredit: "Google 지도 이용자" },
      ],
    },
  ],
};
