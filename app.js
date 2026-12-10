(function () {
  "use strict";

  var T = window.TRIP;
  var WEEK = ["일", "월", "화", "수", "목", "금", "토"];
  var ICONS = { flight: "✈️", stay: "🏨", spot: "📸", food: "🍜", move: "🚕", etc: "📌" };

  function $(id) { return document.getElementById(id); }

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // "2027-02-03" → 현지 자정 Date (시간대 오차 방지)
  function parseDate(s) {
    var p = s.split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }
  function fmtDate(s) {
    var d = parseDate(s);
    return (d.getMonth() + 1) + "월 " + d.getDate() + "일 (" + WEEK[d.getDay()] + ")";
  }
  function fmtShort(s) {
    var d = parseDate(s);
    return (d.getMonth() + 1) + "/" + d.getDate();
  }
  function daysBetween(a, b) { return Math.round((b - a) / 86400000); }
  function won(n) { return Number(n || 0).toLocaleString("ko-KR") + "원"; }
  function safeUrl(u) { return /^https?:\/\//i.test(u || "") ? u : ""; }

  var now = new Date();
  var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  var start = parseDate(T.startDate);
  var end = parseDate(T.endDate);

  /* ---------- 상단 ---------- */
  document.title = T.title;
  $("hero-title").textContent = T.title;
  $("hero-sub").textContent = T.subtitle || "";
  $("hero-dates").textContent = fmtDate(T.startDate) + " ~ " + fmtDate(T.endDate);

  var until = daysBetween(today, start);
  var dday;
  if (until > 0) dday = "D-" + until;
  else if (today <= end) dday = "여행 " + (daysBetween(start, today) + 1) + "일차 🎉";
  else dday = "다녀왔어요 💙";
  $("hero-dday").textContent = dday;

  var total = daysBetween(start, end) + 1;
  $("hero-nights").textContent = total + "일 일정";
  $("hero-people").textContent = T.travelers ? T.travelers + "명" : "";
  if (!T.travelers) $("hero-people").style.display = "none";

  /* ---------- 항공 ---------- */
  function endHtml(e) {
    return '<div class="end">' +
      '<div class="code">' + esc(e.code) + "</div>" +
      '<div class="city">' + esc(e.city) + "</div>" +
      '<div class="time">' + esc(e.time) + "</div>" +
      '<div class="date">' + esc(fmtDate(e.date)) + "</div>" +
      "</div>";
  }

  var flights = T.flights || [];
  $("flight-list").innerHTML = flights.length ? flights.map(function (f) {
    var facts = [];
    if (f.from.terminal) facts.push("출발 " + f.from.terminal);
    if (f.to.terminal) facts.push("도착 " + f.to.terminal);
    if (f.baggage) facts.push(f.baggage);
    return '<article class="card">' +
      '<div class="flight-head"><span class="pill">' + esc(f.label) + "</span>" +
      '<span class="flight-name">' + esc(f.airline) + " " + esc(f.flightNo) + "</span></div>" +
      '<div class="route">' + endHtml(f.from) +
      '<div class="mid"><div class="plane">✈</div>' + esc(f.duration || "") + "</div>" +
      endHtml(f.to) + "</div>" +
      '<div class="facts">' +
      facts.map(function (x) { return '<span class="fact">' + esc(x) + "</span>"; }).join("") +
      (f.note ? '<span class="fact warn">' + esc(f.note) + "</span>" : "") +
      "</div></article>";
  }).join("") : '<div class="empty">항공편 예약 예정</div>';

  /* ---------- 숙소 ---------- */
  var stays = T.stays || [];
  $("stay-list").innerHTML = stays.length ? stays.map(function (s) {
    var nights = daysBetween(parseDate(s.checkIn), parseDate(s.checkOut));
    var map = safeUrl(s.map);
    return '<article class="card">' +
      '<div class="stay-name">' + esc(s.name) + "</div>" +
      '<div class="stay-dates">' +
      "<div><span>체크인</span><b>" + esc(fmtDate(s.checkIn)) + "</b></div>" +
      "<div><span>체크아웃</span><b>" + esc(fmtDate(s.checkOut)) + "</b></div></div>" +
      '<div class="stay-meta">' + nights + "박" +
      (s.room ? " · " + esc(s.room) : "") +
      (s.note ? " · " + esc(s.note) : "") + "</div>" +
      (s.address ? '<div class="stay-meta">📍 ' + esc(s.address) + "</div>" : "") +
      (map ? '<a class="btn" href="' + esc(map) + '" target="_blank" rel="noopener">지도 보기</a>' : "") +
      "</article>";
  }).join("") : '<div class="empty">🏨 숙소 예약 예정<br>예약하면 여기에 표시됩니다</div>';

  /* ---------- 일정 ---------- */
  var days = T.days || [];
  var todayKey = today.getFullYear() + "-" +
    ("0" + (today.getMonth() + 1)).slice(-2) + "-" + ("0" + today.getDate()).slice(-2);

  $("day-chips").innerHTML = days.map(function (d, i) {
    var dt = parseDate(d.date);
    return '<a class="chip' + (d.date === todayKey ? " today" : "") + '" href="#day-' + (i + 1) + '">' +
      "<b>" + (i + 1) + "일차</b>" + fmtShort(d.date) + " " + WEEK[dt.getDay()] + "</a>";
  }).join("");

  $("day-list").innerHTML = days.length ? days.map(function (d, i) {
    var items = d.items || [];
    var body = items.length
      ? '<ol class="timeline">' + items.map(function (it) {
          var map = safeUrl(it.map);
          return "<li>" +
            '<div class="t-time">' + esc(it.time || "") + "</div>" +
            '<div class="t-icon">' + (ICONS[it.type] || ICONS.etc) + "</div>" +
            '<div class="t-body"><div class="t-title">' + esc(it.title) + "</div>" +
            (it.note ? '<div class="t-note">' + esc(it.note) + "</div>" : "") +
            (map ? '<a class="t-map" href="' + esc(map) + '" target="_blank" rel="noopener">📍 지도 보기</a>' : "") +
            "</div></li>";
        }).join("") + "</ol>"
      : '<p class="day-empty">일정 준비 중이에요 ✏️</p>';
    return '<article class="card day' + (d.date === todayKey ? " today" : "") + '" id="day-' + (i + 1) + '">' +
      '<div class="day-head"><span class="day-no">' + (i + 1) + "일차</span>" +
      '<span class="day-date">' + esc(fmtDate(d.date)) + "</span>" +
      (d.title ? '<span class="day-title">' + esc(d.title) + "</span>" : "") +
      "</div>" + body + "</article>";
  }).join("") : '<div class="empty">일정 준비 중</div>';

  /* ---------- 금액 ---------- */
  var costs = T.costs || [];
  if (!costs.length) {
    $("cost-box").innerHTML = '<div class="empty">아직 예약한 내역이 없어요</div>';
  } else {
    var sum = 0, paid = 0, groups = [], byCat = {};
    costs.forEach(function (c) {
      var a = Number(c.amount) || 0;
      sum += a;
      if (c.paid) paid += a;
      var k = c.category || "기타";
      if (!byCat[k]) { byCat[k] = { name: k, sum: 0, rows: [] }; groups.push(byCat[k]); }
      byCat[k].sum += a;
      byCat[k].rows.push(c);
    });
    var per = T.travelers ? "<small>1인당 약 " + won(Math.round(sum / T.travelers)) + "</small>" : "";
    $("cost-box").innerHTML = '<div class="card">' +
      '<div class="total"><span>현재까지 총 금액</span><b>' + won(sum) + "</b>" + per + "</div>" +
      '<div class="split"><div><span>결제 완료</span><b>' + won(paid) + "</b></div>" +
      '<div class="plan"><span>결제 예정</span><b>' + won(sum - paid) + "</b></div></div>" +
      groups.map(function (g) {
        return '<div class="cost-group"><h3><span>' + esc(g.name) + "</span><span>" + won(g.sum) + "</span></h3>" +
          g.rows.map(function (c) {
            return '<div class="cost-row"><div class="cost-name">' + esc(c.name) +
              (c.paid ? '<span class="tag paid">완료</span>' : '<span class="tag plan">예정</span>') +
              '</div><div class="cost-amount">' + won(c.amount) + "</div></div>";
          }).join("") + "</div>";
      }).join("") + "</div>";
  }
})();
