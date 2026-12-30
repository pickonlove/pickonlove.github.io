// 앱스토어 링크에 어느 채널에서 왔는지(인스타·스레드 등 이름만) 붙임. 애플이 채널별 설치 '합계'를 세는 데만 쓰고, 여기에는 아무것도 저장하지 않음.
(function (root) {
  var PREFIX = [["ig", "insta"], ["threads", "threads"], ["yt", "youtube"], ["tistory", "tistory"], ["pickle", "pickle"], ["lounge", "lounge"]];

  // 정해 둔 이름만 씀. 모르는 값이면 빈 글자(쪽에 적힌 이름을 그대로 둠)
  function channel(search) {
    var q = new URLSearchParams(search), v = q.getAll("src").concat(q.getAll("utm_source"));
    if (v.length !== 1 || !/^[a-z0-9_]{1,24}$/.test(v[0])) return "";
    var hit = v[0].indexOf("insta") === 0 ? ["", "insta"] : PREFIX.filter(function (p) { return v[0].indexOf(p[0]) === 0; })[0];
    return hit ? hit[1] : "";
  }
  function store(page, search) {
    return "https://apps.apple.com/kr/app/id6845802739?pt=129969937&ct=" + (channel(search) || page) + "&mt=8";
  }

  if (typeof module !== "undefined") { module.exports = { channel: channel, store: store }; return; }
  var first = root.location.search; // 테스트 쪽은 진행하면서 주소의 꼬리표를 지우므로 처음 값을 씀
  root.pickonStore = function (page) { return store(page, first); };
  var ct = channel(first);
  if (!ct) return;
  root.document.querySelectorAll('a[href^="https://apps.apple.com/kr/app/id6845802739?"]').forEach(function (a) {
    var url = new URL(a.href);
    url.searchParams.set("ct", ct);
    a.href = url.href;
  });
})(this);
