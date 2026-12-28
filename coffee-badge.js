// 커피 이벤트 쪽의 '지금 응모' 한 줄. coffee-stats.json(운영 도구가 센 개수만)이 없거나 낡았으면 아무것도 보여 주지 않음.
(function (root) {
  var MAX_AGE = 26 * 3600e3; // 하루 두 번 고치므로 26시간 넘으면 낡은 것
  var DRAW = { 1: ["1월 3일(일)", "1월 5일(화)"], 2: ["1월 17일(일)", "1월 19일(화)"] };

  function badge(s, now) {
    if (!s || !DRAW[s.round] || !Number.isInteger(s.seats) || !Number.isInteger(s.entered) || s.seats < 1 || s.entered < 0) return null;
    var at = Date.parse(s.updated), end = Date.parse(s.closes);
    if (!(at <= now + 300e3) || now - at > MAX_AGE || !end) return null;
    var n = s.entered, day = DRAW[s.round];
    var when = new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(at) + " 기준";
    if (now >= end) return n ? { big: n + "명이 응모했어요", mid: day[1] + "에 추첨해요.", small: when } : null;
    var small = day[0] + " 밤 12시 마감 · " + (n ? "프로필을 완성한 분만 센 수 · " : "") + when;
    if (n <= s.seats) return { big: s.seats + "명까지는 모두 당첨", mid: (n ? "지금 " + n + "명이 응모했어요. " : "") + s.seats + "명이 넘으면 추첨해요.", small: small };
    return {
      big: "지금 " + n + "명 응모, 당첨 확률 " + Math.floor(s.seats * 100 / n) + "%",
      mid: "응모가 늘면 확률이 바뀌어요." + (s.round === 1 ? " 1차에서 안 되셔도 2차에 그대로 들어가요." : ""), small: small
    };
  }

  if (typeof module !== "undefined") { module.exports = badge; return; }
  // 안드로이드 폰에서는 안드로이드 단추를 먼저, 진하게 보여 줌
  if (/android/i.test(navigator.userAgent)) document.querySelectorAll('a.btn.line[href="app.html"]').forEach(function (a) {
    var i = a.previousElementSibling;
    if (!i || i.href.indexOf("https://apps.apple.com/") !== 0) return;
    a.classList.remove("line"); i.classList.add("line"); i.before(a, " ");
  });
  fetch("coffee-stats.json?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (s) {
    var b = badge(s, Date.now()), box = document.getElementById("now");
    if (!b || !box) return;
    ["big", "mid", "small"].forEach(function (k) { box.querySelector("." + k).textContent = b[k]; });
    box.hidden = false;
  }).catch(function () {});
})(this);
