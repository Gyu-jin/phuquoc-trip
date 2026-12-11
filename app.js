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

  var hero = $("hero");
  var banner = T.bannerImage || "images/banner.jpg";
  hero.style.backgroundImage = 'url("' + encodeURI(banner) + '")';
  if (!/.svg$/i.test(banner)) hero.className += " photo";

  $("credit").textContent = T.bannerCredit || "";

  var until = daysBetween(today, start);
  var inTrip = until <= 0 && today <= end;
  if (until > 0) {
    $("sum-dday").textContent = "D-" + until;
  } else if (inTrip) {
    $("sum-dday-label").textContent = "여행 중";
    $("sum-dday").textContent = (daysBetween(start, today) + 1) + "일차";
  } else {
    $("sum-dday-label").textContent = "여행";
    $("sum-dday").textContent = "완료 💙";
  }
  $("sum-days").textContent = (daysBetween(start, end) + 1) + "일";
  $("sum-people").textContent = T.travelers ? T.travelers + "명" : "-";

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
  $("flight-list").innerHTML = flights.length ? flights.map(function (f, fi) {
    var facts = [];
    if (f.from.terminal) facts.push("출발 " + f.from.terminal);
    if (f.to.terminal) facts.push("도착 " + f.to.terminal);
    if (f.baggage) facts.push(f.baggage);
    if (f.pnr) facts.push("항공사 예약번호 " + f.pnr);
    return '<article class="card flight' + (fi % 2 ? " back" : "") + '">' +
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
    var img = /^(https?:\/\/|images\/)/i.test(s.image || "") ? s.image : "";
    return '<article class="card">' +
      (img ? '<figure class="stay-photo"><img src="' + esc(img) + '" alt="' + esc(s.name) + '" loading="lazy" onerror="this.parentNode.style.display=\'none\'">' +
        (s.imageCredit ? "<figcaption>" + esc(s.imageCredit) + "</figcaption>" : "") + "</figure>" : "") +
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
    var isToday = d.date === todayKey;
    var open = inTrip ? isToday : true; // 여행 중에는 오늘 일정만 펼침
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
    var sub = [d.title, items.length ? "일정 " + items.length + "개" : "준비 중"].filter(Boolean).join(" · ");
    return '<details class="card day' + (isToday ? " today" : "") + '" id="day-' + (i + 1) + '"' + (open ? " open" : "") + ">" +
      '<summary><span class="day-no">DAY<b>' + (i + 1) + "</b></span>" +
      '<span class="day-info"><span class="day-date">' + esc(fmtDate(d.date)) + "</span><br>" +
      '<span class="day-title">' + esc(sub) + "</span></span>" +
      '<span class="chev" aria-hidden="true"></span></summary>' +
      '<div class="day-body">' + body + "</div></details>";
  }).join("") : '<div class="empty">일정 준비 중</div>';

  // 접기 / 펼치기
  var dayEls = [].slice.call(document.querySelectorAll("details.day"));
  var toggleBtn = $("toggle-all");
  function anyOpen() { return dayEls.some(function (el) { return el.open; }); }
  function syncBtn() { toggleBtn.textContent = anyOpen() ? "모두 접기" : "모두 펼치기"; }
  toggleBtn.addEventListener("click", function () {
    var next = !anyOpen();
    dayEls.forEach(function (el) { el.open = next; });
    syncBtn();
  });
  dayEls.forEach(function (el) { el.addEventListener("toggle", syncBtn); });
  if (!dayEls.length) toggleBtn.style.display = "none";
  syncBtn();

  // 날짜 칩을 누르면 해당 날짜를 펼치고 이동
  [].forEach.call(document.querySelectorAll("#day-chips .chip"), function (chip) {
    chip.addEventListener("click", function () {
      var el = document.querySelector(chip.getAttribute("href"));
      if (el) el.open = true;
    });
  });

  /* ---------- 뗏 안내 ---------- */
  var tet = T.tet || [];
  $("tet-note").textContent = "연휴 2/4~2/10 · 설날 2/6(토)" + (T.tetCheckedOn ? " · 확인일 " + T.tetCheckedOn : "") + " · 출발 전 다시 확인하세요";
  $("tet-list").innerHTML = tet.length ? '<div class="card">' + tet.map(function (t) {
    return '<div class="tet-item' + (t.level === "warn" ? " warn" : "") + '">' +
      '<div class="tet-date">' + (t.date ? esc(fmtShort(t.date) + " " + WEEK[parseDate(t.date).getDay()]) : "공통") + "</div>" +
      '<div class="tet-body"><div class="tet-title">' + esc(t.title) +
      (t.guess ? '<span class="tag guess">추측</span>' : "") + "</div>" +
      (t.note ? '<div class="tet-note">' + esc(t.note) + "</div>" : "") +
      (safeUrl(t.source) ? '<a class="src" href="' + esc(t.source) + '" target="_blank" rel="noopener">출처</a>' : "") +
      "</div></div>";
  }).join("") + "</div>" : '<div class="empty">준비 중</div>';

  /* ---------- 일정별 맛집 ---------- */
  var food = T.food || [];
  var FAV_KEY = "pq-food-fav-" + T.startDate;
  var favs = {};
  try { favs = JSON.parse(localStorage.getItem(FAV_KEY) || "{}") || {}; } catch (e) { favs = {}; }
  var CATS = ["전체", "로컬", "한식", "해산물", "양식", "카페", "디저트"];
  var fDay = "all", fCat = "전체", fFav = false;
  function mapUrl(q) { return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q); }
  function placeKey(g, p) { return g.date + "/" + p.name; }

  var foodDates = [];
  food.forEach(function (g) { if (foodDates.indexOf(g.date) < 0) foodDates.push(g.date); });
  $("food-days").innerHTML = '<a class="chip on" href="#food" data-day="all"><b>전체</b>일정</a>' +
    foodDates.map(function (d) {
      var i = days.map(function (x) { return x.date; }).indexOf(d);
      return '<a class="chip" href="#food" data-day="' + esc(d) + '"><b>' + (i >= 0 ? i + 1 + "일차" : fmtShort(d)) + "</b>" +
        fmtShort(d) + " " + WEEK[parseDate(d).getDay()] + "</a>";
    }).join("");
  $("food-cats").innerHTML = CATS.map(function (c, i) {
    return '<button type="button" data-cat="' + esc(c) + '"' + (i ? "" : ' class="on"') + ">" + esc(c) + "</button>";
  }).join("");

  function renderFood() {
    var html = food.map(function (g) {
      if (fDay !== "all" && g.date !== fDay) return "";
      var list = (g.places || []).filter(function (p) {
        if (fFav && !favs[placeKey(g, p)]) return false;
        if (fCat === "전체") return true;
        return (p.cat || []).indexOf(fCat) >= 0;
      });
      if (!list.length) return "";
      return '<div class="card food-group"><h3><small>' + esc(fmtDate(g.date)) + "</small>" + esc(g.title) + "</h3>" +
        (g.note ? '<p class="food-group-note">' + esc(g.note) + "</p>" : "") +
        list.map(function (p) {
          var key = placeKey(g, p);
          var src = safeUrl(p.source);
          return '<div class="place"><div class="place-body">' +
            '<div class="place-name">' + esc(p.name) + "</div>" +
            (p.local ? '<div class="place-local">' + esc(p.local) + "</div>" : "") +
            '<div class="place-tags">' + (p.famous ? '<span class="tag hot">유명</span>' : "") +
            (p.cat || []).map(function (c) { return '<span class="tag cat">' + esc(c) + "</span>"; }).join("") +
            "</div>" +
            (p.menu ? '<div class="place-line">🍴 ' + esc(p.menu) + "</div>" : "") +
            (p.kid ? '<div class="place-line kid">👶 ' + esc(p.kid) + "</div>" : "") +
            (p.info ? '<div class="place-line meta">📍 ' + esc(p.info) + "</div>" : "") +
            '<div class="place-line tet">🧧 ' + esc(p.tet || "뗏 영업 미확인 · 전날 확인") + "</div>" +
            '<div class="place-links"><a href="' + esc(mapUrl(p.q || p.local || p.name)) + '" target="_blank" rel="noopener">📷 사진·메뉴·지도</a>' +
            (src ? '<a href="' + esc(src) + '" target="_blank" rel="noopener">출처</a>' : "") + "</div>" +
            "</div>" +
            '<button type="button" class="fav' + (favs[key] ? " on" : "") + '" data-key="' + esc(key) + '" aria-label="찜하기">♥</button>' +
            "</div>";
        }).join("") + "</div>";
    }).join("");
    $("food-list").innerHTML = html || '<div class="empty">' + (fFav ? "아직 찜한 곳이 없어요 ♥를 눌러보세요" : "조건에 맞는 곳이 없어요") + "</div>";
  }

  $("food-days").addEventListener("click", function (e) {
    var a = e.target.closest("[data-day]");
    if (!a) return;
    e.preventDefault();
    fDay = a.getAttribute("data-day");
    [].forEach.call(this.children, function (c) { c.classList.toggle("on", c === a); });
    renderFood();
  });
  $("food-cats").addEventListener("click", function (e) {
    var b = e.target.closest("[data-cat]");
    if (!b) return;
    fCat = b.getAttribute("data-cat");
    [].forEach.call(this.children, function (c) { c.classList.toggle("on", c === b); });
    renderFood();
  });
  $("food-fav-only").addEventListener("click", function () {
    fFav = !fFav;
    this.classList.toggle("on", fFav);
    renderFood();
  });
  $("food-list").addEventListener("click", function (e) {
    var b = e.target.closest(".fav");
    if (!b) return;
    var k = b.getAttribute("data-key");
    if (favs[k]) delete favs[k]; else favs[k] = 1;
    try { localStorage.setItem(FAV_KEY, JSON.stringify(favs)); } catch (er) {}
    if (fFav) renderFood(); else b.classList.toggle("on", !!favs[k]);
  });
  renderFood();

  /* ---------- 예약 체크리스트 ---------- */
  var bookings = T.bookings || [];
  var STATUS = {
    "미예약": { cls: "todo", icon: "○" },
    "예약완료": { cls: "booked", icon: "◐" },
    "결제완료": { cls: "done", icon: "✓" },
  };
  if (!bookings.length) {
    $("booking-box").innerHTML = '<div class="empty">예약할 항목이 없어요</div>';
  } else {
    var nBooked = 0, nPaid = 0;
    bookings.forEach(function (b) {
      if (b.status === "결제완료") { nPaid++; nBooked++; }
      else if (b.status === "예약완료") nBooked++;
    });
    var pct = Math.round(nBooked / bookings.length * 100);
    $("booking-box").innerHTML = '<div class="card">' +
      '<div class="bk-progress"><div class="bk-progress-text"><b>' + nBooked + " / " + bookings.length + "</b> 예약됨" +
      '<span class="muted"> · 결제완료 ' + nPaid + "개</span></div>" +
      '<div class="bk-bar"><span style="width:' + pct + '%"></span></div></div>' +
      '<ul class="bk-list">' + bookings.map(function (b) {
        var st = STATUS[b.status] || STATUS["미예약"];
        var label = STATUS[b.status] ? b.status : "미예약";
        var due = "";
        if (b.deadline && st.cls !== "done") {
          var left = daysBetween(today, parseDate(b.deadline));
          var dcls = left < 0 ? " over" : left <= 14 ? " soon" : "";
          var dtxt = left < 0 ? "마감 지남" : left === 0 ? "오늘 마감" : "D-" + left;
          due = '<div class="bk-due' + (st.cls === "booked" ? "" : dcls) + '">' +
            fmtShort(b.deadline) + "까지 · " + dtxt + "</div>";
        }
        return '<li class="bk-item ' + st.cls + '">' +
          '<span class="bk-check" aria-hidden="true">' + st.icon + "</span>" +
          '<div class="bk-body"><div class="bk-name">' + esc(b.name) + "</div>" +
          (b.note ? '<div class="bk-note">' + esc(b.note) + "</div>" : "") + due + "</div>" +
          '<span class="bk-status ' + st.cls + '">' + esc(label) + "</span></li>";
      }).join("") + "</ul></div>";
  }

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

  /* ---------- 준비물 ---------- */
  var packing = T.packing || [];
  var PACK_KEY = "pq-packing-" + T.startDate;
  var checked = {};
  try { checked = JSON.parse(localStorage.getItem(PACK_KEY) || "{}") || {}; } catch (e) { checked = {}; }
  function saveChecked() { try { localStorage.setItem(PACK_KEY, JSON.stringify(checked)); } catch (e) {} }

  function packItem(it) { return typeof it === "string" ? { name: it } : it; }

  $("pack-list").innerHTML = packing.length ? packing.map(function (g) {
    return '<div class="card pack-group"><h3>' + esc(g.icon || "") + " " + esc(g.group) + "</h3>" +
      '<ul class="pack">' + (g.items || []).map(function (raw) {
        var it = packItem(raw);
        var key = g.group + "/" + it.name;
        return '<li><label><input type="checkbox" data-key="' + esc(key) + '"' + (checked[key] ? " checked" : "") + ">" +
          '<span class="pack-text"><span class="pack-name">' + esc(it.name) + "</span>" +
          (it.tip ? '<span class="pack-tip">' + esc(it.tip) + "</span>" : "") +
          "</span></label></li>";
      }).join("") + "</ul></div>";
  }).join("") : '<div class="empty">준비물 목록 준비 중</div>';

  var boxes = [].slice.call(document.querySelectorAll("#pack-list input[type=checkbox]"));
  function syncPack() {
    var done = boxes.filter(function (b) { return b.checked; }).length;
    $("pack-progress").textContent = boxes.length
      ? "챙긴 것 " + done + " / " + boxes.length + (done === boxes.length ? " · 짐 싸기 끝! 🎉" : "") + " · 체크는 이 기기에만 저장돼요"
      : "";
    $("pack-reset").style.display = done ? "" : "none";
  }
  boxes.forEach(function (b) {
    b.addEventListener("change", function () {
      if (b.checked) checked[b.getAttribute("data-key")] = 1;
      else delete checked[b.getAttribute("data-key")];
      saveChecked();
      syncPack();
    });
  });
  $("pack-reset").addEventListener("click", function () {
    checked = {};
    saveChecked();
    boxes.forEach(function (b) { b.checked = false; });
    syncPack();
  });
  syncPack();

  /* ---------- 비상 연락처 ---------- */
  var contacts = T.contacts || [];
  function telHref(t) { return "tel:" + String(t).replace(/[^\d+]/g, ""); }
  function srcLink(u) {
    u = safeUrl(u);
    return u ? '<a class="src" href="' + esc(u) + '" target="_blank" rel="noopener">출처</a>' : "";
  }
  $("contact-list").innerHTML = contacts.length ? contacts.map(function (g) {
    return '<div class="card contact-group"><h3>' + esc(g.icon || "") + " " + esc(g.group) + srcLink(g.source) + "</h3>" +
      (g.note ? '<p class="contact-note">' + esc(g.note) + "</p>" : "") +
      (g.items || []).map(function (c) {
        var map = safeUrl(c.map);
        return '<div class="contact">' +
          '<div class="contact-info"><div class="contact-name">' + esc(c.name) +
          (c.unverified ? '<span class="tag plan">확인 필요</span>' : "") + "</div>" +
          (c.tip ? '<div class="contact-tip">' + esc(c.tip) + "</div>" : "") +
          '<div class="contact-links">' +
          (map ? '<a href="' + esc(map) + '" target="_blank" rel="noopener">📍 지도</a>' : "") +
          srcLink(c.source) + "</div></div>" +
          '<a class="call" href="' + esc(telHref(c.tel)) + '">📞 ' + esc(c.tel) + "</a>" +
          "</div>";
      }).join("") + "</div>";
  }).join("") : '<div class="empty">연락처 준비 중</div>';
})();
