/* सरकारी कागज़ गाइड — ऐप का लॉजिक
   बिना किसी फ्रेमवर्क के, छोटा और सीधा। */

(function () {
  "use strict";

  var SERVICES = window.SERVICES || [];
  var CATS = window.CATEGORIES || [];
  var SITS = window.SITUATIONS || [];

  var byId = {};
  var catById = {};
  var sitById = {};

  SERVICES.forEach(function (s) { byId[s.id] = s; });
  CATS.forEach(function (c) { catById[c.id] = c; });
  SITS.forEach(function (s) { sitById[s.id] = s; });

  var app = document.getElementById("app");

  /* ---------- छोटे हेल्पर ---------- */

  function esc(v) {
    return String(v === null || v === undefined ? "" : v)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function icon(name) {
    var paths = {
      identity: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.2"/><path d="M6.2 16.4c.4-1.6 1.5-2.4 2.8-2.4s2.4.8 2.8 2.4"/><path d="M14.5 10.5h4M14.5 13.5h4"/>',
      vehicle: '<path d="M4 16v-3.2l2.2-4A2 2 0 0 1 8 7.7h8a2 2 0 0 1 1.8 1.1l2.2 4V16"/><path d="M3 16h18"/><circle cx="7.3" cy="17.6" r="1.6"/><circle cx="16.7" cy="17.6" r="1.6"/><path d="M6 12.6h12"/>',
      civil: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h4"/><circle cx="16.2" cy="16.2" r="2.2"/><path d="M14.8 18l-.5 3 1.9-1 1.9 1-.5-3"/>',
      certificate: '<circle cx="12" cy="9" r="5"/><path d="M9 13.4 8 21l4-2 4 2-1-7.6"/>',
      welfare: '<path d="M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.7-7 9-7 9z"/>',
      land: '<path d="M3 11l9-7 9 7"/><path d="M6 10.2V20h12v-9.8"/><path d="M10 20v-5h4v5"/>',
      business: '<path d="M4 9h16v11H4z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/><path d="M4 13.5h16"/>'
    };
    return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (paths[name] || paths.certificate) + "</svg>";
  }

  var store = {
    key: function (type, id) { return "skg." + type + "." + id; },
    get: function (type, id) {
      try {
        var raw = localStorage.getItem(this.key(type, id));
        var arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr : [];
      } catch (e) { return []; }
    },
    set: function (type, id, arr) {
      try { localStorage.setItem(this.key(type, id), JSON.stringify(arr)); } catch (e) {}
    }
  };

  function catColor(id) {
    return (catById[id] && catById[id].color) || "#B4530A";
  }

  function docProgressOf(s) {
    var arr = store.get("docs", s.id);
    var valid = arr.filter(function (i) {
      return typeof i === "number" && i >= 0 && i < s.docs.length;
    });
    if (!valid.length) return null;
    return { on: valid.length, total: s.docs.length };
  }

  /* ---------- कार्ड ---------- */

  function serviceCard(s) {
    var prog = docProgressOf(s);
    var badge = prog ? '<span class="mini-badge">' + prog.on + "/" + prog.total + " कागज़</span>" : "";
    return '<a class="svc" href="#/s/' + esc(s.id) + '">' +
      '<span class="svc-ic" style="--c:' + catColor(s.cat) + '">' + icon(s.cat) + "</span>" +
      '<span class="svc-body"><strong>' + esc(s.title) + "</strong><small>" + esc(s.sub) + "</small></span>" +
      badge +
      '<span class="chev" aria-hidden="true">›</span>' +
      "</a>";
  }

  function catCard(c) {
    var n = SERVICES.filter(function (s) { return s.cat === c.id; }).length;
    return '<a class="cat" href="#/c/' + esc(c.id) + '" style="--c:' + esc(c.color) + '">' +
      '<span class="cat-ic">' + icon(c.id) + "</span>" +
      "<strong>" + esc(c.name) + "</strong>" +
      "<small>" + esc(c.sub) + "</small>" +
      '<span class="badge">' + n + " कागज़</span>" +
      "</a>";
  }

  function sitCard(s) {
    return '<a class="sit" href="#/h/' + esc(s.id) + '">' +
      "<span>" +
      "<strong>" + esc(s.title) + "</strong>" +
      "<small>" + esc(s.sub) + "</small>" +
      "</span>" +
      '<span class="chev" aria-hidden="true">›</span>' +
      "</a>";
  }

  /* ---------- पेज ---------- */

  function hero() {
    return '<section class="hero">' +
      '<p class="eyebrow">मुफ़्त • बिना लॉगिन • हिंदी में</p>' +
      "<h1>कागज़ का चक्कर,<br>एक जगह खत्म</h1>" +
      '<p class="lead">कौन सा कागज़ बनवाना है, कहाँ जाना है, क्या-क्या साथ ले जाना है और कितने पैसे लगेंगे — सब यहीं, आसान भाषा में।</p>' +
      '<div class="searchbox">' +
      '<svg class="search-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>' +
      '<input id="q" type="search" autocomplete="off" placeholder="खोजें — आधार, पासपोर्ट, आय प्रमाण पत्र…" aria-label="कागज़ खोजें">' +
      "</div>" +
      "</section>";
  }

  function homeView() {
    var quickIds = ["aadhaar-new", "pan-new", "passport-new", "voter-new", "ll", "ration-new", "birth-new", "income-cert"];
    var quick = quickIds.map(function (id) { return byId[id]; }).filter(Boolean);

    var html = hero();

    html += '<div id="results" hidden></div>';
    html += '<div id="homeMain">';

    html += '<section class="block">' +
      '<h2 class="block-title">सबसे ज़्यादा काम आने वाले</h2>' +
      '<div class="chips">' +
      quick.map(function (s) { return '<a class="chip" href="#/s/' + esc(s.id) + '">' + esc(s.title) + "</a>"; }).join("") +
      "</div></section>";

    html += '<section class="block">' +
      '<h2 class="block-title">कागज़ का प्रकार चुनें</h2>' +
      '<div class="cat-grid">' + CATS.map(catCard).join("") + "</div>" +
      "</section>";

    html += '<section class="block">' +
      '<div class="block-head"><h2 class="block-title">यह हुआ तो क्या करें</h2><a class="more" href="#/halat">सभी देखें</a></div>' +
      '<p class="block-sub">शादी, बच्चा, शिफ्टिंग, कागज़ खो जाना — सही क्रम में क्या-क्या करना है।</p>' +
      '<div class="sit-list">' + SITS.slice(0, 5).map(sitCard).join("") + "</div>" +
      "</section>";

    html += '<section class="block how">' +
      '<h2 class="block-title">यह ऐप कैसे काम करता है</h2>' +
      '<ol class="how-list">' +
      "<li><span>1</span><div><strong>अपना कागज़ खोजें</strong><small>नाम या शब्द से — जैसे “आधार”, “जाति”, “गाड़ी”।</small></div></li>" +
      "<li><span>2</span><div><strong>कागज़ों की चेकलिस्ट टिक करें</strong><small>जो-जो तैयार है, टिक करते जाएँ। सब तैयार होने पर जाएँ।</small></div></li>" +
      "<li><span>3</span><div><strong>स्टेप 1-2-3 फॉलो करें</strong><small>कहाँ जाना है, कितनी फीस है और क्या ग़लती न करें — सब लिखा है।</small></div></li>" +
      "</ol></section>";

    html += '<section class="block note">' +
      "<h2 class=\"block-title\">ऐजेंट को पैसा देने की ज़रूरत नहीं</h2>" +
      "<p>यहाँ की जानकारी वही है जो सरकारी दफ़्तर और पोर्टल पर मुफ़्त मिलती है। फॉर्म खुद भरें, फीस सिर्फ़ सरकारी रसीद पर दें — बीच वाले को नहीं।</p>" +
      '<p class="small">फीस और नियम बदल सकते हैं। हर पेज पर दिया आधिकारिक लिंक काम शुरू करने से पहले एक बार देख लें।</p>' +
      "</section>";

    html += "</div>";
    return html;
  }

  function categoryView(id) {
    var c = catById[id];
    if (!c) return notFound("यह श्रेणी नहीं मिली।");
    var list = SERVICES.filter(function (s) { return s.cat === id; });
    return '<a class="back" href="#/">← होम</a>' +
      '<section class="page-head" style="--c:' + esc(c.color) + '">' +
      '<span class="page-ic">' + icon(c.id) + "</span>" +
      "<h1>" + esc(c.name) + "</h1>" +
      '<p class="lead">' + esc(c.sub) + " — " + list.length + " कागज़</p>" +
      "</section>" +
      '<div class="list">' + list.map(serviceCard).join("") + "</div>";
  }

  function serviceView(id) {
    var s = byId[id];
    if (!s) return notFound("यह कागज़ नहीं मिला।");
    var c = catById[s.cat];
    var saved = store.get("docs", id);
    var savedSteps = store.get("steps", id);
    var doneDocs = 0;

    var docsHtml = s.docs.map(function (d, i) {
      var checked = saved.indexOf(i) !== -1;
      if (checked) doneDocs++;
      return '<li><label class="check"><input type="checkbox" data-doc="' + i + '"' + (checked ? " checked" : "") + ">" +
        "<span>" + esc(d) + "</span></label></li>";
    }).join("");

    var stepsHtml = s.steps.map(function (t, i) {
      var checked = savedSteps.indexOf(i) !== -1;
      return '<li class="' + (checked ? "done" : "") + '">' +
        '<label class="check step"><input type="checkbox" data-step="' + i + '"' + (checked ? " checked" : "") + ">" +
        '<span class="num">' + (i + 1) + "</span>" +
        "<span class=\"step-text\">" + esc(t) + "</span></label></li>";
    }).join("");

    var whereHtml = s.where.map(function (w) { return "<li>" + esc(w) + "</li>"; }).join("");
    var mistakesHtml = (s.mistakes || []).map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("");
    var linksHtml = (s.links || []).map(function (l) {
      return '<a class="linkbtn" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + "<span aria-hidden=\"true\"> ↗</span></a>";
    }).join("");

    var rel = (s.rel || []).map(function (rid) { return byId[rid]; }).filter(Boolean).slice(0, 4);
    if (!rel.length) {
      rel = SERVICES.filter(function (x) { return x.cat === s.cat && x.id !== s.id; }).slice(0, 3);
    }

    var pct = s.docs.length ? Math.round((doneDocs / s.docs.length) * 100) : 0;

    return '<a class="back" href="#/c/' + esc(s.cat) + '">← ' + esc(c ? c.name : "सभी कागज़") + "</a>" +
      '<section class="page-head">' +
      '<span class="tag" style="--c:' + catColor(s.cat) + '">' + esc(c ? c.name : "कागज़") + "</span>" +
      "<h1>" + esc(s.title) + "</h1>" +
      '<p class="lead">' + esc(s.sub) + "</p>" +
      "<p class=\"need\">" + esc(s.need) + "</p>" +
      "</section>" +

      '<div class="tiles">' +
      '<div class="tile wide"><span class="tile-k">कहाँ जाना है</span><ul class="where">' + whereHtml + "</ul></div>" +
      '<div class="tile"><span class="tile-k">फीस</span><p>' + esc(s.fee) + "</p></div>" +
      '<div class="tile"><span class="tile-k">कितना समय</span><p>' + esc(s.time) + "</p></div>" +
      "</div>" +

      '<section class="block card">' +
      '<div class="block-head"><h2 class="block-title">कौन से कागज़ ले जाने हैं</h2>' +
      '<span class="prog-text" id="docProg">' + doneDocs + " / " + s.docs.length + " तैयार</span></div>" +
      '<div class="bar"><span id="docBar" style="width:' + pct + '%"></span></div>' +
      '<ul class="checks" id="docList">' + docsHtml + "</ul>" +
      '<p class="small muted">जो कागज़ तैयार हैं उन पर टिक करें — इस फोन में याद रहेगा।</p>' +
      "</section>" +

      '<section class="block card">' +
      '<h2 class="block-title">स्टेप बाय स्टेप</h2>' +
      '<ol class="steps">' + stepsHtml + "</ol>" +
      "</section>" +

      (mistakesHtml ?
        '<section class="block warn">' +
        '<h2 class="block-title">ये ग़लतियाँ न करें</h2>' +
        '<ul class="bullets">' + mistakesHtml + "</ul>" +
        "</section>" : "") +

      (s.tip ? '<p class="tip"><strong>काम की बात:</strong> ' + esc(s.tip) + "</p>" : "") +

      (linksHtml ? '<section class="block"><h2 class="block-title">आधिकारिक लिंक</h2><div class="links">' + linksHtml + "</div></section>" : "") +

      '<div class="actions no-print">' +
      '<button class="btn" type="button" data-print="1">इस पेज को प्रिंट या PDF करें</button>' +
      "</div>" +

      (rel.length ? '<section class="block"><h2 class="block-title">यह भी देखें</h2><div class="list">' + rel.map(serviceCard).join("") + "</div></section>" : "");
  }

  function situationsView() {
    return '<a class="back" href="#/">← होम</a>' +
      '<section class="page-head">' +
      "<h1>यह हुआ तो क्या करें</h1>" +
      '<p class="lead">ज़िंदगी के आम मौकों पर कागज़ों का सही क्रम — ताकि कोई काम बार-बार न करना पड़े।</p>' +
      "</section>" +
      '<div class="sit-list">' + SITS.map(sitCard).join("") + "</div>";
  }

  function situationView(id) {
    var s = sitById[id];
    if (!s) return notFound("यह स्थिति नहीं मिली।");

    var steps = s.steps.map(function (st, i) {
      var link = st.svc && byId[st.svc]
        ? '<a class="step-link" href="#/s/' + esc(st.svc) + '">' + esc(byId[st.svc].title) + " →</a>"
        : "";
      return '<li><span class="num">' + (i + 1) + "</span><div><p>" + esc(st.t) + "</p>" + link + "</div></li>";
    }).join("");

    var seen = {};
    var related = s.steps.map(function (st) { return st.svc; }).filter(function (sid) {
      if (!sid || !byId[sid] || seen[sid]) return false;
      seen[sid] = true;
      return true;
    }).map(function (sid) { return byId[sid]; });

    return '<a class="back" href="#/halat">← सभी स्थितियाँ</a>' +
      '<section class="page-head">' +
      "<h1>" + esc(s.title) + "</h1>" +
      '<p class="lead">' + esc(s.sub) + "</p>" +
      '<p class="need">' + esc(s.intro) + "</p>" +
      "</section>" +
      '<section class="block card">' +
      '<h2 class="block-title">इस क्रम में करें</h2>' +
      '<ol class="timeline">' + steps + "</ol>" +
      "</section>" +
      (related.length ?
        '<section class="block"><h2 class="block-title">जुड़े कागज़</h2><div class="list">' + related.map(serviceCard).join("") + "</div></section>" : "");
  }

  function allView() {
    var html = '<a class="back" href="#/">← होम</a>' +
      '<section class="page-head"><h1>सभी कागज़</h1>' +
      '<p class="lead">' + SERVICES.length + " सेवाएँ — हर एक में फीस, कागज़ों की सूची और स्टेप बाय स्टेप तरीका।</p></section>";

    CATS.forEach(function (c) {
      var list = SERVICES.filter(function (s) { return s.cat === c.id; });
      if (!list.length) return;
      html += '<section class="block"><h2 class="block-title" style="--c:' + esc(c.color) + '">' + esc(c.name) + "</h2>" +
        '<div class="list">' + list.map(serviceCard).join("") + "</div></section>";
    });
    return html;
  }

  function notFound(msg) {
    return '<section class="page-head"><h1>नहीं मिला</h1>' +
      "<p class=\"lead\">" + esc(msg || "यह पेज मौजूद नहीं है।") + "</p>" +
      '<p><a class="chip" href="#/">होम पर जाएँ</a> <a class="chip" href="#/kagaz">सभी कागज़</a></p></section>';
  }

  /* ---------- खोज ---------- */

  function searchResults(query) {
    var words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!words.length) return "";

    var hits = SERVICES.filter(function (s) {
      var hay = [s.title, s.sub, s.kw, (catById[s.cat] || {}).name, s.need,
        s.docs.join(" "), s.steps.join(" ")].join(" ").toLowerCase();
      return words.every(function (w) { return hay.indexOf(w) !== -1; });
    });

    var sitHits = SITS.filter(function (s) {
      var hay = [s.title, s.sub, s.intro, s.steps.map(function (x) { return x.t; }).join(" ")].join(" ").toLowerCase();
      return words.every(function (w) { return hay.indexOf(w) !== -1; });
    });

    var html = '<p class="result-count">“' + esc(query) + "” के लिए " + (hits.length + sitHits.length) + " नतीजे</p>";

    if (!hits.length && !sitHits.length) {
      return html + '<div class="empty"><p>कुछ नहीं मिला। दूसरा शब्द आज़माएँ — जैसे “आधार”, “पासपोर्ट”, “जाति”, “राशन”।</p>' +
        '<p><a class="chip" href="#/kagaz">सभी कागज़ देखें</a></p></div>';
    }

    if (hits.length) {
      html += '<div class="list">' + hits.map(serviceCard).join("") + "</div>";
    }
    if (sitHits.length) {
      html += '<h2 class="block-title spaced">स्थितियाँ</h2><div class="sit-list">' + sitHits.map(sitCard).join("") + "</div>";
    }
    return html;
  }

  function bindSearch() {
    var input = document.getElementById("q");
    var results = document.getElementById("results");
    var main = document.getElementById("homeMain");
    if (!input || !results || !main) return;

    input.addEventListener("input", function () {
      var v = input.value;
      if (!v.trim()) {
        results.hidden = true;
        results.innerHTML = "";
        main.hidden = false;
        return;
      }
      results.innerHTML = searchResults(v);
      results.hidden = false;
      main.hidden = true;
    });
  }

  /* ---------- टिक और प्रिंट ---------- */

  function bindService(id) {
    var s = byId[id];
    if (!s) return;

    var docBoxes = app.querySelectorAll("[data-doc]");
    var stepBoxes = app.querySelectorAll("[data-step]");

    function refreshDocs() {
      var on = 0;
      var arr = [];
      docBoxes.forEach(function (b) {
        if (b.checked) { on++; arr.push(Number(b.getAttribute("data-doc"))); }
      });
      store.set("docs", id, arr);
      var total = docBoxes.length || 1;
      var pct = Math.round((on / total) * 100);
      var txt = document.getElementById("docProg");
      var bar = document.getElementById("docBar");
      if (txt) txt.textContent = on + " / " + docBoxes.length + (on === docBoxes.length ? " — सब तैयार" : " तैयार");
      if (bar) bar.style.width = pct + "%";
    }

    docBoxes.forEach(function (b) { b.addEventListener("change", refreshDocs); });

    stepBoxes.forEach(function (b) {
      b.addEventListener("change", function () {
        var arr = [];
        stepBoxes.forEach(function (x) {
          if (x.checked) { arr.push(Number(x.getAttribute("data-step"))); }
          var li = x.closest("li");
          if (li) li.classList.toggle("done", x.checked);
        });
        store.set("steps", id, arr);
      });
    });
  }

  function bindPrint() {
    var btn = app.querySelector("[data-print]");
    if (btn) {
      btn.addEventListener("click", function () { window.print(); });
    }
  }

  /* ---------- राउटर ---------- */

  function render() {
    var hash = (location.hash || "").replace(/^#/, "");
    var parts = hash.split("/").filter(Boolean);
    var html;

    if (!parts.length) {
      html = homeView();
    } else if (parts[0] === "c" && parts[1]) {
      html = categoryView(parts[1]);
    } else if (parts[0] === "s" && parts[1]) {
      html = serviceView(parts[1]);
    } else if (parts[0] === "h" && parts[1]) {
      html = situationView(parts[1]);
    } else if (parts[0] === "halat") {
      html = situationsView();
    } else if (parts[0] === "kagaz") {
      html = allView();
    } else {
      html = notFound();
    }

    app.innerHTML = html;

    if (!parts.length) {
      bindSearch();
    }
    if (parts[0] === "s" && parts[1]) {
      bindService(parts[1]);
    }
    bindPrint();
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", render);

  if (!SERVICES.length) {
    app.innerHTML = '<section class="page-head"><h1>डेटा लोड नहीं हुआ</h1><p class="lead">data-services.js फ़ाइल नहीं मिली।</p></section>';
    return;
  }

  render();
})();
