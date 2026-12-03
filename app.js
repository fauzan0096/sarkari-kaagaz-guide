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
      navCheck: "कागज़ की जाँच",
      toolsTitle: "काम के औज़ार",
      toolCheckSub: "दस्तावेज़ अभी मान्य है या नहीं",
      savedTitle: "मेरे कागज़",
      savedEmpty: "अभी कोई कागज़ नहीं जोड़ा। किसी कागज़ के पेज पर ‘मेरे कागज़ में जोड़ें’ दबाएँ।",
      saveBtn: "मेरे कागज़ में जोड़ें",
      savedBtn: "मेरे कागज़ में जुड़ा है",
      savedToast: "मेरे कागज़ में जोड़ दिया",
      removedToast: "मेरे कागज़ से हटा दिया",
      shareBtn: "शेयर करें",
      copied: "लिंक कॉपी हो गया",
      checkTitle: "कागज़ की जाँच",
      checkLead: "दस्तावेज़ और उसकी तारीख डालें — पता चलेगा कि अभी मान्य है या नया बनवाना पड़ेगा।",
      checkDoc: "कौन सा कागज़",
      checkDate: "कब बना / कब जारी हुआ",
      checkBtn: "जाँचें",
      checkValid: "अभी मान्य है",
      checkExpired: "मान्यता खत्म — नया बनवाना पड़ेगा",
      checkLeft: "{d} दिन बाद मान्यता खत्म होगी",
      checkRule: "नियम: {r}",
      checkDisclaimer: "यह सामान्य नियमों पर आधारित अंदाज़ा है। अंतिम पुष्टि संबंधित दफ़्तर या आधिकारिक पोर्टल से करें।",
      checkPick: "पहले कागज़ और तारीख चुनें।",
      installTitle: "ऐप की तरह इंस्टॉल करें",
      installBody: "होम स्क्रीन पर आइकन बन जाएगा — बिना इंटरनेट भी चलेगा।",
      installIos: "iPhone/iPad: Share (□↑) → ‘Add to Home Screen’ → Add. Android/Chrome: ⋮ मेन्यू → ‘Install app’ या ‘Add to Home screen’।",
      installBtn: "इंस्टॉल करें",
      installLater: "अभी नहीं",
      installCard: "फोन में ऐप की तरह इंस्टॉल करें",
      installCardSub: "मुफ़्त, 1 सेकंड का काम — ऑफ़लाइन भी चलेगा।",
      navHelp: "मदद",
      taiyariTitle: "मेरी तैयारी",
      taiyariSub: "जो कागज़ आपके पास हैं उन्हें चुनें",
      taiyariLead: "जो कागज़ आपके पास पहले से हैं उन पर टिक करें — ऐप बताएगा कि कौन से कागज़ आप अभी बनवा सकते हैं और किसमें कितने कागज़ तैयार हैं।",
      haveTitle: "आपके पास कौन से कागज़ हैं?",
      haveHint: "जो कागज़ घर पर हैं उन पर टिक करें — इस फोन में याद रहेगा।",
      eligibleTitle: "इनके लिए आप तैयार हैं",
      eligibleCount: "{ok} / {total} कागज़ आपके पास",
      eligibleEmpty: "कुछ कागज़ चुनें, फिर देखें कौन सा कागज़ बन सकता है।",
      eligibleNone: "इन कागज़ों से कोई सेवा नहीं मिली — और कागज़ चुनें।",
      eligibleNote: "यह सिर्फ़ अंदाज़ा है, चेकलिस्ट के आधार पर। पूरी जानकारी के लिए कागज़ का पेज खोलें।",
      clearBtn: "सब हटाएँ",
      helpTitle: "मदद और संपर्क",
      helpLead: "सरकारी हेल्पलाइन नंबर और हर राज्य के अधिकारिक पोर्टल — सीधे इन्हीं पर जाएँ, बीच वाले की जरूरत नहीं।",
      helplineTitle: "सरकारी हेल्पलाइन",
      stateTitle: "राज्यों के अधिकारिक पोर्टल",
      nationalTitle: "राष्ट्रीय पोर्टल",
      helpNote: "नंबर और लिंक सरकारी स्रोतों से हैं; कुछ बदल सकते हैं — संबंधित वेबसाइट पर एक बार देख लें।",
      callBtn: "कॉल करें",
      openBtn: "खोलें",
      mapsBtn: "नज़दीकी दफ़्तर खोजें",
      remTitle: "रिमाइंडर",
      remEmpty: "अभी कोई रिमाइंडर नहीं।",
      remAdd: "रिमाइंडर में जोड़ें",
      remAdded: "रिमाइंडर जोड़ दिया",
      remRemoved: "रिमाइंडर हटा दिया",
      remLeft: "{d} दिन बाकी",
      remExpired: "मान्यता खत्म",
      remRemove: "हटाएँ",
      updateBtn: "नया वर्ज़न लाएँ",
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
      navCheck: "Kaagaz ki jaanch",
      toolsTitle: "Kaam ke auzar",
      toolCheckSub: "Kaagaz abhi maanya hai ya nahi",
      savedTitle: "Mere kaagaz",
      savedEmpty: "Abhi koi kaagaz nahi juda. Kisi kaagaz ke page par ‘Mere kaagaz mein jodein’ dabayein.",
      saveBtn: "Mere kaagaz mein jodein",
      savedBtn: "Mere kaagaz mein juda hai",
      savedToast: "Mere kaagaz mein jod diya",
      removedToast: "Mere kaagaz se hata diya",
      shareBtn: "Share karein",
      copied: "Link copy ho gaya",
      checkTitle: "Kaagaz ki jaanch",
      checkLead: "Kaagaz aur uski tarikh daalein — pata chalega ki abhi maanya hai ya naya banwana padega.",
      checkDoc: "Kaun sa kaagaz",
      checkDate: "Kab bana / kab jaari hua",
      checkBtn: "Jaanchein",
      checkValid: "Abhi maanya hai",
      checkExpired: "Maanyata khatam — naya banwana padega",
      checkLeft: "{d} din baad maanyata khatam hogi",
      checkRule: "Niyam: {r}",
      checkDisclaimer: "Yeh aam niyamon par aadharit andaza hai. Antim pushti daftar ya official portal se karein.",
      checkPick: "Pehle kaagaz aur tarikh chunein.",
      installTitle: "App ki tarah install karein",
      installBody: "Home screen par icon ban jayega — bina internet bhi chalega.",
      installIos: "iPhone/iPad: Share (□↑) → ‘Add to Home Screen’ → Add. Android/Chrome: ⋮ menu → ‘Install app’ ya ‘Add to Home screen’.",
      installBtn: "Install karein",
      installLater: "Abhi nahi",
      installCard: "Phone mein app ki tarah install karein",
      installCardSub: "Muft, 1 second ka kaam — offline bhi chalega.",
      navHelp: "Madad",
      taiyariTitle: "Meri taiyari",
      taiyariSub: "Jo kaagaz aapke paas hain unhe chunein",
      taiyariLead: "Jo kaagaz pehle se hain un par tick karein — app batayega ki kaun se kaagaz abhi ban sakte hain aur kisme kitne kaagaz taiyar hain.",
      haveTitle: "Aapke paas kaun se kaagaz hain?",
      haveHint: "Jo kaagaz ghar par hain un par tick karein — is phone mein yaad rahega.",
      eligibleTitle: "Inke liye aap taiyar hain",
      eligibleCount: "{ok} / {total} kaagaz aapke paas",
      eligibleEmpty: "Kuch kaagaz chunein, phir dekhein kaun sa kaagaz ban sakta hai.",
      eligibleNone: "In kaagazon se koi seva nahi mili — aur kaagaz chunein.",
      eligibleNote: "Yeh sirf andaza hai, checklist ke aadhar par. Poori jaankari ke liye kaagaz ka page kholein.",
      clearBtn: "Sab hatayein",
      helpTitle: "Madad aur sampark",
      helpLead: "Sarkari helpline number aur har rajya ke official portal — seedhe inhi par jaayein, beech wale ki zaroorat nahi.",
      helplineTitle: "Sarkari helpline",
      stateTitle: "Rajya ke official portal",
      nationalTitle: "National portal",
      helpNote: "Number aur link sarkari srot se hain; kuch badal sakte hain — website par ek baar dekh lein.",
      callBtn: "Call karein",
      openBtn: "Kholein",
      mapsBtn: "Nazdeeki daftar khojein",
      remTitle: "Reminder",
      remEmpty: "Abhi koi reminder nahi.",
      remAdd: "Reminder mein jodein",
      remAdded: "Reminder jod diya",
      remRemoved: "Reminder hata diya",
      remLeft: "{d} din baaki",
      remExpired: "Maanyata khatam",
      remRemove: "Hatayein",
      updateBtn: "Naya version laayein",
      tip: "Salah",
      empty: "Data load nahi hua.",
      status: "Status"
    },
    en: {
      pageTitle: "Sarkari Kaagaz Guide — which document, where to go, what it costs",
      brand: "Sarkari Kaagaz Guide",
      tagline: "Where to go • What to carry • What it costs",
      navAll: "All documents",
      navWhat: "What happened?",
      navCheck: "Document check",
      navHelp: "Help",
      eyebrow: "Free • No login • Four languages",
      h1: "The document runaround,<br>settled in one place",
      lead: "Which document to get made, where to go, what to carry and how much it costs — all here, in plain language.",
      search: "Search — Aadhaar, passport, income certificate…",
      quickTitle: "Most used",
      catTitle: "Choose a category",
      whatTitle: "If this happened, what to do",
      whatSub: "Marriage, a baby, shifting, a lost document — what to do, in the right order.",
      more: "See all",
      howTitle: "How this app works",
      how1t: "Find your document",
      how1d: "By name or word — like “Aadhaar”, “caste”, “vehicle”.",
      how2t: "Tick off the document checklist",
      how2d: "Tick what is already ready. When everything is ready, go.",
      how3t: "Follow steps 1-2-3",
      how3d: "Where to go, what it costs and which mistakes to avoid — all written out.",
      noteTitle: "No need to pay an agent",
      note1: "The information here is the same that government offices and portals give for free. Fill the form yourself, pay fees only against a government receipt — not to a middleman.",
      note2: "Fees and rules change. Check the official link on each page once before you start.",
      allTitle: "All documents",
      allLead: "{n} services — each with fees, a document checklist and a step-by-step method.",
      whatPageLead: "The right order of paperwork for life's common moments — so no task has to be done twice.",
      backHome: "← Home",
      backAllSits: "← All situations",
      whereLabel: "Where to go",
      feeLabel: "Fee",
      timeLabel: "How long",
      docsTitle: "Which documents to carry",
      stepsTitle: "Step by step",
      mistakesTitle: "Do not make these mistakes",
      tipLabel: "Good to know:",
      linksTitle: "Official links",
      relTitle: "See also",
      printBtn: "Print this page or save as PDF",
      ready: "ready",
      allReady: "all ready",
      docsHint: "Tick the documents you already have — it stays on this phone.",
      timelineTitle: "Do it in this order",
      results: "“{q}” — {n} results",
      noResults: "Nothing found. Try another word — like “Aadhaar”, “passport”, “caste”, “ration”.",
      sitTitle: "Situations",
      notFoundTitle: "Not found",
      notFoundBody: "This page does not exist.",
      allServices: "All documents",
      catDocs: "{n} documents",
      foot1: "This app is free and needs no login. Fees and rules change — check the official link given in each service once before you start.",
      foot2: "No need to pay any agent — the information here is the same that offices and portals give for free.",
      tip: "Tip",
      empty: "Data did not load.",
      status: "Status",
      taiyariTitle: "My readiness",
      taiyariSub: "Pick the documents you already have",
      taiyariLead: "Tick the documents you already have — the app will show which documents you can apply for now and how much of each checklist is ready.",
      haveTitle: "Which documents do you have?",
      haveHint: "Tick what is at home — it stays on this phone.",
      eligibleTitle: "You are ready for these",
      eligibleCount: "{ok} / {total} documents with you",
      eligibleEmpty: "Pick a few documents, then see which document you can apply for.",
      eligibleNone: "No service matched these documents — pick more.",
      eligibleNote: "This is only an estimate, based on the checklist. Open the document's page for full details.",
      clearBtn: "Clear all",
      savedTitle: "My documents",
      savedEmpty: "Nothing saved yet. On any document page tap ‘Save to my documents’.",
      saveBtn: "Save to my documents",
      savedBtn: "Saved to my documents",
      savedToast: "Saved to my documents",
      removedToast: "Removed from my documents",
      shareBtn: "Share",
      copied: "Link copied",
      checkTitle: "Document check",
      checkLead: "Enter the document and its date — you will see whether it is still valid or a new one is needed.",
      checkDoc: "Which document",
      checkDate: "When it was made / issued",
      checkBtn: "Check",
      checkValid: "Valid right now",
      checkExpired: "Expired — a new one is needed",
      checkLeft: "Valid for {d} more days",
      checkRule: "Rule: {r}",
      checkDisclaimer: "This is an estimate based on general rules. Confirm with the concerned office or the official portal.",
      checkPick: "Choose a document and a date first.",
      installTitle: "Install like an app",
      installBody: "An icon appears on your home screen — it works without internet too.",
      installIos: "iPhone/iPad: Share (□↑) → ‘Add to Home Screen’ → Add. Android/Chrome: ⋮ menu → ‘Install app’ or ‘Add to Home screen’.",
      installBtn: "Install",
      installLater: "Not now",
      installCard: "Install it on your phone like an app",
      installCardSub: "Free, takes a second — and works offline.",
      toolsTitle: "Tools",
      toolCheckSub: "Is the document still valid?",
      helpTitle: "Help & contacts",
      helpLead: "Official helpline numbers and every state's official portal — go straight to these, no middleman needed.",
      helplineTitle: "Government helplines",
      stateTitle: "Official state portals",
      nationalTitle: "National portals",
      helpNote: "Numbers and links are from official sources; some may change — check the website once.",
      callBtn: "Call",
      openBtn: "Open",
      mapsBtn: "Find the nearest office",
      remTitle: "Reminders",
      remEmpty: "No reminders yet.",
      remAdd: "Add a reminder",
      remAdded: "Reminder added",
      remRemoved: "Reminder removed",
      remLeft: "{d} days left",
      remExpired: "Expired",
      remRemove: "Remove",
      updateBtn: "Refresh to the latest version"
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
      navCheck: "कागदाची तपासणी",
      toolsTitle: "उपयुक्त साधने",
      toolCheckSub: "कागद अजून वैध आहे की नाही",
      savedTitle: "माझे कागद",
      savedEmpty: "अजून कोणताही कागद जोडलेला नाही. कागदाच्या पानावर ‘माझ्या कागदांत जोडा’ दाबा.",
      saveBtn: "माझ्या कागदांत जोडा",
      savedBtn: "माझ्या कागदांत जोडलेला आहे",
      savedToast: "माझ्या कागदांत जोडले",
      removedToast: "माझ्या कागदांतून काढले",
      shareBtn: "शेअर करा",
      copied: "लिंक कॉपी झाली",
      checkTitle: "कागदाची तपासणी",
      checkLead: "कागद आणि त्याची तारीख टाका — आता वैध आहे की नवीन काढावा लागेल हे कळेल.",
      checkDoc: "कोणता कागद",
      checkDate: "कधी बनला / कधी दिला",
      checkBtn: "तपासा",
      checkValid: "आता वैध आहे",
      checkExpired: "वैधता संपली — नवीन काढावा लागेल",
      checkLeft: "{d} दिवसांनी वैधता संपेल",
      checkRule: "नियम: {r}",
      checkDisclaimer: "हे सामान्य नियमांवर आधारित अंदाज आहे. अंतिम खात्री संबंधित कार्यालय किंवा अधिकृत पोर्टलवर करा.",
      checkPick: "आधी कागद आणि तारीख निवडा.",
      installTitle: "अ‍ॅपसारखे इंस्टॉल करा",
      installBody: "होम स्क्रीनवर आयकन तयार होईल — इंटरनेटशिवायही चालेल.",
      installIos: "iPhone/iPad: Share (□↑) → ‘Add to Home Screen’ → Add. Android/Chrome: ⋮ मेनू → ‘Install app’ किंवा ‘Add to Home screen’.",
      installBtn: "इंस्टॉल करा",
      installLater: "आता नको",
      installCard: "फोनमध्ये अ‍ॅपसारखे इंस्टॉल करा",
      installCardSub: "मोफत, 1 सेकंदाचे काम — ऑफलाइनही चालेल.",
      navHelp: "मदत",
      taiyariTitle: "माझी तयारी",
      taiyariSub: "जे कागद तुमच्याकडे आहेत ते निवडा",
      taiyariLead: "जे कागद आधीच आहेत त्यावर टिक करा — अ‍ॅप सांगेल कोणते कागद आता काढता येतील आणि त्यात किती कागद तयार आहेत.",
      haveTitle: "तुमच्याकडे कोणते कागद आहेत?",
      haveHint: "जे कागद घरी आहेत त्यावर टिक करा — या फोनमध्ये लक्षात राहील.",
      eligibleTitle: "यांच्यासाठी तुम्ही तयार आहात",
      eligibleCount: "{ok} / {total} कागद तुमच्याकडे",
      eligibleEmpty: "काही कागद निवडा, मग कोणता कागद काढता येईल ते पहा.",
      eligibleNone: "या कागदांशी कोणतीही सेवा जुळली नाही — अजून कागद निवडा.",
      eligibleNote: "हे फक्त अंदाज आहे, यादीवर आधारित. पूर्ण माहितीसाठी कागदाचे पान उघडा.",
      clearBtn: "सर्व काढा",
      helpTitle: "मदत आणि संपर्क",
      helpLead: "सरकारी हेल्पलाइन क्रमांक आणि प्रत्येक राज्याचे अधिकृत पोर्टल — थेट यांच्याकडेच जा, मधल्या माणसाची गरज नाही.",
      helplineTitle: "सरकारी हेल्पलाइन",
      stateTitle: "राज्यांची अधिकृत पोर्टल",
      nationalTitle: "राष्ट्रीय पोर्टल",
      helpNote: "क्रमांक आणि लिंक सरकारी स्रोतांकडून आहेत; काही बदलू शकतात — वेबसाइटवर एकदा पाहा.",
      callBtn: "कॉल करा",
      openBtn: "उघडा",
      mapsBtn: "जवळचे कार्यालय शोधा",
      remTitle: "रिमाइंडर",
      remEmpty: "अजून कोणताही रिमाइंडर नाही.",
      remAdd: "रिमाइंडरमध्ये जोडा",
      remAdded: "रिमाइंडर जोडला",
      remRemoved: "रिमाइंडर काढला",
      remLeft: "{d} दिवस बाकी",
      remExpired: "वैधता संपली",
      remRemove: "काढा",
      updateBtn: "नवीन आवृत्ती आणा",
      tip: "सल्ला",
      empty: "डेटा लोड झाला नाही.",
      status: "स्थिती"
    }
  };

  var LANG_META = {
    hi: { dir: "ltr", htmlLang: "hi" },
    en: { dir: "ltr", htmlLang: "en" },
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
    en: {
      services: mergeById(BASE_SERVICES, window.SERVICES_EN || []),
      cats: mergeById(BASE_CATS, window.CATS_EN || []),
      sits: mergeSituations(BASE_SITS, window.SITUATIONS_EN || [])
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

  /* ---------- मेरे कागज़ (bookmarks) ---------- */

  function savedList() {
    return store.get("saved", "list").filter(function (v) { return typeof v === "string"; });
  }
  function isSaved(id) { return savedList().indexOf(id) !== -1; }
  function toggleSaved(id) {
    var list = savedList();
    var i = list.indexOf(id);
    if (i === -1) list.push(id); else list.splice(i, 1);
    store.set("saved", "list", list);
    return i === -1;
  }

  /* ---------- कागज़ की जाँच (सामान्य नियम) ---------- */

  var CHECK_RULES = [
    { id: "passport", months: 120, label: { hi: "पासपोर्ट", rn: "Passport", mr: "पासपोर्ट", en: "Passport" }, rule: { hi: "10 साल", rn: "10 saal", mr: "10 वर्षे", en: "10 years" } },
    { id: "dl", months: 120, label: { hi: "ड्राइविंग लाइसेंस (DL)", rn: "Driving licence (DL)", mr: "वाहन परवाना (DL)", en: "Driving licence (DL)" }, rule: { hi: "10 साल", rn: "10 saal", mr: "10 वर्षे", en: "10 years" } },
    { id: "ll", months: 6, label: { hi: "लर्निंग लाइसेंस (LL)", rn: "Learning licence (LL)", mr: "शिकाऊ परवाना (LL)", en: "Learner's licence (LL)" }, rule: { hi: "6 महीने", rn: "6 mahine", mr: "6 महिने", en: "6 months" } },
    { id: "puc", months: 6, label: { hi: "PUC (प्रदूषण सर्टिफिकेट)", rn: "PUC (pollution)", mr: "PUC (प्रदूषण प्रमाणपत्र)", en: "PUC (pollution)" }, rule: { hi: "6 महीने", rn: "6 mahine", mr: "6 महिने", en: "6 months" } },
    { id: "insurance", months: 12, label: { hi: "गाड़ी का बीमा", rn: "Gaadi ka bima", mr: "वाहन विमा", en: "Vehicle insurance" }, rule: { hi: "1 साल", rn: "1 saal", mr: "1 वर्ष", en: "1 year" } },
    { id: "income", months: 12, label: { hi: "आय प्रमाण पत्र", rn: "Aay praman patra", mr: "उत्पन्नाचा दाखला", en: "Income certificate" }, rule: { hi: "1 साल", rn: "1 saal", mr: "1 वर्ष", en: "1 year" } },
    { id: "obc", months: 12, label: { hi: "OBC प्रमाण पत्र", rn: "OBC certificate", mr: "OBC दाखला", en: "OBC certificate" }, rule: { hi: "1 साल", rn: "1 saal", mr: "1 वर्ष", en: "1 year" } },
    { id: "ews", months: 12, label: { hi: "EWS प्रमाण पत्र", rn: "EWS certificate", mr: "EWS दाखला", en: "EWS certificate" }, rule: { hi: "1 साल", rn: "1 saal", mr: "1 वर्ष", en: "1 year" } },
    { id: "aadhaar", months: 0, label: { hi: "आधार कार्ड", rn: "Aadhaar card", mr: "आधार कार्ड", en: "Aadhaar card" }, rule: { hi: "स्थायी (लाइफटाइम)", rn: "sthayi (lifetime)", mr: "कायम (लाइफटाइम)", en: "Permanent (lifetime)" } },
    { id: "birth", months: 0, label: { hi: "जन्म प्रमाण पत्र", rn: "Janm praman patra", mr: "जन्म दाखला", en: "Birth certificate" }, rule: { hi: "स्थायी (लाइफटाइम)", rn: "sthayi (lifetime)", mr: "कायम (लाइफटाइम)", en: "Permanent (lifetime)" } },
    { id: "caste", months: 0, label: { hi: "जाति प्रमाण पत्र (SC/ST)", rn: "Jaati praman patra (SC/ST)", mr: "जातीचा दाखला (SC/ST)", en: "Caste certificate (SC/ST)" }, rule: { hi: "स्थायी (लाइफटाइम)", rn: "sthayi (lifetime)", mr: "कायम (लाइफटाइम)", en: "Permanent (lifetime)" } }
  ];

  function ruleText(r) { return r.rule[lang] || r.rule.hi; }
  function ruleLabel(r) { return r.label[lang] || r.label.hi; }

  function ruleById(id) {
    var found = null;
    CHECK_RULES.forEach(function (r) { if (r.id === id) found = r; });
    return found;
  }

  function expiryOf(rule, dateStr) {
    if (!rule || !rule.months) return null;
    var made = new Date(dateStr + "T00:00:00");
    if (isNaN(made.getTime())) return null;
    var end = new Date(made.getTime());
    end.setMonth(end.getMonth() + rule.months);
    return end;
  }

  /* ---------- रिमाइंडर ---------- */

  function reminders() {
    return store.get("reminders", "list").filter(function (r) {
      return r && typeof r.id === "string" && typeof r.d === "string";
    });
  }

  function addReminder(id, d) {
    var list = reminders();
    var exists = list.some(function (r) { return r.id === id && r.d === d; });
    if (!exists) {
      list.push({ id: id, d: d });
      store.set("reminders", "list", list);
    }
    return !exists;
  }

  function removeReminder(index) {
    var list = reminders();
    if (index < 0 || index >= list.length) return;
    list.splice(index, 1);
    store.set("reminders", "list", list);
  }

  function reminderRows() {
    return reminders().map(function (r, i) {
      var rule = ruleById(r.id);
      if (!rule) return "";
      var end = expiryOf(rule, r.d);
      var days = end ? Math.ceil((end.getTime() - new Date().getTime()) / 86400000) : null;
      var status = days === null ? t("checkValid") : (days >= 0 ? tf("remLeft", { d: days }) : t("remExpired"));
      return '<li class="rem">' +
        '<div class="rem-body"><strong>' + esc(ruleLabel(rule)) + "</strong>" +
        "<small>" + esc(status) + "</small></div>" +
        '<button class="rem-x" type="button" data-rem-remove="' + i + '" aria-label="' + esc(t("remRemove")) + '">✕</button>' +
        "</li>";
    }).join("");
  }

  /* ---------- नज़दीकी दफ़्तर (Google Maps लिंक) ---------- */

  function mapUrl(id) {
    var q = (window.MAP_QUERIES || {})[id];
    if (!q) return "";
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q + " near me");
  }

  /**
   * "मेरी तैयारी" — आम लोगों के पास जो कागज़ रहते हैं (सामान्य नाम) और
   * हिंदी डेटा के checklist में उन्हें पहचानने वाले शब्द।
   */
  var HAVE_DOCS = [
    { id: "aadhaar", label: { hi: "आधार कार्ड", rn: "Aadhaar card", mr: "आधार कार्ड", en: "Aadhaar card" }, tests: ["आधार"] },
    { id: "pan", label: { hi: "पैन कार्ड", rn: "PAN card", mr: "पॅन कार्ड", en: "PAN card" }, tests: ["पैन"] },
    { id: "voter", label: { hi: "वोटर आईडी", rn: "Voter ID", mr: "मतदार ओळखपत्र", en: "Voter ID" }, tests: ["वोटर"] },
    { id: "passport", label: { hi: "पासपोर्ट", rn: "Passport", mr: "पासपोर्ट", en: "Passport" }, tests: ["पासपोर्ट"] },
    { id: "dl", label: { hi: "ड्राइविंग लाइसेंस", rn: "Driving licence", mr: "वाहन परवाना", en: "Driving licence" }, tests: ["ड्राइविंग लाइसेंस"] },
    { id: "photo", label: { hi: "पासपोर्ट साइज़ फोटो", rn: "Passport photo", mr: "पासपोर्ट फोटो", en: "Passport-size photo" }, tests: ["फोटो"] },
    { id: "address", label: { hi: "पते का सबूत (बिल/किराएनामा)", rn: "Address proof (bill/rent)", mr: "पत्त्याचा पुरावा (बिल/भाडेकरार)", en: "Address proof (bill/rent)" }, tests: ["पते का सबूत", "बिजली बिल", "किराएनामा", "निवास प्रमाण"] },
    { id: "bank", label: { hi: "बैंक पासबुक", rn: "Bank passbook", mr: "बँक पासबुक", en: "Bank passbook" }, tests: ["पासबुक", "बैंक स्टेटमेंट", "बैंक खाता"] },
    { id: "ration", label: { hi: "राशन कार्ड", rn: "Ration card", mr: "शिधापत्रिका", en: "Ration card" }, tests: ["राशन कार्ड"] },
    { id: "income", label: { hi: "आय प्रमाण पत्र", rn: "Income certificate", mr: "उत्पन्नाचा दाखला", en: "Income certificate" }, tests: ["आय प्रमाण पत्र", "आय का सबूत"] },
    { id: "caste", label: { hi: "जाति प्रमाण पत्र", rn: "Caste certificate", mr: "जातीचा दाखला", en: "Caste certificate" }, tests: ["जाति प्रमाण पत्र", "जाति प्रमाण"] },
    { id: "domicile", label: { hi: "निवास प्रमाण पत्र", rn: "Domicile certificate", mr: "रहिवासी दाखला", en: "Domicile certificate" }, tests: ["निवास प्रमाण", "मूल निवास"] },
    { id: "birth", label: { hi: "जन्म प्रमाण पत्र", rn: "Birth certificate", mr: "जन्म दाखला", en: "Birth certificate" }, tests: ["जन्म प्रमाण पत्र"] },
    { id: "marriage", label: { hi: "विवाह प्रमाण पत्र", rn: "Marriage certificate", mr: "विवाह दाखला", en: "Marriage certificate" }, tests: ["विवाह प्रमाण पत्र", "शादी का सर्टिफिकेट"] },
    { id: "marksheet", label: { hi: "10वीं की मार्कशीट", rn: "10th marksheet", mr: "10वीची गुणपत्रिका", en: "10th marksheet" }, tests: ["मार्कशीट"] }
  ];

  var baseById = {};
  BASE_SERVICES.forEach(function (s) { baseById[s.id] = s; });

  function haveIds() {
    return store.get("have", "list").filter(function (v) { return typeof v === "string"; });
  }

  function toggleHave(id, on) {
    var list = haveIds();
    var i = list.indexOf(id);
    if (on && i === -1) list.push(id);
    if (!on && i !== -1) list.splice(i, 1);
    store.set("have", "list", list);
  }

  function coveredCount(s) {
    var have = haveIds();
    var base = baseById[s.id] || s;
    var docs = base.docs || [];
    var on = 0;
    if (have.length) {
      docs.forEach(function (d) {
        var hit = HAVE_DOCS.some(function (h) {
          return have.indexOf(h.id) !== -1 &&
            h.tests.some(function (test) { return d.indexOf(test) !== -1; });
        });
        if (hit) on++;
      });
    }
    return { on: on, total: docs.length };
  }

  function eligibleCard(s, cov) {
    return '<a class="svc" href="#/s/' + esc(s.id) + '">' +
      '<span class="svc-ic" style="--c:' + catColor(s.cat) + '">' + icon(s.cat) + "</span>" +
      '<span class="svc-body"><strong>' + esc(s.title) + "</strong><small>" + esc(s.sub) + "</small></span>" +
      '<span class="mini-badge">' + cov.on + "/" + cov.total + "</span>" +
      '<span class="chev" aria-hidden="true">›</span>' +
      "</a>";
  }

  function haveResultsHtml() {
    var have = haveIds();
    if (!have.length) {
      return '<p class="empty">' + esc(t("eligibleEmpty")) + "</p>";
    }
    var list = SERVICES.map(function (s) {
      return { s: s, cov: coveredCount(s) };
    }).filter(function (x) { return x.cov.on > 0; });

    if (!list.length) {
      return '<p class="empty">' + esc(t("eligibleNone")) + "</p>";
    }

    list.sort(function (a, b) {
      var ra = a.cov.on / (a.cov.total || 1);
      var rb = b.cov.on / (b.cov.total || 1);
      if (rb !== ra) return rb - ra;
      return b.cov.on - a.cov.on;
    });

    var shown = list.slice(0, 12);
    return '<div class="list">' + shown.map(function (x) { return eligibleCard(x.s, x.cov); }).join("") + "</div>" +
      '<p class="small muted check-note">' + esc(t("eligibleNote")) + "</p>";
  }

  function taiyariView() {
    var have = haveIds();
    var boxes = HAVE_DOCS.map(function (h) {
      var checked = have.indexOf(h.id) !== -1;
      return '<li><label class="check"><input type="checkbox" data-have="' + esc(h.id) + '"' + (checked ? " checked" : "") + ">" +
        "<span>" + esc(h.label[lang] || h.label.hi) + "</span></label></li>";
    }).join("");

    return '<a class="back" href="#/">' + esc(t("backHome")) + "</a>" +
      '<section class="page-head">' +
      '<span class="page-ic" style="--c:#7C3AED">' + icon("welfare") + "</span>" +
      "<h1>" + esc(t("taiyariTitle")) + "</h1>" +
      '<p class="lead">' + esc(t("taiyariLead")) + "</p>" +
      "</section>" +
      '<section class="block card">' +
      '<div class="block-head"><h2 class="block-title">' + esc(t("haveTitle")) + "</h2>" +
      '<button class="clear-btn" type="button" data-have-clear>' + esc(t("clearBtn")) + "</button></div>" +
      '<ul class="checks have-list">' + boxes + "</ul>" +
      '<p class="small muted">' + esc(t("haveHint")) + "</p>" +
      "</section>" +
      '<section class="block">' +
      '<h2 class="block-title">' + esc(t("eligibleTitle")) + "</h2>" +
      '<div id="haveResults">' + haveResultsHtml() + "</div>" +
      "</section>";
  }

  function bindTaiyari() {
    app.querySelectorAll("[data-have]").forEach(function (b) {
      b.addEventListener("change", function () {
        toggleHave(b.getAttribute("data-have"), b.checked);
        var out = document.getElementById("haveResults");
        if (out) out.innerHTML = haveResultsHtml();
      });
    });

    var clear = app.querySelector("[data-have-clear]");
    if (clear) {
      clear.addEventListener("click", function () {
        store.set("have", "list", []);
        app.querySelectorAll("[data-have]").forEach(function (b) { b.checked = false; });
        var out = document.getElementById("haveResults");
        if (out) out.innerHTML = haveResultsHtml();
      });
    }
  }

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
    var savedServices = savedList().map(function (id) { return byId[id]; }).filter(Boolean);

    var html = hero();
    html += '<div id="results" hidden></div>';
    html += '<div id="homeMain">';

    html += '<section class="block">' +
      '<h2 class="block-title">' + esc(t("quickTitle")) + "</h2>" +
      '<div class="chips">' +
      quick.map(function (s) { return '<a class="chip" href="#/s/' + esc(s.id) + '">' + esc(s.title) + "</a>"; }).join("") +
      "</div></section>";

    if (savedServices.length) {
      html += '<section class="block">' +
        '<div class="block-head"><h2 class="block-title">' + esc(t("savedTitle")) + "</h2>" +
        '<a class="more" href="#/kagaz">' + esc(t("allTitle")) + "</a></div>" +
        '<div class="list">' + savedServices.map(serviceCard).join("") + "</div>" +
        "</section>";
    }

    var remHtml = reminderRows();
    if (remHtml) {
      html += '<section class="block">' +
        '<h2 class="block-title">' + esc(t("remTitle")) + "</h2>" +
        '<ul class="rem-list">' + remHtml + "</ul>" +
        "</section>";
    }

    html += '<section class="block">' +
      '<h2 class="block-title">' + esc(t("catTitle")) + "</h2>" +
      '<div class="cat-grid">' + CATS.map(catCard).join("") + "</div>" +
      "</section>";

    html += '<section class="block">' +
      '<h2 class="block-title">' + esc(t("toolsTitle")) + "</h2>" +
      '<div class="tools">' +
      '<a class="tool" href="#/taiyari">' +
      '<span class="tool-ic">' + icon("welfare") + "</span>" +
      "<div><strong>" + esc(t("taiyariTitle")) + "</strong><small>" + esc(t("taiyariSub")) + "</small></div>" +
      '<span class="chev" aria-hidden="true">›</span>' +
      "</a>" +
      '<a class="tool" href="#/jaanch">' +
      '<span class="tool-ic">' + icon("certificate") + "</span>" +
      "<div><strong>" + esc(t("checkTitle")) + "</strong><small>" + esc(t("toolCheckSub")) + "</small></div>" +
      '<span class="chev" aria-hidden="true">›</span>' +
      "</a>" +
      '<button class="tool" type="button" data-install-open>' +
      '<span class="tool-ic">' + icon("identity") + "</span>" +
      "<div><strong>" + esc(t("installCard")) + "</strong><small>" + esc(t("installCardSub")) + "</small></div>" +
      '<span class="chev" aria-hidden="true">›</span>' +
      "</button>" +
      "</div></section>";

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
      '<div class="action-row">' +
      '<button class="btn ghost' + (isSaved(s.id) ? " is-saved" : "") + '" type="button" data-save="' + esc(s.id) + '">' +
      esc(isSaved(s.id) ? t("savedBtn") : t("saveBtn")) + "</button>" +
      '<button class="btn ghost" type="button" data-share="' + esc(s.id) + '">' + esc(t("shareBtn")) + "</button>" +
      "</div>" +
      (mapUrl(s.id) ? '<a class="btn ghost" href="' + esc(mapUrl(s.id)) + '" target="_blank" rel="noopener noreferrer">' + esc(t("mapsBtn")) + "</a>" : "") +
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

  function checkerView() {
    var opts = CHECK_RULES.map(function (r) {
      return '<option value="' + esc(r.id) + '">' + esc(ruleLabel(r)) + "</option>";
    }).join("");

    return '<a class="back" href="#/">' + esc(t("backHome")) + "</a>" +
      '<section class="page-head">' +
      '<span class="page-ic" style="--c:#0E7490">' + icon("certificate") + "</span>" +
      "<h1>" + esc(t("checkTitle")) + "</h1>" +
      '<p class="lead">' + esc(t("checkLead")) + "</p>" +
      "</section>" +
      '<form class="card checkform" id="chkForm">' +
      '<label class="field"><span>' + esc(t("checkDoc")) + "</span>" +
      '<select id="chkDoc" name="doc">' + opts + "</select></label>" +
      '<label class="field"><span>' + esc(t("checkDate")) + "</span>" +
      '<input id="chkDate" name="date" type="date" required></label>' +
      '<button class="btn" type="submit">' + esc(t("checkBtn")) + "</button>" +
      "</form>" +
      '<div id="chkResult"></div>' +
      '<p class="small muted check-note">' + esc(t("checkDisclaimer")) + "</p>";
  }

  function bindChecker() {
    var form = document.getElementById("chkForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var out = document.getElementById("chkResult");
      var dateEl = document.getElementById("chkDate");
      var docEl = document.getElementById("chkDoc");
      if (!out || !dateEl || !docEl) return;

      var val = dateEl.value;
      if (!val) {
        out.innerHTML = '<p class="empty">' + esc(t("checkPick")) + "</p>";
        return;
      }

      var rule = null;
      CHECK_RULES.forEach(function (r) { if (r.id === docEl.value) rule = r; });
      if (!rule) return;

      var res;
      if (!rule.months) {
        res = { ok: true, msg: t("checkValid") };
      } else {
        var made = new Date(val + "T00:00:00");
        if (isNaN(made.getTime())) {
          out.innerHTML = '<p class="empty">' + esc(t("checkPick")) + "</p>";
          return;
        }
        var end = new Date(made.getTime());
        end.setMonth(end.getMonth() + rule.months);
        var days = Math.ceil((end.getTime() - new Date().getTime()) / 86400000);
        res = days >= 0
          ? { ok: true, msg: tf("checkLeft", { d: days }) }
          : { ok: false, msg: t("checkExpired") };
      }

      out.innerHTML = '<div class="check-result ' + (res.ok ? "ok" : "bad") + '">' +
        "<strong>" + esc(res.msg) + "</strong>" +
        "<small>" + esc(tf("checkRule", { r: ruleText(rule) })) + "</small>" +
        (rule.months ? '<button class="btn ghost check-add" type="button" data-rem-add="' + esc(rule.id) + '" data-rem-date="' + esc(val) + '">' + esc(t("remAdd")) + "</button>" : "") +
        "</div>";
    });
  }

  function helpView() {
    var lines = (window.HELPLINES || []).map(function (h) {
      var num = h.num;
      return '<a class="helpline" href="tel:' + esc(num.replace(/[^0-9+]/g, "")) + '">' +
        '<span class="helpline-body"><strong>' + esc(h.name[lang] || h.name.hi) + "</strong>" +
        "<small>" + esc(num) + "</small></span>" +
        '<span class="helpline-call">' + esc(t("callBtn")) + "</span></a>";
    }).join("");

    var states = (window.STATE_PORTALS || []).map(function (s) {
      return '<a class="state" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.name) + "</a>";
    }).join("");

    var nationals = (window.NATIONAL_PORTALS || []).map(function (s) {
      return '<a class="state" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.name) + "</a>";
    }).join("");

    return '<a class="back" href="#/">' + esc(t("backHome")) + "</a>" +
      '<section class="page-head">' +
      "<h1>" + esc(t("helpTitle")) + "</h1>" +
      '<p class="lead">' + esc(t("helpLead")) + "</p>" +
      "</section>" +
      '<section class="block"><h2 class="block-title">' + esc(t("helplineTitle")) + "</h2>" +
      '<div class="helplines">' + lines + "</div></section>" +
      '<section class="block"><h2 class="block-title">' + esc(t("stateTitle")) + "</h2>" +
      '<div class="state-grid">' + states + "</div></section>" +
      '<section class="block"><h2 class="block-title">' + esc(t("nationalTitle")) + "</h2>" +
      '<div class="state-grid">' + nationals + "</div></section>" +
      '<p class="small muted check-note">' + esc(t("helpNote")) + "</p>" +
      '<div class="actions no-print"><button class="btn ghost" type="button" data-force-update>' + esc(t("updateBtn")) + "</button></div>" +
      '<p class="build-tag">Sarkari Kaagaz Guide · v9</p>';
  }

  function bindActions(s) {
    if (!s) return;

    var saveEl = app.querySelector("[data-save]");
    if (saveEl) {
      saveEl.addEventListener("click", function () {
        var added = toggleSaved(s.id);
        saveEl.textContent = added ? t("savedBtn") : t("saveBtn");
        saveEl.classList.toggle("is-saved", added);
        toast(added ? t("savedToast") : t("removedToast"));
      });
    }

    var shareEl = app.querySelector("[data-share]");
    if (shareEl) {
      shareEl.addEventListener("click", function () {
        var url = location.href.split("#")[0] + "#/s/" + s.id;
        var data = { title: s.title, text: s.sub, url: url };
        if (navigator.share) {
          navigator.share(data).catch(function () {});
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(function () {
            toast(t("copied"));
          }).catch(function () {});
        } else {
          toast(t("copied"));
        }
      });
    }
  }

  function toast(msg) {
    var el = document.getElementById("toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    if (toast.timer) clearTimeout(toast.timer);
    toast.timer = setTimeout(function () { el.classList.remove("show"); }, 2200);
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
    } else if (parts[0] === "jaanch") {
      html = checkerView();
    } else if (parts[0] === "taiyari") {
      html = taiyariView();
    } else if (parts[0] === "madad") {
      html = helpView();
    } else if (parts[0] === "kagaz") {
      html = allView();
    } else {
      html = notFound();
    }

    app.innerHTML = html;

    if (!parts.length) bindSearch();
    if (parts[0] === "s" && parts[1]) {
      bindService(parts[1]);
      bindActions(byId[parts[1]]);
    }
    if (parts[0] === "jaanch") bindChecker();
    if (parts[0] === "taiyari") bindTaiyari();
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
      if (el.hasAttribute && el.hasAttribute("data-install-open")) {
        openInstall();
        return;
      }
      if (el.hasAttribute && el.hasAttribute("data-rem-add")) {
        var rid = el.getAttribute("data-rem-add");
        var rdate = el.getAttribute("data-rem-date");
        if (rid && rdate) {
          addReminder(rid, rdate);
          toast(t("remAdded"));
        }
        return;
      }
      if (el.hasAttribute && el.hasAttribute("data-rem-remove")) {
        removeReminder(Number(el.getAttribute("data-rem-remove")));
        toast(t("remRemoved"));
        render();
        return;
      }
      if (el.hasAttribute && el.hasAttribute("data-force-update")) {
        forceUpdate();
        return;
      }
      el = el.parentNode;
    }
  });

  /* ---------- इंस्टॉल (PWA) ---------- */

  var installPrompt = null;
  var installTimer = null;

  function isStandalone() {
    return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
      window.navigator.standalone === true;
  }

  /* जब पुराना वर्ज़न अटक जाए — कैश + service worker साफ़ करके फिर खोलो */
  function forceUpdate() {
    var done = function () { window.location.reload(); };
    var jobs = [];

    if (window.caches && caches.keys) {
      jobs.push(caches.keys().then(function (keys) {
        return Promise.all(keys.map(function (k) { return caches.delete(k); }));
      }).catch(function () {}));
    }

    if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) {
      jobs.push(navigator.serviceWorker.getRegistrations().then(function (regs) {
        return Promise.all(regs.map(function (r) { return r.unregister(); }));
      }).catch(function () {}));
    }

    if (jobs.length) {
      Promise.all(jobs).then(done).catch(done);
    } else {
      done();
    }
  }

  function openInstall() {
    var sheet = document.getElementById("installSheet");
    if (!sheet || isStandalone()) return;
    var btn = document.getElementById("installBtn");
    if (btn) btn.hidden = !installPrompt;
    sheet.hidden = false;
    document.body.classList.add("sheet-open");
  }

  function closeInstall(remember) {
    var sheet = document.getElementById("installSheet");
    if (sheet) sheet.hidden = true;
    document.body.classList.remove("sheet-open");
    if (remember) {
      try { localStorage.setItem("skg.installDismissed", "1"); } catch (e) {}
    }
  }

  function isMobile() {
    return /iPhone|iPad|iPod|Android/i.test(navigator.userAgent || "");
  }

  function scheduleInstall() {
    if (isStandalone()) return;
    if (!installPrompt && !isMobile()) return;
    try {
      if (localStorage.getItem("skg.installDismissed")) return;
    } catch (e) {}
    if (installTimer) clearTimeout(installTimer);
    installTimer = setTimeout(openInstall, 3200);
  }

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    installPrompt = e;
    scheduleInstall();
  });

  window.addEventListener("appinstalled", function () {
    installPrompt = null;
    closeInstall(false);
    try { localStorage.setItem("skg.installDismissed", "1"); } catch (e) {}
  });

  (function setupInstall() {
    var sheet = document.getElementById("installSheet");
    if (!sheet) return;

    sheet.addEventListener("click", function (e) {
      if (e.target === sheet) closeInstall(false);
    });

    var later = document.getElementById("installLater");
    if (later) {
      later.addEventListener("click", function () { closeInstall(true); });
    }

    var btn = document.getElementById("installBtn");
    if (btn) {
      btn.addEventListener("click", function () {
        if (installPrompt) {
          installPrompt.prompt();
          installPrompt.userChoice.then(function () {
            installPrompt = null;
            closeInstall(false);
          });
        } else {
          closeInstall(true);
        }
      });
    }

    scheduleInstall();
  })();

  window.addEventListener("hashchange", render);

  setLang(lang, false);

  if (!DATA.hi.services.length) {
    app.innerHTML = '<section class="page-head"><h1>' + esc(t("empty")) + "</h1></section>";
    return;
  }

  render();
})();
