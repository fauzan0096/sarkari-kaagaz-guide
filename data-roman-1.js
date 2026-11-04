/* Roman Hinglish — bhaag 1: pehchaan (10) + gaadi/vahan (7)
   app.js inhe id se Hindi data ke upar rakh deta hai. */

window.CATS_RN = [
  { id: "identity", name: "Pehchaan aur yatra", sub: "Aadhaar, PAN, voter ID, passport" },
  { id: "vehicle", name: "Gaadi aur vahan", sub: "Licence, RC, NOC" },
  { id: "civil", name: "Janm, mrityu, shaadi", sub: "Certificates aur naam badlav" },
  { id: "certificate", name: "Praman patra", sub: "Nivas, aay, jaati, EWS, UDID" },
  { id: "welfare", name: "Ration aur kalyan", sub: "Ration card, Ayushman, pension" },
  { id: "land", name: "Zameen-jaaydad", sub: "Khatauni, registry, naamantaran" },
  { id: "business", name: "Dukaan aur karobar", sub: "Udyam, FSSAI, GST, gumasta" }
];

window.SERVICES_RN = (window.SERVICES_RN || []).concat([

  {
    id: "aadhaar-new",
    title: "Aadhaar card — naya",
    sub: "Pehli baar Aadhaar banwana",
    kw: "aadhaar aadhar uidai naya enrolment banwana",
    need: "Jinka abhi Aadhaar nahi bana — bade, bachche aur buzurg. Aadhaar har sarkari yojana, bank khaate, SIM aur school admission ke liye chahiye.",
    where: [
      "Nazdeeki Aadhaar enrolment kendra — bank shakha, dakghar ya UIDAI ka authorised kendra",
      "Pehle se appointment lena ho to appointments.uidai.gov.in par book karein, warna kendra par seedhe jaayein"
    ],
    fee: "Naya Aadhaar (enrolment) muft. Baad mein update: naam/pata/janm tithi ₹50 aur biometric (ungli/aankh) ₹100.",
    time: "15–30 din mein Aadhaar number. Plastic card dak se 60–90 din mein aata hai.",
    docs: [
      "Pehchan ka saboot — janm praman patra, 10vi ki marksheet, passport, PAN ya voter ID (koi ek)",
      "Pate ka saboot — bijli bill, ration card, bank passbook, kirayanama ya gas connection ki raseed",
      "Janm tithi ka saboot — janm praman patra ya school certificate",
      "Mobile number — OTP ke liye; yahi number Aadhaar se judega",
      "Bachche ke liye — maa-baap ka Aadhaar + bachche ka janm praman patra"
    ],
    steps: [
      "Kendra par jaayein ya online appointment lein aur apna number bataayein",
      "Form bharein — naam, janm tithi, pata aur mobile number. Bachche ka form maa-baap bharte hain",
      "Kendra par photo, 10 ungliyon ke nishaan aur aankhon ki scan hoti hai (muft hai)",
      "Parchi (acknowledgement slip) zaroor lein — us par 14 ank ka number hota hai, usi se status dekhte hain",
      "15 din baad myaadhaar.uidai.gov.in se e-Aadhaar PDF download karein — yeh kaagaz ke roop mein bhi maanya hai"
    ],
    mistakes: [
      "Naam ki spelling jaldbaazi mein bharna — baad mein sudhaar mein ₹50 aur 30 din lagte hain",
      "Parchi kho dena — Aadhaar number pata karne ka yahi sabse aasan zariya hai",
      "Pate mein makaan number saaf na likhna — courier wala card nahi de paata"
    ],
    tip: "Aadhaar kendra par koi bhi agent alag se paisa maange to na dein — sarkari dar upar likhi hai. Niji kendra ₹50–₹100 seva shulk le sakte hain."
  },
  {
    id: "aadhaar-update",
    title: "Aadhaar mein sudhaar",
    sub: "Naam, pata, janm tithi, mobile ya biometric badalna",
    kw: "aadhaar update correction pata badalna mobile link naam",
    need: "Jab Aadhaar mein naam ki spelling galat ho, pata badal gaya ho, janm tithi theek karni ho, mobile number jodna ho ya shaadi ke baad naam badla ho.",
    where: [
      "Pata aur mobile/email — ghar baithe myaadhaar.uidai.gov.in se (sabse aasan)",
      "Naam, janm tithi, photo, ungli ke nishaan — nazdeeki Aadhaar kendra par hi hoga"
    ],
    fee: "Pata online update ₹50. Mobile/email ₹50. Naam ya janm tithi sudhaar ₹50. Biometric update ₹100.",
    time: "Online pata update 7–15 din. Kendra se kiya sudhaar 15–30 din.",
    docs: [
      "Pehchan patra — Aadhaar, voter ID, passport ya PAN",
      "Pate ka saboot — bijli bill, kirayanama, bank passbook ya gas raseed (naam aur pata chhapa ho)",
      "Naam badalne ke liye — shaadi ka certificate ya gazette copy",
      "Janm tithi ke liye — janm praman patra ya 10vi ki marksheet",
      "Biometric ke liye — khud kendra par jaana zaroori hai"
    ],
    steps: [
      "Pata/mobile/email ke liye myaadhaar.uidai.gov.in par mobile number se login karein (OTP aayega)",
      "Update Aadhaar → Address Update chunein, naya pata bharein aur saboot ki photo upload karein",
      "₹50 online bharein — URN number milega, use sambhaal kar rakhein",
      "Naam/janm tithi/biometric ke liye kendra jaayein, sudhaar form bharein aur saboot ki copy dein",
      "7–30 din baad Check Update Status se dekhein, phir naya e-Aadhaar download karein"
    ],
    mistakes: [
      "Ek hi baar mein bahut saare sudhaar daalna — kendra par ek form mein seemit badlav hote hain",
      "Aadhaar se juda mobile band ho jaana — tab OTP nahi aata, kendra jaana padega",
      "Online update mein dhundhli photo upload karna — aavedan rad ho jaata hai"
    ],
    tip: "Aadhaar mein mobile number link hona sabse zaroori hai — tabhi online kaam, DBT aur OTP wali saari suvidhaayein chalti hain."
  },
  {
    id: "pan-new",
    title: "PAN card — naya",
    sub: "Pehli baar PAN banwana",
    kw: "pan card naya nsdl utiitsl form 49a e-pan",
    need: "Jinka PAN card nahi hai. Bank khaata, ITR, badi khareed, karobar aur ₹50,000 se zyada ke len-den mein PAN zaroori hai.",
    where: [
      "Online: NSDL (onlineservices-nsdl.com) ya UTIITSL — Aadhaar se e-KYC karne par ghar baithe",
      "Ya nazdeeki PAN seva kendra (CSC / bank / tax consultant)"
    ],
    fee: "Lagbhag ₹107 physical PAN card ke liye (Bharat ke pate par). Sirf digital e-PAN chahiye to ₹72. Aadhaar OTP se e-KYC muft.",
    time: "e-PAN 2–5 din mein email par. Physical card 10–15 din mein dak se.",
    docs: [
      "Pehchan ka saboot — Aadhaar, voter ID, passport ya driving licence",
      "Pate ka saboot — Aadhaar, bijli bill, bank statement ya ration card",
      "Janm tithi ka saboot — janm praman patra, 10vi marksheet ya Aadhaar",
      "Photo aur hastakhar (online form mein scan karke upload)",
      "Aadhaar mein mobile link ho to sirf OTP se poora kaam ho jaata hai"
    ],
    steps: [
      "onlineservices-nsdl.com kholein → Application Type mein New PAN chunein → Form 49A",
      "Aadhaar e-KYC chunein: Aadhaar number daalein, OTP se pushti karein — kaagaz upload karne ki zaroorat nahi padti",
      "Naam, janm tithi aur pata bilkul Aadhaar jaisa bharein, photo aur sign upload karein",
      "Fees online bharein aur acknowledgement number sambhaal kar rakhein",
      "e-PAN email par aa jaayega; 15 din baad status track karein aur card dak se milega"
    ],
    mistakes: [
      "Ek se zyada PAN card banwana — kanoonan galat hai aur dono rad ho sakte hain",
      "Naam ki spelling Aadhaar se alag hona — bank aur ITR mein dikkat aati hai",
      "Purana PAN hote hue phir naya aavedan karna — pehle purana number khojein"
    ],
    tip: "PAN card poore desh mein ek hi banta hai, rajya se koi lena-dena nahi. PAN number khoya ho to 'Know Your PAN' se number pata karein."
  },
  {
    id: "pan-correction",
    title: "PAN card mein sudhaar",
    sub: "Naam, janm tithi, pata ya photo badalna",
    kw: "pan correction update naam dob address badalna",
    need: "Jab PAN par naam ki spelling galat ho, shaadi ke baad naam badla ho, janm tithi galat ho ya pata badal gaya ho.",
    where: [
      "Online NSDL ya UTIITSL portal se (Aadhaar OTP wala raasta sabse aasan)",
      "Ya nazdeeki PAN seva kendra"
    ],
    fee: "Lagbhag ₹107 (physical card) ya ₹72 (sirf e-PAN). Badlav ki sankhya se fees nahi badhti.",
    time: "e-PAN 2–5 din, naya card 10–15 din.",
    docs: [
      "Maujooda PAN card ki copy",
      "Aadhaar (naam aur janm tithi ka sabse mazboot saboot)",
      "Naam badalne ke liye — shaadi ka certificate, gazette copy ya halafnama",
      "Pate ke liye — bijli bill, kirayanama ya bank statement"
    ],
    steps: [
      "NSDL portal par Application Type mein 'Changes or Correction in existing PAN' chunein",
      "Apna PAN number aur Aadhaar daalein, jo jaankari badalni hai use sahi bharein",
      "Saboot ki scan copy upload karein (naam badlav ke liye certificate zaroori)",
      "Fees bharein aur acknowledgement number rakhein",
      "10–15 din mein sudhra hua card aa jaayega — PAN number wahi rehta hai"
    ],
    mistakes: [
      "Sirf pata badalne ke liye bhi bina saboot ke aavedan karna — aavedan atak jaata hai",
      "Purane PAN ko band samajh lena — PAN number wahi rehta hai, sirf card badalta hai"
    ],
    tip: "Shaadi ke baad naam badalne ka kram yahi rakhein: pehle shaadi ka certificate, phir Aadhaar, phir PAN, phir bank. Tabhi har jagah naam ek jaisa rahega."
  },
  {
    id: "voter-new",
    title: "Voter ID — naya",
    sub: "Matdata pehchan patra banwana (Form 6)",
    kw: "voter id epic form 6 eci matdata navin",
    need: "18 saal poore ho chuke har nagrik ke liye, jiska naam voter list mein nahi hai. Voter ID pehchan patra ke roop mein bhi kaam aata hai.",
    where: [
      "Online: voters.eci.gov.in → New Registration (Form 6)",
      "Ya nazdeeki BLO (booth level officer), tehsil ya nagar nigam ke matdata sahayata kendra"
    ],
    fee: "Poori tarah nishulk. Kisi bhi agent ko paisa dene ki zaroorat nahi.",
    time: "Aamtaur par 15–30 din. Matdata soochi sudhaar ke dauraan 2–3 mahine bhi lag sakte hain.",
    docs: [
      "Ek passport size photo",
      "Umra ka saboot — janm praman patra, 10vi/12vi marksheet ya passport",
      "Pate ka saboot — Aadhaar, bijli bill, ration card ya kirayanama",
      "Aadhaar card (detail milaan ke liye, sabse suvidhajanak)"
    ],
    steps: [
      "voters.eci.gov.in par Sign Up karein (mobile number se OTP)",
      "Form 6 bharein — naam, janm tithi, pata, vidhan sabha kshetra chunein",
      "Photo aur dastavez upload karein aur form jama karein",
      "BLO aapke ghar aakar pushti karega — gairhazir na hon, ya phone par sampark rakhein",
      "Manzoori ke baad e-EPIC PDF download karein; plastic card dak se aata hai"
    ],
    mistakes: [
      "Ek hi naam ka do jagah registration — dono mein se ek rad ho jaata hai",
      "18 saal poore hone se pehle aavedan — form reject ho jaata hai",
      "Purane voter list mein naam pehle se hona — pehle khojein, phir aavedan karein"
    ],
    tip: "Voter ID aur Aadhaar ka pata ek jaisa rakhein. Agar aapne 18 saal poore kiye hain aur naam nahi hai, to isi saal aavedan karein."
  },
  {
    id: "voter-correction",
    title: "Voter ID mein sudhaar ya pata badalna",
    sub: "Form 8 — naam, pata, umra ya photo badalna",
    kw: "voter correction form 8 pata badalna shifting",
    need: "Jab voter card par naam galat ho, umra theek karni ho, photo badalni ho ya aap doosre shahar/mohalle mein shift ho gaye hon.",
    where: [
      "Online: voters.eci.gov.in → Correction of entries (Form 8)",
      "Ya BLO / tehsil ke matdata sahayata kendra par"
    ],
    fee: "Nishulk.",
    time: "15–30 din.",
    docs: [
      "Maujooda voter ID (EPIC) ki copy",
      "Sudhaar ka saboot — naam ke liye Aadhaar/passport, umra ke liye janm praman patra",
      "Pata badalne ke liye naye pate ka saboot — bijli bill, kirayanama ya ration card",
      "Nayi photo (agar photo badalni hai)"
    ],
    steps: [
      "voters.eci.gov.in par login karein → Form 8 chunein",
      "Jo badalna hai use chunein: naam, umra, photo, pata ya sab",
      "Naya pata aur saboot upload karein, form jama karein (reference number milega)",
      "BLO verification ke baad aapka EPIC update ho jaayega",
      "Naya e-EPIC download karein — purana card wapas nahi lautaana hota"
    ],
    mistakes: [
      "Pata badalte samay purane booth ka naam chhod dena — naam do jagah reh jaata hai",
      "Naya aavedan karke purana na rad karana — dono cards chalte rehte hain"
    ],
    tip: "Pata badalne par booth bhi badalta hai — list mein apna naya booth zaroor dekh lein, chunav ke din kaam aayega."
  },
  {
    id: "passport-new",
    title: "Passport — naya",
    sub: "Pehli baar passport banwana",
    kw: "passport naya fresh psk passportindia videsh",
    need: "Videsh jaane, visa, ya pehchan ke mazboot dastavez ke liye. 18 saal se upar walon ke liye 10 saal ka passport banta hai.",
    where: [
      "Online aavedan: passportindia.gov.in",
      "Phir nazdeeki passport seva kendra (PSK) ya dakghar passport seva kendra (POPSK) mein appointment par jaana hota hai"
    ],
    fee: "₹1,500 (36 page, samanya) ya ₹2,000 (60 page). Tatkal mein ₹2,000 atirikt.",
    time: "15–30 din (police verification ke baad). Tatkal mein 3–7 din.",
    docs: [
      "Aadhaar card (pehchan + pata dono)",
      "Janm tithi ka saboot — janm praman patra, 10vi marksheet ya Aadhaar",
      "Pate ka saboot — bijli bill, kirayanama, bank passbook",
      "Purana passport (agar tha) ya halafnama",
      "Shaikshanik yogyata ka dastavez — 10vi ki marksheet (ECNR ke liye)"
    ],
    steps: [
      "passportindia.gov.in par register karein aur naya aavedan (Fresh Passport) bharein",
      "Form mein naam, pata aur maa-baap ka naam theek usi tarah bharein jaise Aadhaar mein hai",
      "Fees online bharein → PSK/POPSK ka appointment lein (slots 2–3 hafte mein milte hain)",
      "Appointment ke din mool dastavez lekar jaayein — photo, ungli ke nishaan aur verification wahin hoga",
      "Police verification ke baad passport speed post se aata hai; status portal par dekhein"
    ],
    mistakes: [
      "Appointment chhod dena — 3 baar na aane par naya aavedan aur fees dobara lagti hai",
      "Aadhaar mein pata alag aur form mein alag — verification mein rukavat aati hai",
      "Naam mein Shri/Shrimati/Kumari likhwana — passport par ye title nahi aate"
    ],
    tip: "Passport ke kaagaz aur form ki ek photocopy saath le jaayein — PSK par mool dastavez wapas mil jaate hain."
  },
  {
    id: "passport-renew",
    title: "Passport — renewal ya naam/pata badlav",
    sub: "10 saal baad, page khatm hone par, ya naam-pata badalne par",
    kw: "passport renewal reissue naam badalna pata",
    need: "Passport ki avadhi khatm hone wali ho, page poore ho gaye hon, naam badla ho (shaadi), ya pata badal gaya ho.",
    where: [
      "Online passportindia.gov.in → Re-issue of Passport",
      "PSK/POPSK mein appointment par jaana hota hai (kuch maamlon mein dak se bhi)"
    ],
    fee: "₹1,500 (36 page) ya ₹2,000 (60 page) — naya passport jitni hi fees.",
    time: "15–30 din.",
    docs: [
      "Purana passport (mool)",
      "Aadhaar card (pehchan aur pata)",
      "Naam badalne ke liye — shaadi ka certificate ya gazette copy",
      "Pata badalne ka saboot — bijli bill, kirayanama ya bank statement",
      "Janm tithi ka saboot"
    ],
    steps: [
      "Portal par Re-issue Passport chunein aur kaaran bataayein (expired / pages exhausted / change in particulars)",
      "Purane passport ka number aur jaari hone ki tarikh bharein",
      "Naam badalne ke liye sambandhit certificate upload karein",
      "Fees bharein aur appointment par mool dastavez lekar jaayein",
      "Naya passport dak se — purana passport aapke paas hi rehta hai, use sambhaal kar rakhein"
    ],
    mistakes: [
      "Purana passport kho dena aur bina FIR/shapath patra ke aavedan karna",
      "Naam badlav ka saboot na dena — tab purane naam se hi passport banta hai"
    ],
    tip: "Passport kho jaane par police mein report (FIR/NC) karwaayein, tab 'lost passport' ke roop mein naya aavedan karein."
  },
  {
    id: "pcc",
    title: "Police Clearance Certificate (PCC)",
    sub: "Videsh jaane, naukri ya visa ke liye charitra satyapan",
    kw: "pcc police clearance certificate charitra videsh visa",
    need: "Videsh mein naukri/padhai/sthayi niwas ke liye, visa ya immigration ke kaagazon mein. Kuch naukriyon aur sansthanon mein bhi maanga jaata hai.",
    where: [
      "Online passportindia.gov.in → Police Clearance Certificate",
      "PSK/POPSK mein appointment par jaana hota hai, phir sthaniya police verification hota hai"
    ],
    fee: "₹500 (passport seva kendra se).",
    time: "7–21 din (police verification par nirbhar).",
    docs: [
      "Maujooda passport (mool + copy)",
      "Aadhaar card",
      "Pate ka saboot — bijli bill, kirayanama ya ration card",
      "Videsh jaane ka saboot — naukri ka offer letter, admission letter ya visa form",
      "Pichhle 1 saal mein rahe har pate ki jaankari"
    ],
    steps: [
      "Portal par PCC ke liye aavedan bharein — pichhle 12 mahinon ka poora pata itihas likhein",
      "Fees ₹500 bharein aur appointment lein",
      "PSK par mool dastavez dikhaayein aur photo-ungli ka verification karaayein",
      "Aapke thaane mein police jaanch karegi — padosiyon se poochha ja sakta hai",
      "Clearance milne par PCC dak/download se milega"
    ],
    mistakes: [
      "Purane pate chhod dena — police verification wahan bhi jaata hai aur deri hoti hai",
      "Ghar par na milna — police dobara nahi aati, aapko thaane jaana padta hai"
    ],
    tip: "PCC aksar 6 mahine tak maanya hota hai — visa ki tarikh se milaakar samay par banwaayein."
  },
  {
    id: "senior-citizen",
    title: "Varishth nagrik praman patra",
    sub: "60 saal se upar walon ke liye aayu praman",
    kw: "senior citizen certificate 60 varishth nagrik",
    need: "60 saal poore hone par — rail/bus kiraye mein chhoot, bank ki zyada byaaj dar, sarkari yojanaon aur aspatal ki suvidhaon ke liye.",
    where: [
      "Apne rajya ke e-District portal par online aavedan",
      "Ya tehsil/nagar nigam ke jan seva kendra mein"
    ],
    fee: "₹10–₹50 (rajya ke hisaab se; kai jagah nishulk).",
    time: "7–15 din.",
    docs: [
      "Aadhaar card",
      "Umra ka saboot — janm praman patra, 10vi marksheet, passport ya Aadhaar",
      "Pate ka saboot — bijli bill/ration card",
      "Passport size photo",
      "Mobile number"
    ],
    steps: [
      "Rajya ke e-District portal par jaayein aur 'Senior Citizen Certificate' chunein",
      "Form bharein, dastavez upload karein aur fees bharein",
      "Aavedan tehsil/patwari ke paas jaanch ke liye jaata hai",
      "Manzoori ke baad certificate online download karein ya daftar se lein"
    ],
    mistakes: [
      "Umra ka saboot aisa dena jisme janm tithi saaf na ho — aavedan ruk jaata hai"
    ],
    tip: "Kai rajyon mein 60 saal par bus pass aur rail kiraye mein chhoot ke liye yahi certificate maanga jaata hai — banwa kar rakhein."
  },

  {
    id: "ll",
    title: "Learning Licence (LL)",
    sub: "Gaadi seekhne ki anumati — pehla kadam",
    kw: "learning licence ll sarathi parivahan learner",
    need: "18 saal poore hone par (gearleless do-pahiya 16 saal par). Permanent driving licence se pehle learning licence zaroori hai.",
    where: [
      "Online: sarathi.parivahan.gov.in → Apply for Learner's Licence",
      "Test RTO mein ya online (kai rajyon mein ghar se) de sakte hain"
    ],
    fee: "Lagbhag ₹200 (learning licence fees + test fees).",
    time: "Aavedan se 1–7 din mein, test pass karne ke baad turant download.",
    docs: [
      "Aadhaar card",
      "Umra ka saboot — janm praman patra, 10vi marksheet ya Aadhaar",
      "Passport size photo",
      "50 saal se upar — medical form 1A (doctor se)",
      "Mobile number (OTP ke liye)"
    ],
    steps: [
      "sarathi.parivahan.gov.in par rajya chunein → Apply for Learner's Licence",
      "Form bharein, dastavez upload karein aur fees bharein",
      "Test ka din/samay chunein — 20 mein se 12 sawal sahi karne hote hain",
      "Test pass hone par LL download karein (DigiLocker mein bhi milta hai)",
      "6 mahine ke andar permanent DL ka test dena hota hai"
    ],
    mistakes: [
      "Test mein sign/traffic niyam na padhna — 8 sawal sahi nahi hue to fail",
      "Test ke din mobile/dastavez na le jaana"
    ],
    tip: "LL 6 mahine tak maanya rehta hai aur adhiktam 2 baar DL test de sakte hain — achhi tarah abhyas karein."
  },
  {
    id: "dl-new",
    title: "Permanent driving licence",
    sub: "LL ke baad DL ka test aur smart card",
    kw: "driving licence dl permanent sarathi test",
    need: "Learning licence banne ke 30 din baad (6 mahine ke andar) DL ka test dene ke liye.",
    where: [
      "Online sarathi.parivahan.gov.in → Apply for Driving Licence",
      "RTO mein gaadi ke saath test dene jaana hota hai"
    ],
    fee: "Lagbhag ₹200 + smart card fees ₹200–₹300 (rajya ke hisaab se).",
    time: "Test pass hone ke baad 7–15 din mein card.",
    docs: [
      "Learning licence (maanya ho)",
      "Aadhaar card",
      "Passport size photo",
      "Medical form 1 (50 saal se upar form 1A)",
      "Test wali gaadi ke kaagaz — RC, bima, PUC"
    ],
    steps: [
      "LL banne ke 30 din baad sarathi portal par DL ke liye appointment lein",
      "Fees bharein aur test ki tarikh chunein",
      "RTO mein apni gaadi ke saath pahunchein — inspector driving dekhega",
      "Test pass → aapka DL banne lagega",
      "15 din baad download karein (DigiLocker) ya speed post se card aayega"
    ],
    mistakes: [
      "Bina gaadi ya bina insurance/RC ke jaana — test rad ho jaata hai",
      "Test ke din 30 din se kam purana LL dikhana — nahi maana jaata"
    ],
    tip: "DL ka digital version DigiLocker mein maanya hota hai — police jaanch mein phone se dikha sakte hain."
  },
  {
    id: "dl-renew",
    title: "DL renewal ya duplicate",
    sub: "Expire hua ya khoya hua driving licence",
    kw: "dl renewal duplicate licence kho gaya",
    need: "Licence ki avadhi khatm hone par (har 10 saal), ya licence kho jaane/kharab ho jaane par. 40 saal ke baad avadhi 10 saal ya 50 ki umra tak hoti hai.",
    where: [
      "Online sarathi.parivahan.gov.in → Renewal / Duplicate DL",
      "Suvidhaanusar RTO jaana pad sakta hai (medical form ke liye)"
    ],
    fee: "Lagbhag ₹200 (renewal) + smart card fees; duplicate karib ₹200–₹300.",
    time: "7–15 din.",
    docs: [
      "Purana DL ki copy (renewal mein mool)",
      "Aadhaar card",
      "Medical form 1A (40 saal se upar)",
      "Photo",
      "Kho jaane par — police report (FIR/NC) aur halafnama"
    ],
    steps: [
      "Sarathi par login → Driving Licence → Renewal ya Duplicate chunein",
      "DL number aur janm tithi bharein, medical form upload karein",
      "Fees bharein aur appointment lein (biometric ke liye RTO jaana ho sakta hai)",
      "Card dak se aayega; beech mein download kiya DL maanya hota hai"
    ],
    mistakes: [
      "Expire hone ke 1 saal baad aavedan — phir naya DL test dena pad sakta hai",
      "Kho jaane par police report na karaana — duplicate nahi banta"
    ],
    tip: "DL expire hone se 1 mahina pehle aavedan kar dein — jurmana nahi lagega aur gaadi chalane mein rukavat nahi aayegi."
  },
  {
    id: "rc-new",
    title: "Nayi gaadi ka registration (RC)",
    sub: "Nayi gaadi khareedne par RC banwana",
    kw: "rc registration naya vehicle vahan number plate",
    need: "Nayi gaadi, bike ya scooter khareedne par. Dealer aamtaur par poora kaam kar deta hai, par aapko kaagaz aur fees pata honi chahiye.",
    where: [
      "Gaadi dealer ke zariye (sabse aasan) ya khud vahan.parivahan.gov.in / RTO mein",
      "Temporary number dealer deta hai; permanent RC RTO se aata hai"
    ],
    fee: "Road tax + registration fees — gaadi ki keemat aur rajya ke hisaab se (aamtaur par gaadi ki keemat ka 8–13%).",
    time: "15–30 din mein RC smart card dak se.",
    docs: [
      "Gaadi ka bill (invoice) aur sale certificate",
      "Insurance policy",
      "Aadhaar card / pate ka saboot",
      "Form 20 aur form 21 (dealer deta hai)",
      "PAN (₹10 lakh se mahangi gaadi par)",
      "Photo"
    ],
    steps: [
      "Gaadi khareedte samay dealer ko Aadhaar, PAN aur photo dein",
      "Dealer form 20/21, bill aur bima RTO mein jama karta hai",
      "Road tax aur registration fees bharein (raseed zaroor lein)",
      "RC smart card dak se aayega — tab tak temporary number chalega",
      "RC aane par usme naam, engine number aur pata jaanch lein"
    ],
    mistakes: [
      "Temporary number ki avadhi ke baad bhi permanent RC na aana — RTO mein shikayat karein",
      "Pata galat hona — bima aur chaalan ki soochna nahi pahunchti"
    ],
    tip: "RC mein mobile number zaroor lagwayein — chaalan, bima renewal aur PUC ki yaad sarkar message se bhejti hai."
  },
  {
    id: "rc-transfer",
    title: "RC transfer (gaadi ka malik badalna)",
    sub: "Gaadi khareedi ya bechi — naam badalwana",
    kw: "rc transfer ownership change vahan form 29 30 gaadi bechna",
    need: "Second hand gaadi khareedne ya bechne par. RC par naam na badle to chaalan aur durghatna ki zimmedari purane malik par aati hai.",
    where: [
      "Online vahan.parivahan.gov.in → Transfer of Ownership",
      "Ya sambandhit RTO mein dono pakshon ke hastakhar wale form ke saath"
    ],
    fee: "Lagbhag ₹300–₹1,000 (gaadi ke prakar aur rajya ke hisaab se) + form aur seva shulk.",
    time: "15–30 din.",
    docs: [
      "Mool RC",
      "Form 29 aur 30 (dono pakshon ke sign)",
      "Bikri patra (sale letter) do copy mein",
      "Dono pakshon ka Aadhaar aur photo",
      "Insurance, PUC aur tax raseed",
      "Gaadi ka NOC (agar doosre rajya se hai)",
      "Do gawah"
    ],
    steps: [
      "Khareedne wala aur bechne wala dono form 29/30 par sign karein",
      "Saare kaagazon ki copy + fees ke saath RTO mein aavedan dein (ya Vahan par online)",
      "Gaadi ki jaanch ho sakti hai — chassis number milaya jaata hai",
      "Approval ke baad naye malik ke naam RC aata hai",
      "Bima company ko bhi naye malik ka naam bataayein — warna claim mein dikkat hogi"
    ],
    mistakes: [
      "Sirf bikri patra likhkar RC na badalwana — gaadi kaagazon mein purane malik ki hi rehti hai",
      "Chaalan/tax bakaya chhod dena — transfer ruk jaata hai"
    ],
    tip: "Gaadi bechne se pehle apne naam ke saare chaalan bhar dein aur bikri ke baad Vahan par status dekhein."
  },
  {
    id: "rc-duplicate",
    title: "RC duplicate",
    sub: "RC kho gaya ya kharab ho gaya",
    kw: "rc duplicate kho gaya khoya card",
    need: "Gaadi ka RC card kho jaane, chori ho jaane ya kharab (phata/dhula) ho jaane par.",
    where: [
      "Online vahan.parivahan.gov.in → Duplicate RC",
      "Ya sambandhit RTO mein"
    ],
    fee: "Lagbhag ₹200–₹500 (gaadi ke prakar aur rajya ke hisaab se).",
    time: "7–15 din.",
    docs: [
      "Police report (FIR/NC) — khone par",
      "Kharab RC ki copy — tootne par",
      "Aadhaar card",
      "Insurance, PUC",
      "Photo aur hastakhar"
    ],
    steps: [
      "RC khone par nazdeeki thaane mein report/NC darj karaayein",
      "Vahan par Duplicate RC ka aavedan bharein aur kaagaz upload karein",
      "Fees bharein (online ya RTO counter par)",
      "Jaanch ke baad naya RC smart card dak se aayega"
    ],
    mistakes: [
      "Police report ke bina aavedan karna — kai rajyon mein sweekar nahi hota",
      "Gaadi par bakaya tax/chaalan chhodna — aavedan rok diya jaata hai"
    ],
    tip: "RC ki ek photo/scan copy phone mein rakhein — khone par number aur detail turant mil jaati hai."
  },
  {
    id: "noc",
    title: "NOC — gaadi doosre rajya mein le jaana",
    sub: "Gaadi ki RC doosre rajya mein transfer karne ki anumati",
    kw: "noc no objection certificate vahan doosra rajya",
    need: "Jab gaadi ko 12 mahine se zyada ke liye doosre rajya mein le ja rahe hon aur wahan RC/number badalwana ho.",
    where: [
      "Online vahan.parivahan.gov.in → NOC",
      "Ya jahan gaadi registered hai us RTO mein"
    ],
    fee: "Lagbhag ₹200–₹500 (gaadi ke prakar ke hisaab se).",
    time: "7–21 din.",
    docs: [
      "Mool RC",
      "Insurance, PUC",
      "Aadhaar card",
      "Form 28",
      "Naye rajya/pate ka saboot (naukri ka patra, kirayanama)",
      "Gaadi par loan ho to bank ka NOC"
    ],
    steps: [
      "Vahan par NOC ka aavedan bharein aur fees bharein",
      "RTO gaadi ki jaanch karega (chassis/engine number)",
      "NOC patra milega — uski validta 6 mahine hoti hai",
      "Naye rajya ke RTO mein RC transfer ke liye NOC, RC aur tax jama karein",
      "Naye rajya ka road tax bharein aur naya number/RC lein"
    ],
    mistakes: [
      "NOC ki 6 mahine ki validta beet jaana — dobara banwana padta hai",
      "Gaadi par loan hone par bank ka NOC na lena"
    ],
    tip: "Naye rajya mein jaane ke 30 din ke andar RC transfer ki prakriya shuru karein — der par jurmana lagta hai."
  }
]);
