// Internal tool (Itai, 13.12.2026): builds a post link like https://achya-ben-harush.com/ig?c=reel-handstand-1312
// ?c= must match [A-Za-z0-9_-]{1,40} (see go.js / app.js), so Hebrew is transliterated and the date is added.
(function () {
  var BASE = "https://achya-ben-harush.com/";
  var HE = { "א": "a", "ב": "b", "ג": "g", "ד": "d", "ה": "h", "ו": "v", "ז": "z", "ח": "ch", "ט": "t", "י": "y", "כ": "k", "ך": "k", "ל": "l", "מ": "m", "ם": "m", "נ": "n", "ן": "n", "ס": "s", "ע": "a", "פ": "p", "ף": "f", "צ": "tz", "ץ": "tz", "ק": "k", "ר": "r", "ש": "sh", "ת": "t" };
  var $ = function (id) { return document.getElementById(id); };
  var form = $("f"), name = $("name"), res = $("res"), done = $("done");

  function slug(text) {
    var out = "";
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (HE[ch] !== undefined) out += HE[ch];
      else if (/[A-Za-z0-9]/.test(ch)) out += ch.toLowerCase();
      else out += "-";
    }
    return out.replace(/-+/g, "-").replace(/^-|-$/g, "");
  }
  function today() {
    var d = new Date();
    return String(d.getDate()).padStart(2, "0") + String(d.getMonth() + 1).padStart(2, "0");
  }
  function build() {
    var net = form.querySelector("input[name=net]:checked").value;
    var s = slug(name.value.trim());
    if (!s) { res.hidden = true; return; }
    var tag = (s.slice(0, 34).replace(/-$/, "") + "-" + today());
    $("tag").textContent = tag;
    $("url").textContent = BASE + net + "?c=" + tag;
    done.textContent = "";
    res.hidden = false;
  }
  form.addEventListener("input", build);
  form.addEventListener("change", build);
  form.addEventListener("submit", function (e) { e.preventDefault(); build(); });
  $("copy").addEventListener("click", function () {
    var url = $("url").textContent;
    var ok = function () { done.textContent = "הקישור הועתק. אפשר להדביק אותו בפוסט."; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(ok, function () { done.textContent = "לא הצלחתי להעתיק. לחצו לחיצה ארוכה על הקישור והעתיקו."; });
    else done.textContent = "לחצו לחיצה ארוכה על הקישור והעתיקו.";
  });
  $("again").addEventListener("click", function () { name.value = ""; res.hidden = true; name.focus(); });
})();
