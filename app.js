/* सरकारी कागज़ गाइड — ऐप का लॉजिक
   तीन भाषाएँ: हिंदी (hi), Roman Hinglish (rn), العربية (ar)।

   डेटा हिंदी फ़ाइल से आता है; बाकी भाषाओं की फ़ाइलें सिर्फ़ टेक्स्ट
   बदलती हैं और id से जुड़ जाती हैं। कोई अनुवाद न मिले तो हिंदी चलेगा। */

(function () {
  "use strict";

  var UI = {
    hi: {
      pageTitle: "सरकारी कागज़ गाइड — कौन सा कागज़, कहाँ जाना है, कितनी फीस",
      brand: "सरकारी कागज़ गाइड",
      tagline: "कहाँ जाना • क्या लगेगा • कितनी फीस",
      navAll: "सभी कागज़",
      navWhat: "क्या हुआ?",
      eyebrow: "मुफ़्त • बिना लॉगिन • तीन भाषाओं में",
      h1: "कागज़ का चक्कर,<br>एक जगह खत्म",
      lead: "कौन सा कागज़ बनवाना है, कहाँ जाना है, क्या-क्या साथ ले जाना है और कितने पैसे लगेंगे — सब यहीं, आसान भाषा में।",
      search: "खोजें — आधार, पासपोर्ट, आय प्रमाण पत्र…",
      quickTitle: "सबसे ज़्यादा काम आने वाले",
      catTitle: "कागज़ का प्रकार चुनें",
      whatTitle: "यह हुआ तो क्या करें",
      whatSub: "शादी, बच्चा, शिफ्टिंग, कागज़ खो जाना — सही क्रम में क्या-क्या करना है।",
      more: "सभी देखें",
      howTitle: "यह ऐप कैसे काम करता है",
      how1t: "अपना कागज़ खोजें",
      how1d: "नाम या शब्द से — जैसे “आधार”, “जाति”, “गाड़ी”।",
      how2t: "कागज़ों की चेकलिस्ट टिक करें",
      how2d: "जो-जो तैयार है, टिक करते जाएँ। सब तैयार होने पर जाएँ।",
      how3t: "स्टेप 1-2-3 फॉलो करें",
      how3d: "कहाँ जाना है, कितनी फीस है और क्या ग़लती न करें — सब लिखा है।",
      noteTitle: "ऐजेंट को पैसा देने की ज़रूरत नहीं",
      note1: "यहाँ की जानकारी वही है जो सरकारी दफ़्तर और पोर्टल पर मुफ़्त मिलती है। फॉर्म खुद भरें, फीस सिर्फ़ सरकारी रसीद पर दें — बीच वाले को नहीं।",
      note2: "फीस और नियम बदल सकते हैं। हर पेज पर दिया आधिकारिक लिंक काम शुरू करने से पहले एक बार देख लें।",
      allTitle: "सभी कागज़",
      allLead: "{n} सेवाएँ — हर एक में फीस, कागज़ों की सूची और स्टेप बाय स्टेप तरीका।",
      whatPageLead: "ज़िंदगी के आम मौकों पर कागज़ों का सही क्रम — ताकि कोई काम बार-बार न करना पड़े।",
      backHome: "← होम",
      backAllSits: "← सभी स्थितियाँ",
      whereLabel: "कहाँ जाना है",
      feeLabel: "फीस",
      timeLabel: "कितना समय",
      docsTitle: "कौन से कागज़ ले जाने हैं",
      stepsTitle: "स्टेप बाय स्टेप",
      mistakesTitle: "ये ग़लतियाँ न करें",
      tipLabel: "काम की बात:",
      linksTitle: "आधिकारिक लिंक",
      relTitle: "यह भी देखें",
      printBtn: "इस पेज को प्रिंट या PDF करें",
      ready: "तैयार",
      allReady: "सब तैयार",
      docsHint: "जो कागज़ तैयार हैं उन पर टिक करें — इस फोन में याद रहेगा।",
      timelineTitle: "इस क्रम में करें",
      results: "“{q}” के लिए {n} नतीजे",
      noResults: "कुछ नहीं मिला। दूसरा शब्द आज़माएँ — जैसे “आधार”, “पासपोर्ट”, “जाति”, “राशन”।",
      sitTitle: "स्थितियाँ",
      notFoundTitle: "नहीं मिला",
      notFoundBody: "यह पेज मौजूद नहीं है।",
      allServices: "सभी कागज़",
      catDocs: "{n} कागज़",
      foot1: "यह ऐप निःशुल्क है और कोई लॉगिन नहीं चाहिए। फीस और नियम सरकारें बदलती रहती हैं — काम शुरू करने से पहले हर सेवा में दिए आधिकारिक लिंक से एक बार जाँच लें।",
      foot2: "कोई ऐजेंट को पैसा देने की ज़रूरत नहीं — जो जानकारी यहाँ है, वही दफ़्तर/पोर्टल पर मुफ़्त मिलती है।",
      tip: "सलाह",
      empty: "डेटा लोड नहीं हुआ।",
      status: "स्थिति"
    },
    rn: {
      pageTitle: "Sarkari Kaagaz Guide — kahan jaana, kya lagega, kitni fees",
      brand: "Sarkari Kaagaz Guide",
      tagline: "Kahan jaana • Kya lagega • Kitni fees",
      navAll: "Saare kaagaz",
      navWhat: "Kya hua?",
      eyebrow: "Muft • Bina login • Teen bhasha",
      h1: "Kaagaz ka chakkar,<br>ek jagah khatam",
      lead: "Kaun sa kaagaz banwana hai, kahan jaana hai, kya-kya saath lena hai aur kitne paise lagenge — sab yahin, aasan bhasha mein.",
      search: "Khojein — Aadhaar, passport, aay praman…",
      quickTitle: "Sabse zyada kaam aane wale",
      catTitle: "Kaagaz ka type chunein",
      whatTitle: "Yeh hua to kya karein",
      whatSub: "Shaadi, bachcha, shifting, kaagaz kho jaana — sahi kram mein kya karna hai.",
      more: "Saare dekhein",
      howTitle: "Yeh app kaise kaam karta hai",
      how1t: "Apna kaagaz khojein",
      how1d: "Naam ya shabd se — jaise “Aadhaar”, “jaati”, “gaadi”.",
      how2t: "Kaagazon ki checklist tick karein",
      how2d: "Jo-jo taiyar hai, tick karte jaayein. Sab taiyar hone par jaayein.",
      how3t: "Step 1-2-3 follow karein",
      how3d: "Kahan jaana hai, kitni fees hai aur kya galti na karein — sab likha hai.",
      noteTitle: "Agent ko paisa dene ki zaroorat nahi",
      note1: "Yahan ki jaankari wahi hai jo sarkari daftar aur portal par muft milti hai. Form khud bharein, fees sirf sarkari raseed par dein — beech wale ko nahi.",
      note2: "Fees aur niyam badal sakte hain. Har page par diya official link kaam shuru karne se pehle ek baar dekh lein.",
      allTitle: "Saare kaagaz",
      allLead: "{n} sevaayein — har ek mein fees, kaagazon ki list aur step by step tarika.",
      whatPageLead: "Zindagi ke aam maukon par kaagazon ka sahi kram — taaki koi kaam baar-baar na karna pade.",
      backHome: "← Home",
      backAllSits: "← Saari sthitiyaan",
      whereLabel: "Kahan jaana hai",
      feeLabel: "Fees",
      timeLabel: "Kitna samay",
      docsTitle: "Kaun se kaagaz le jaane hain",
      stepsTitle: "Step by step",
      mistakesTitle: "Yeh galtiyan na karein",
      tipLabel: "Kaam ki baat:",
      linksTitle: "Official links",
      relTitle: "Yeh bhi dekhein",
      printBtn: "Is page ko print ya PDF karein",
      ready: "taiyar",
      allReady: "sab taiyar",
      docsHint: "Jo kaagaz taiyar hain un par tick karein — is phone mein yaad rahega.",
      timelineTitle: "Is kram mein karein",
      results: "“{q}” ke liye {n} nateeje",
      noResults: "Kuch nahi mila. Doosra shabd aazmayein — jaise “Aadhaar”, “passport”, “jaati”, “ration”.",
      sitTitle: "Sthitiyaan",
      notFoundTitle: "Nahi mila",
      notFoundBody: "Yeh page maujood nahi hai.",
      allServices: "Saare kaagaz",
      catDocs: "{n} kaagaz",
      foot1: "Yeh app muft hai aur koi login nahi chahiye. Fees aur niyam badalte rehte hain — kaam shuru karne se pehle har seva mein diya official link ek baar check karein.",
      foot2: "Kisi agent ko paisa dene ki zaroorat nahi — jo jaankari yahan hai, wahi daftar/portal par muft milti hai.",
      tip: "Salah",
      empty: "Data load nahi hua.",
      status: "Status"
    },
    mr: {
      pageTitle: "सरकारी कागद गाइड — कोणता कागद, कुठे जायचे, किती फी",
      brand: "सरकारी कागद गाइड",
      tagline: "कुठे जायचे • काय लागेल • किती फी",
      navAll: "सगळे कागद",
      navWhat: "काय झाले?",
      eyebrow: "मोफत • लॉगिन नाही • तीन भाषांमध्ये",
      h1: "कागदांची धावपळ,<br>एका ठिकाणी संपली",
      lead: "कोणता कागद काढायचा, कुठे जायचे, काय-काय सोबत घ्यायचे आणि किती पैसे लागतील — सगळे इथे, सोप्या भाषेत.",
      search: "शोधा — आधार, पासपोर्ट, उत्पन्नाचा दाखला…",
      quickTitle: "सर्वाधिक वापरले जाणारे",
      catTitle: "कागदाचा प्रकार निवडा",
      whatTitle: "असे झाले तर काय करावे",
      whatSub: "लग्न, बाळ, स्थलांतर, कागद हरवला — योग्य क्रमाने काय करावे.",
      more: "सगळे पहा",
      howTitle: "हे अ‍ॅप कसे चालते",
      how1t: "तुमचा कागद शोधा",
      how1d: "नाव किंवा शब्दाने — जसे “आधार”, “जात”, “गाडी”.",
      how2t: "कागदांची यादी टिक करा",
      how2d: "जे तयार आहे त्यावर टिक करा. सगळे तयार झाल्यावर जा.",
      how3t: "स्टेप 1-2-3 फॉलो करा",
      how3d: "कुठे जायचे, किती फी आहे आणि कोणती चूक टाळायची — सगळे लिहिलेले आहे.",
      noteTitle: "एजंटला पैसे देण्याची गरज नाही",
      note1: "इथली माहिती तीच आहे जी सरकारी कार्यालयात आणि पोर्टलवर मोफत मिळते. फॉर्म स्वतः भरा, फी फक्त सरकारी पावतीवर द्या — मधल्या माणसाला नाही.",
      note2: "फी आणि नियम बदलू शकतात. प्रत्येक पानावर दिलेली अधिकृत लिंक काम सुरू करण्यापूर्वी एकदा पाहा.",
      allTitle: "सगळे कागद",
      allLead: "{n} सेवा — प्रत्येकात फी, कागदांची यादी आणि स्टेप बाय स्टेप पद्धत.",
      whatPageLead: "आयुष्यातील नेहमीच्या प्रसंगी कागदांचा योग्य क्रम — म्हणजे कोणतेही काम दोनदा करावे लागणार नाही.",
      backHome: "← मुख्यपृष्ठ",
      backAllSits: "← सगळ्या परिस्थिती",
      whereLabel: "कुठे जायचे",
      feeLabel: "फी",
      timeLabel: "किती वेळ",
      docsTitle: "कोणती कागदपत्रे घेऊन जायची",
      stepsTitle: "स्टेप बाय स्टेप",
      mistakesTitle: "या चुका करू नका",
      tipLabel: "उपयुक्त टीप:",
      linksTitle: "अधिकृत लिंक्स",
      relTitle: "हे पण पहा",
      printBtn: "हे पान प्रिंट करा किंवा PDF करा",
      ready: "तयार",
      allReady: "सगळे तयार",
      docsHint: "जे कागद तयार आहेत त्यावर टिक करा — या फोनमध्ये लक्षात राहील.",
      timelineTitle: "या क्रमाने करा",
      results: "“{q}” साठी {n} निकाल",
      noResults: "काही सापडले नाही. दुसरा शब्द वापरून पहा — जसे “आधार”, “पासपोर्ट”, “जात”, “शिधापत्रिका”.",
      sitTitle: "परिस्थिती",
      notFoundTitle: "सापडले नाही",
      notFoundBody: "हे पान अस्तित्वात नाही.",
      allServices: "सगळे कागद",
      catDocs: "{n} कागद",
      foot1: "हे अ‍ॅप मोफत आहे आणि लॉगिन लागत नाही. फी आणि नियम बदलत असतात — काम सुरू करण्यापूर्वी प्रत्येक सेवेतील अधिकृत लिंक एकदा तपासा.",
      foot2: "एजंटला पैसे देण्याची गरज नाही — इथली माहिती तीच आहे जी कार्यालयात/पोर्टलवर मोफत मिळते.",
      tip: "सल्ला",
      empty: "डेटा लोड झाला नाही.",
      status: "स्थिती"
    }
  };

  var LANG_META = {
    hi: { dir: "ltr", htmlLang: "hi" },
    rn: { dir: "ltr", htmlLang: "hi-Latn" },
    mr: { dir: "ltr", htmlLang: "mr" }
  };

  /* ---------- भाषा के हिसाब से डेटा जोड़ना ---------- */

  function mergeById(base, extra) {
    if (!extra || !extra.length) return base.slice();
    var map = {};
    base.forEach(function (b) { map[b.id] = b; });
    extra.forEach(function (e) {
      if (!e || !e.id) return;
      var cur = map[e.id];
      if (!cur) { map[e.id] = e; return; }
      var m = {};
      var k;
      for (k in cur) { if (Object.prototype.hasOwnProperty.call(cur, k)) m[k] = cur[k]; }
      for (k in e) { if (Object.prototype.hasOwnProperty.call(e, k)) m[k] = e[k]; }
      map[e.id] = m;
    });
    return base.map(function (b) { return map[b.id] || b; });
  }

  function mergeSituations(base, extra) {
    if (!extra || !extra.length) return base.slice();
    var map = {};
    base.forEach(function (b) { map[b.id] = b; });
    extra.forEach(function (e) {
      if (!e || !e.id) return;
      var cur = map[e.id];
      if (!cur) { map[e.id] = e; return; }
      var m = {};
      var k;
      for (k in cur) { if (Object.prototype.hasOwnProperty.call(cur, k)) m[k] = cur[k]; }
      for (k in e) { if (Object.prototype.hasOwnProperty.call(e, k)) m[k] = e[k]; }
      if (e.steps && cur.steps) {
        m.steps = e.steps.map(function (st, i) {
          var b = cur.steps[i] || {};
          if (typeof st === "string") return { t: st, svc: b.svc };
          return { t: st.t || b.t, svc: st.svc || b.svc };
        });
      }
      map[e.id] = m;
    });
    return base.map(function (b) { return map[b.id] || b; });
  }

  var BASE_SERVICES = window.SERVICES || [];
  var BASE_CATS = window.CATEGORIES || [];
  var BASE_SITS = window.SITUATIONS || [];

  var DATA = {
    hi: { services: BASE_SERVICES, cats: BASE_CATS, sits: BASE_SITS },
    rn: {
      services: mergeById(BASE_SERVICES, window.SERVICES_RN || []),
      cats: mergeById(BASE_CATS, window.CATS_RN || []),
      sits: mergeSituations(BASE_SITS, window.SITUATIONS_RN || [])
    },
    mr: {
      services: mergeById(BASE_SERVICES, window.SERVICES_MR || []),
      cats: mergeById(BASE_CATS, window.CATS_MR || []),
      sits: mergeSituations(BASE_SITS, window.SITUATIONS_MR || [])
    }
  };

  var SERVICES = [];
  var CATS = [];
  var SITS = [];
  var byId = {};
  var catById = {};
  var sitById = {};

  var app = document.getElementById("app");
  var lang = "hi";

  try {
    var savedLang = localStorage.getItem("skg.lang");
    if (savedLang && DATA[savedLang]) lang = savedLang;
  } catch (e) {}

  /* ---------- छोटे हेल्पर ---------- */

  function esc(v) {
    return String(v === null || v === undefined ? "" : v)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function t(key) {
    if (UI[lang] && UI[lang][key] !== undefined) return UI[lang][key];
    return UI.hi[key] !== undefined ? UI.hi[key] : key;
  }

  function tf(key, vars) {
    return t(key).replace(/\{(\w+)\}/g, function (m, k) {
      return vars[k] !== undefined ? vars[k] : m;
    });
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

  function backLink(text) {
    return LANG_META[lang].dir === "rtl" ? text + " →" : "← " + text;
  }

  /* ---------- कार्ड ---------- */

  function serviceCard(s) {
    var prog = docProgressOf(s);
    var badge = prog ? '<span class="mini-badge">' + prog.on + "/" + prog.total + "</span>" : "";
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
      '<span class="badge">' + esc(tf("catDocs", { n: n })) + "</span>" +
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
      '<p class="eyebrow">' + esc(t("eyebrow")) + "</p>" +
      "<h1>" + t("h1") + "</h1>" +
      '<p class="lead">' + esc(t("lead")) + "</p>" +
      '<div class="searchbox">' +
      '<svg class="search-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>' +
      '<input id="q" type="search" autocomplete="off" placeholder="' + esc(t("search")) + '" aria-label="' + esc(t("search")) + '">' +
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
      '<h2 class="block-title">' + esc(t("quickTitle")) + "</h2>" +
      '<div class="chips">' +
      quick.map(function (s) { return '<a class="chip" href="#/s/' + esc(s.id) + '">' + esc(s.title) + "</a>"; }).join("") +
      "</div></section>";

    html += '<section class="block">' +
      '<h2 class="block-title">' + esc(t("catTitle")) + "</h2>" +
      '<div class="cat-grid">' + CATS.map(catCard).join("") + "</div>" +
      "</section>";

    html += '<section class="block">' +
      '<div class="block-head"><h2 class="block-title">' + esc(t("whatTitle")) + '</h2><a class="more" href="#/halat">' + esc(t("more")) + "</a></div>" +
      '<p class="block-sub">' + esc(t("whatSub")) + "</p>" +
      '<div class="sit-list">' + SITS.slice(0, 5).map(sitCard).join("") + "</div>" +
      "</section>";

    html += '<section class="block how">' +
      '<h2 class="block-title">' + esc(t("howTitle")) + "</h2>" +
      '<ol class="how-list">' +
      '<li><span>1</span><div><strong>' + esc(t("how1t")) + "</strong><small>" + esc(t("how1d")) + "</small></div></li>" +
      '<li><span>2</span><div><strong>' + esc(t("how2t")) + "</strong><small>" + esc(t("how2d")) + "</small></div></li>" +
      '<li><span>3</span><div><strong>' + esc(t("how3t")) + "</strong><small>" + esc(t("how3d")) + "</small></div></li>" +
      "</ol></section>";

    html += '<section class="block note">' +
      '<h2 class="block-title">' + esc(t("noteTitle")) + "</h2>" +
      "<p>" + esc(t("note1")) + "</p>" +
      '<p class="small">' + esc(t("note2")) + "</p>" +
      "</section>";

    html += "</div>";
    return html;
  }

  function categoryView(id) {
    var c = catById[id];
    if (!c) return notFound(t("notFoundBody"));
    var list = SERVICES.filter(function (s) { return s.cat === id; });
    return '<a class="back" href="#/">' + esc(t("backHome")) + "</a>" +
      '<section class="page-head" style="--c:' + esc(c.color) + '">' +
      '<span class="page-ic">' + icon(c.id) + "</span>" +
      "<h1>" + esc(c.name) + "</h1>" +
      '<p class="lead">' + esc(c.sub) + " — " + list.length + "</p>" +
      "</section>" +
      '<div class="list">' + list.map(serviceCard).join("") + "</div>";
  }

  function serviceView(id) {
    var s = byId[id];
    if (!s) return notFound(t("notFoundBody"));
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

    var stepsHtml = s.steps.map(function (txt, i) {
      var checked = savedSteps.indexOf(i) !== -1;
      return '<li class="' + (checked ? "done" : "") + '">' +
        '<label class="check step"><input type="checkbox" data-step="' + i + '"' + (checked ? " checked" : "") + ">" +
        '<span class="num">' + (i + 1) + "</span>" +
        '<span class="step-text">' + esc(txt) + "</span></label></li>";
    }).join("");

    var whereHtml = s.where.map(function (w) { return "<li>" + esc(w) + "</li>"; }).join("");
    var mistakesHtml = (s.mistakes || []).map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("");
    var linksHtml = (s.links || []).map(function (l) {
      return '<a class="linkbtn" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + '<span aria-hidden="true"> ↗</span></a>';
    }).join("");

    var rel = (s.rel || []).map(function (rid) { return byId[rid]; }).filter(Boolean).slice(0, 4);
    if (!rel.length) {
      rel = SERVICES.filter(function (x) { return x.cat === s.cat && x.id !== s.id; }).slice(0, 3);
    }

    var pct = s.docs.length ? Math.round((doneDocs / s.docs.length) * 100) : 0;
    var progText = doneDocs + " / " + s.docs.length + " " + (doneDocs === s.docs.length ? t("allReady") : t("ready"));

    return '<a class="back" href="#/c/' + esc(s.cat) + '">' + esc(backLink(c ? c.name : t("allTitle"))) + "</a>" +
      '<section class="page-head">' +
      '<span class="tag" style="--c:' + catColor(s.cat) + '">' + esc(c ? c.name : "") + "</span>" +
      "<h1>" + esc(s.title) + "</h1>" +
      '<p class="lead">' + esc(s.sub) + "</p>" +
      '<p class="need">' + esc(s.need) + "</p>" +
      "</section>" +

      '<div class="tiles">' +
      '<div class="tile wide"><span class="tile-k">' + esc(t("whereLabel")) + '</span><ul class="where">' + whereHtml + "</ul></div>" +
      '<div class="tile"><span class="tile-k">' + esc(t("feeLabel")) + "</span><p>" + esc(s.fee) + "</p></div>" +
      '<div class="tile"><span class="tile-k">' + esc(t("timeLabel")) + "</span><p>" + esc(s.time) + "</p></div>" +
      "</div>" +

      '<section class="block card">' +
      '<div class="block-head"><h2 class="block-title">' + esc(t("docsTitle")) + "</h2>" +
      '<span class="prog-text" id="docProg">' + esc(progText) + "</span></div>" +
      '<div class="bar"><span id="docBar" style="width:' + pct + '%"></span></div>' +
      '<ul class="checks" id="docList">' + docsHtml + "</ul>" +
      '<p class="small muted">' + esc(t("docsHint")) + "</p>" +
      "</section>" +

      '<section class="block card">' +
      '<h2 class="block-title">' + esc(t("stepsTitle")) + "</h2>" +
      '<ol class="steps">' + stepsHtml + "</ol>" +
      "</section>" +

      (mistakesHtml ?
        '<section class="block warn">' +
        '<h2 class="block-title">' + esc(t("mistakesTitle")) + "</h2>" +
        '<ul class="bullets">' + mistakesHtml + "</ul>" +
        "</section>" : "") +

      (s.tip ? '<p class="tip"><strong>' + esc(t("tipLabel")) + "</strong> " + esc(s.tip) + "</p>" : "") +

      (linksHtml ? '<section class="block"><h2 class="block-title">' + esc(t("linksTitle")) + '</h2><div class="links">' + linksHtml + "</div></section>" : "") +

      '<div class="actions no-print">' +
      '<button class="btn" type="button" data-print="1">' + esc(t("printBtn")) + "</button>" +
      "</div>" +

      (rel.length ? '<section class="block"><h2 class="block-title">' + esc(t("relTitle")) + '</h2><div class="list">' + rel.map(serviceCard).join("") + "</div></section>" : "");
  }

  function situationsView() {
    return '<a class="back" href="#/">' + esc(t("backHome")) + "</a>" +
      '<section class="page-head">' +
      "<h1>" + esc(t("whatTitle")) + "</h1>" +
      '<p class="lead">' + esc(t("whatPageLead")) + "</p>" +
      "</section>" +
      '<div class="sit-list">' + SITS.map(sitCard).join("") + "</div>";
  }

  function situationView(id) {
    var s = sitById[id];
    if (!s) return notFound(t("notFoundBody"));

    var steps = s.steps.map(function (st, i) {
      var link = st.svc && byId[st.svc]
        ? '<a class="step-link" href="#/s/' + esc(st.svc) + '">' + esc(byId[st.svc].title) + "</a>"
        : "";
      return '<li><span class="num">' + (i + 1) + "</span><div><p>" + esc(st.t) + "</p>" + link + "</div></li>";
    }).join("");

    var seen = {};
    var related = s.steps.map(function (st) { return st.svc; }).filter(function (sid) {
      if (!sid || !byId[sid] || seen[sid]) return false;
      seen[sid] = true;
      return true;
    }).map(function (sid) { return byId[sid]; });

    return '<a class="back" href="#/halat">' + esc(t("backAllSits")) + "</a>" +
      '<section class="page-head">' +
      "<h1>" + esc(s.title) + "</h1>" +
      '<p class="lead">' + esc(s.sub) + "</p>" +
      '<p class="need">' + esc(s.intro) + "</p>" +
      "</section>" +
      '<section class="block card">' +
      '<h2 class="block-title">' + esc(t("timelineTitle")) + "</h2>" +
      '<ol class="timeline">' + steps + "</ol>" +
      "</section>" +
      (related.length ?
        '<section class="block"><h2 class="block-title">' + esc(t("relTitle")) + '</h2><div class="list">' + related.map(serviceCard).join("") + "</div></section>" : "");
  }

  function allView() {
    var html = '<a class="back" href="#/">' + esc(t("backHome")) + "</a>" +
      '<section class="page-head"><h1>' + esc(t("allTitle")) + "</h1>" +
      '<p class="lead">' + esc(tf("allLead", { n: SERVICES.length })) + "</p></section>";

    CATS.forEach(function (c) {
      var list = SERVICES.filter(function (s) { return s.cat === c.id; });
      if (!list.length) return;
      html += '<section class="block"><h2 class="block-title">' + esc(c.name) + "</h2>" +
        '<div class="list">' + list.map(serviceCard).join("") + "</div></section>";
    });
    return html;
  }

  function notFound(msg) {
    return '<section class="page-head"><h1>' + esc(t("notFoundTitle")) + "</h1>" +
      '<p class="lead">' + esc(msg || t("notFoundBody")) + "</p>" +
      '<p><a class="chip" href="#/">' + esc(t("allServices")) + '</a></p></section>';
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

    var html = '<p class="result-count">' + esc(tf("results", { q: query, n: hits.length + sitHits.length })) + "</p>";

    if (!hits.length && !sitHits.length) {
      return html + '<div class="empty"><p>' + esc(t("noResults")) + "</p>" +
        '<p><a class="chip" href="#/kagaz">' + esc(t("allTitle")) + "</a></p></div>";
    }

    if (hits.length) {
      html += '<div class="list">' + hits.map(serviceCard).join("") + "</div>";
    }
    if (sitHits.length) {
      html += '<h2 class="block-title spaced">' + esc(t("sitTitle")) + '</h2><div class="sit-list">' + sitHits.map(sitCard).join("") + "</div>";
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
      if (txt) {
        txt.textContent = on + " / " + docBoxes.length + " " +
          (on === docBoxes.length ? t("allReady") : t("ready"));
      }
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

    if (!parts.length) bindSearch();
    if (parts[0] === "s" && parts[1]) bindService(parts[1]);
    bindPrint();
    window.scrollTo(0, 0);
  }

  /* ---------- भाषा बदलना ---------- */

  function syncChrome() {
    document.title = t("pageTitle");

    document.querySelectorAll("[data-t]").forEach(function (el) {
      var key = el.getAttribute("data-t");
      if (UI[lang] && UI[lang][key] !== undefined) el.textContent = UI[lang][key];
    });

    document.querySelectorAll("[data-lang]").forEach(function (b) {
      var isOn = b.getAttribute("data-lang") === lang;
      b.classList.toggle("on", isOn);
      b.setAttribute("aria-pressed", isOn ? "true" : "false");
    });
  }

  function setLang(next, doRender) {
    lang = DATA[next] ? next : "hi";
    var d = DATA[lang];
    SERVICES = d.services;
    CATS = d.cats;
    SITS = d.sits;

    byId = {};
    catById = {};
    sitById = {};
    SERVICES.forEach(function (s) { byId[s.id] = s; });
    CATS.forEach(function (c) { catById[c.id] = c; });
    SITS.forEach(function (s) { sitById[s.id] = s; });

    document.documentElement.setAttribute("lang", LANG_META[lang].htmlLang);
    document.documentElement.setAttribute("dir", LANG_META[lang].dir);

    try { localStorage.setItem("skg.lang", lang); } catch (e) {}

    syncChrome();
    if (doRender) render();
  }

  document.addEventListener("click", function (e) {
    var el = e.target;
    while (el && el !== document.body) {
      if (el.getAttribute && el.getAttribute("data-lang")) {
        setLang(el.getAttribute("data-lang"), true);
        return;
      }
      el = el.parentNode;
    }
  });

  window.addEventListener("hashchange", render);

  setLang(lang, false);

  if (!DATA.hi.services.length) {
    app.innerHTML = '<section class="page-head"><h1>' + esc(t("empty")) + "</h1></section>";
    return;
  }

  render();
})();
