(function () {
  "use strict";

  /* 맛집·뗏 페이지 (food.html) */
  var T = window.TRIP;
  var WEEK = ["일", "월", "화", "수", "목", "금", "토"];
  function $(id) { return document.getElementById(id); }
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function parseDate(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function fmtDate(s) { var d = parseDate(s); return (d.getMonth() + 1) + "월 " + d.getDate() + "일 (" + WEEK[d.getDay()] + ")"; }
  function fmtShort(s) { var d = parseDate(s); return (d.getMonth() + 1) + "/" + d.getDate(); }
  function safeUrl(u) { return /^https?:\/\//i.test(u || "") ? u : ""; }

  document.title = "맛집 · 뗏 안내 | " + T.title;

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
      var i = (T.days || []).map(function (x) { return x.date; }).indexOf(d);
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
          var photos = (p.photos || []).filter(function (u) { return /^https:\/\//.test(u); });
          return '<div class="place"><div class="place-body">' +
            '<div class="place-name">' + esc(p.name) + "</div>" +
            (p.local ? '<div class="place-local">' + esc(p.local) + "</div>" : "") +
            '<div class="place-tags">' + (p.famous ? '<span class="tag hot">유명</span>' : "") +
            (p.cat || []).map(function (c) { return '<span class="tag cat">' + esc(c) + "</span>"; }).join("") +
            "</div>" +
            (photos.length ? '<div class="place-photos">' + photos.map(function (u) {
              return '<a href="' + esc(u) + '" target="_blank" rel="noopener"><img src="' + esc(u) + '" alt="' + esc(p.name) + ' 사진" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.style.display=\'none\'"></a>';
            }).join("") + "</div>" +
              '<div class="place-credit">사진: ' + (safeUrl(p.photoLink) ? '<a href="' + esc(p.photoLink) + '" target="_blank" rel="noopener">' + esc(p.photoCredit || "") + "</a>" : esc(p.photoCredit || "")) + "</div>" : "") +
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

})();
