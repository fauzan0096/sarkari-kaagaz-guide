/* Roman Hinglish — bhaag 3: ration/kalyan (8) + zameen (3) + karobar (4) */

window.SERVICES_RN = (window.SERVICES_RN || []).concat([

  {
    id: "ration-new",
    title: "Ration card — naya",
    sub: "Sasta anaj aur sarkari yojanaon ki pahunch",
    kw: "ration card naya pds bpl apl",
    need: "Jin parivar ka ration card nahi hai. Isse sasta anaj, Ayushman card, scholarship aur kai yojanaon mein patrata judti hai.",
    where: [
      "Rajya ke khadya vibhag ke portal par online aavedan (kai rajyon mein)",
      "Ya tehsil/block ke khadya suraksha karyalay/aanganwadi ya CSC kendra"
    ],
    fee: "Adhiktar rajyon mein nishulk ya ₹10–₹50.",
    time: "30–60 din (survey/jaanch ke baad).",
    docs: [
      "Parivar ke sabhi sadyon ka Aadhaar card",
      "Nivas praman patra / pate ka saboot",
      "Aay praman patra (BPL/priority ke liye)",
      "Parivar ki sanyukt photo",
      "Purana ration card (agar hai)",
      "Bank passbook",
      "Mobile number"
    ],
    steps: [
      "Rajya ke khadya vibhag portal ya tehsil mein aavedan form lein",
      "Parivar ke har sadasya ka vivaran (naam, umra, Aadhaar, aay) bharein",
      "Dastavez jama karein — aavedan number lein",
      "Khadya vibhag survey/ghar jaanch karega aur patrata tay hogi",
      "Manzoori par e-ration card download karein; plastic card dak/karyalay se"
    ],
    mistakes: [
      "Parivar ke kisi sadasya ka naam chhod dena — baad mein jodna alag aavedan hai",
      "Aadhaar aur ration card ka pata alag hona — unit/patrata gadbad jaati hai",
      "Ek se zyada ration card rakhna — dono rad ho sakte hain"
    ],
    tip: "Ration card mein juda har naam Ayushman, scholarship aur pension mein kaam aata hai — naye sadasya ka naam turant judwaayein."
  },
  {
    id: "ration-update",
    title: "Ration card mein badlav",
    sub: "Naam jodna, naam hatana, pata ya unit badalna",
    kw: "ration card update naam jodna hatana pata badlav",
    need: "Shaadi, bachche ke janm ya kisi ki mrityu ke baad, ya ghar/pata badalne par ration card update karana.",
    where: [
      "Rajya ka khadya vibhag portal ya tehsil/khadya suraksha karyalay",
      "Kai rajyon mein CSC/nazdeeki ration vikreta se bhi form milta hai"
    ],
    fee: "Adhiktar nishulk ya ₹10–₹50.",
    time: "15–45 din.",
    docs: [
      "Maujooda ration card (mool + copy)",
      "Jode jaane wale sadasya ka Aadhaar",
      "Janm praman patra (bachche ke liye)",
      "Vivah praman patra (shaadi ke baad naam jodne par)",
      "Mrityu praman patra (naam hatane ke liye)",
      "Naye pate ka saboot (pata badalne par)"
    ],
    steps: [
      "Rajya ke portal/karyalay se 'Ration Card Correction' form lein",
      "Bataayein kya badalna hai — sadasya jodna, hatana, pata ya varg",
      "Dastavez jama karein aur aavedan number lein",
      "Jaanch ke baad card update hoga — kuch rajyon mein purana card wapas liya jaata hai",
      "Naya e-card download karein aur jaanch lein ki har naam sahi hai"
    ],
    mistakes: [
      "Naam hatane ke baad bhi anaj lena — sarkari gadbad aur kaarwai",
      "Pata badalte samay mool rajya ka card na rad karana"
    ],
    tip: "Shaadi ke baad ladki ka naam sasural ke card mein jodein ya maayke se hataayein — dono jagah naam rahne se dikkat hoti hai."
  },
  {
    id: "ayushman",
    title: "Ayushman Bharat card",
    sub: "₹5 lakh tak muft ilaaj",
    kw: "ayushman bharat pmjay health card muft ilaj",
    where: [
      "Online: pmjay.gov.in ya CSC se",
      "Ya aspatal ke Ayushman counter par"
    ],
    need: "Kam aay wale parivaron ke liye — sarkari/suchibaddh niji aspatalon mein salana ₹5 lakh tak muft ilaaj. Patrata SECC/rajya ki soochi se tay hoti hai.",
    fee: "Poori tarah nishulk.",
    time: "15–30 minute mein e-KYC se card, agar naam soochi mein hai.",
    docs: [
      "Aadhaar card",
      "Ration card (patrata jaanch ke liye)",
      "Mobile number",
      "Parivar ke sadyon ki jaankari"
    ],
    steps: [
      "beneficiary.nha.gov.in par jaayein ya PM-JAY app kholein",
      "Rajya chunein aur 'Am I Eligible' mein mobile/Aadhaar se patrata jaanchein",
      "Naam soochi mein mile to e-KYC karein (OTP)",
      "Parivar ke sadyon ke card download karein",
      "Aspatal mein bharti hote samay Ayushman card aur Aadhaar dikhaayein"
    ],
    mistakes: [
      "Naam soochi mein na hone par bhi aspatal mein daawa karna — mana kar diya jaata hai",
      "Ration card aur Aadhaar mein naam alag hona — e-KYC fail ho jaata hai"
    ],
    tip: "Ayushman card sirf aspatal mein bharti (admission) par kaam aata hai — OPD aur dawaiyan iske daayre mein nahi aati."
  },
  {
    id: "pension-old",
    title: "Vridhavastha pension",
    sub: "60 saal se upar walon ke liye har mahine sahayata",
    kw: "old age pension nsap vridhavastha pension",
    need: "60 saal se upar ke kam aay wale logon ke liye. Kendra sarkar ke NSAP ke tahat pension milti hai aur rajya apne hisse se badhate hain.",
    where: [
      "Rajya ke pension portal ya e-District portal",
      "Ya tehsil/block ke samaj kalyan karyalay mein"
    ],
    fee: "Nishulk.",
    time: "30–60 din (patrata jaanch ke baad).",
    docs: [
      "Aadhaar card",
      "Umra ka saboot — janm praman patra/10vi marksheet/Aadhaar",
      "Bank khaata (Aadhaar se juda aur DBT sakriya)",
      "Aay praman patra",
      "Nivas praman patra",
      "Passport size photo",
      "Mobile number"
    ],
    steps: [
      "Rajya ke pension/e-District portal par 'Old Age Pension' form bharein",
      "Aadhaar, umra ka saboot, aay aur bank ki jaankari upload karein",
      "Aavedan tehsil/samaj kalyan vibhag jaanch ke liye jaata hai",
      "Manzoori ke baad pension seedhe bank khaate mein (DBT) aati hai",
      "Har saal jeevan praman (life certificate) dena ho sakta hai"
    ],
    mistakes: [
      "Bank khaata Aadhaar se link na hona — paisa nahi aata",
      "Patrata se zyada aay dikhna — aavedan rad ho jaata hai"
    ],
    tip: "Pension shuru hone ke baad bhi har saal 'jeevan praman patra' jama karein — na karne par pension ruk jaati hai."
  },
  {
    id: "scholarship",
    title: "Scholarship (chhatravritti)",
    sub: "Padhai ke liye sarkari aarthik sahayata",
    kw: "scholarship nsp chhatravritti padhai",
    need: "SC/ST/OBC/EWS/alpsankhyak aur kam aay wale vidyarthiyon ke liye. School, college aur takniki pathyakramon mein fees sahayata aur vazifa.",
    where: [
      "Online: scholarships.gov.in (National Scholarship Portal)",
      "Kai rajyon ka apna rajya scholarship portal bhi hai"
    ],
    fee: "Nishulk (aavedan par koi fees nahi).",
    time: "Aavedan-avadhi aamtaur par July–November; paisa 2–6 mahine mein seedhe bank khaate mein.",
    docs: [
      "Aadhaar card",
      "Bank khaata (Aadhaar se juda, DBT sakriya)",
      "Pichhli kaksha ki marksheet",
      "Jaati praman patra (agar laagu)",
      "Aay praman patra",
      "Bonafide/sansthan ka admission praman",
      "Fees raseed",
      "Photo aur mobile number"
    ],
    steps: [
      "scholarships.gov.in par register karein — mobile OTP se (OTR)",
      "Apni shreni ki scholarship chunein aur form bharein",
      "Dastavez upload karein aur sansthan ka naam sahi chunein",
      "Sansthan (school/college) verification karega — unhe yaad dilaayein",
      "Manzoori ke baad paisa seedhe bank khaate mein aayega; status portal par dekhein"
    ],
    mistakes: [
      "Bank khaata Aadhaar se link na hona — scholarship ruk jaati hai",
      "Aavedan ke baad sansthan se verification na karana — aavedan bekaar chala jaata hai",
      "Ek hi saal mein do scholarship lena — niyam ke khilaf hai"
    ],
    tip: "Aavedan ki aakhri tarikh se pehle form bharein — baad mein portal band ho jaata hai."
  },
  {
    id: "ujjwala",
    title: "Ujjwala yojana (LPG connection)",
    sub: "Gareeb parivaron ko muft gas connection",
    kw: "ujjwala lpg connection pmuy gas muft",
    need: "Ve mahilayein jinke ghar mein LPG connection nahi hai aur ration card/patrata hai. Connection muft milta hai (cylinder bharwana padta hai).",
    where: [
      "Online: pmuy.gov.in",
      "Ya nazdeeki LPG vitarak (Indane/Bharat Gas/HP Gas) ke kendra par form"
    ],
    fee: "Connection, regulator aur pehli raseed nishulk (yojana ke tahat). Gas cylinder ka paisa khud dena hota hai.",
    time: "7–21 din.",
    docs: [
      "Aadhaar card (mahila ke naam)",
      "Ration card",
      "Bank khaata (Aadhaar se juda)",
      "Pate ka saboot",
      "Mobile number",
      "Passport size photo"
    ],
    steps: [
      "pmuy.gov.in par jaayein ya nazdeeki gas vitarak se form lein",
      "Form mein Aadhaar, ration card aur bank ki jaankari bharein",
      "Vitarak e-KYC karega (Aadhaar aur OTP)",
      "Patrata jaanch ke baad connection jaari hoga",
      "Pehla cylinder bharwayein — raseed aur upbhokta number sambhaalein"
    ],
    mistakes: [
      "Pehle se connection wale ghar mein dobara aavedan — rad ho jaata hai",
      "Ration card mein mahila ka naam na hona — patrata nahi banti"
    ],
    tip: "Yojana ka laabh mahila ke naam par milta hai — connection, subsidy aur raseed sab unhi ke naam par rahenge."
  },
  {
    id: "eshram",
    title: "e-Shram card",
    sub: "Asangathit kshetra ke mazdooron ka pehchan patra",
    kw: "eshram card unorganised worker mazdoor card",
    need: "Mazdoori/dihadi karne wale, mistri, driver, gharelu kaamgar, kheti mazdoor aur chhote kaamgaron ke liye — sarkari yojanaon aur bima ki pahunch.",
    where: [
      "Online: eshram.gov.in (CSC kendra se bhi madad milti hai)"
    ],
    fee: "Nishulk.",
    time: "Turant UAN number; card download turant.",
    docs: [
      "Aadhaar card",
      "Bank khaata (Aadhaar se juda)",
      "Mobile number (Aadhaar se juda)"
    ],
    steps: [
      "eshram.gov.in par 'Register on e-Shram' chunein",
      "Aadhaar number daalein aur OTP se pushti karein",
      "Naam, pata, kaam ka prakar aur bank ki jaankari bharein",
      "Form jama karein — UAN number aur e-Shram card download karein",
      "Card mein dikhe naam/pata ki jaanch karein, galti ho to sudhaar karayein"
    ],
    mistakes: [
      "Aadhaar se juda mobile band hona — OTP nahi aayega",
      "Galat bank vivaran bharna — yojanaon ka paisa nahi pahunchega"
    ],
    tip: "Card par durghatna bima (₹2 lakh tak) juda hota hai — number hamesha saath rakhein aur parivar ko bhi bataayein."
  },
  {
    id: "bank-account",
    title: "Bank khaata kholna (Jan Dhan)",
    sub: "Sarkari paisa seedhe khaate mein paane ke liye",
    kw: "bank account jan dhan zero balance khaata",
    need: "Kisi bhi sarkari yojana, pension, scholarship, DBT aur refund ke liye bank khaata zaroori hai. Jan Dhan khaate mein zero balance par bhi khaata khulta hai.",
    where: [
      "Kisi bhi bank shakha, dakghar ya bank mitra (BC) kendra par",
      "Kuch bankon mein online/video KYC se bhi"
    ],
    fee: "Khaata kholna nishulk. Jan Dhan khaate mein zero balance ki suvidha.",
    time: "Usi din khaata khul jaata hai; kit/chequebook kuch din mein.",
    docs: [
      "Aadhaar card (sabse zaroori)",
      "Passport size photo (2)",
      "Pate ka saboot — bijli bill/ration card",
      "PAN card (agar hai — byaaj/tax ke liye)",
      "Mobile number"
    ],
    steps: [
      "Nazdeeki bank shakha/BC kendra par jaayein aur Jan Dhan khaate ke liye form maangein",
      "Aadhaar, photo aur pate ka saboot dein — biometric pushti hogi",
      "Mobile number dekar SMS suvidha chalu karayein",
      "Passbook aur khaata number lein — Aadhaar se link karane ko kahein (DBT ke liye)",
      "Pehli jama rashi ke baad khaata poori tarah sakriya ho jaata hai"
    ],
    mistakes: [
      "Aadhaar se khaata link na karana — sarkari paisa nahi aata",
      "Mobile number galat dena — OTP aur soochna nahi milti",
      "Ek se zyada khaate mein DBT chalu rakhna — paisa kahin atak jaata hai"
    ],
    tip: "Sarkari paisa (DBT) paane ke liye bank mein 'Aadhaar seeding' zaroor karayein — yeh ek form bharne ka kaam hai."
  },

  {
    id: "land-record",
    title: "Zameen ke kaagaz (khatauni/7-12 nakal)",
    sub: "Apni zameen ke record ki copy nikalna",
    kw: "land record khatauni khasra bhulekh 7/12 nakal zameen kaagaz",
    need: "Zameen ki khareed-bikri, loan, bank kaam, virasat ya vivaad mein — khasra/khata number aur malik ka naam pata karne ke liye.",
    where: [
      "Apne rajya ka bhulekh/bhunaksha portal (jaise UP ka bhulekh.up.gov.in, MP ka landrecords.mp.gov.in)",
      "Ya tehsil/lekhpal (patwari) karyalay se"
    ],
    fee: "₹10–₹50 prati nakal (rajya ke hisaab se); online download kai jagah muft.",
    time: "Online turant; daftar se 2–7 din.",
    docs: [
      "Khasra/khata number ya kisan ka naam",
      "Gaon/tehsil/zile ki jaankari",
      "Aadhaar card (daftar se nakal lene par)",
      "Aavedan patra (agar daftar ja rahe hain)",
      "Purani khatauni ki copy (agar hai)"
    ],
    steps: [
      "Rajya ka bhulekh portal kholein aur zila → tehsil → gaon chunein",
      "Apna khasra number ya naam daalkar khojein",
      "Khata/khatauni dekhein — malik ka naam, kshetrafal aur fasal ki jaankari jaanchein",
      "Download par click karein — PDF nakal save ho jaayegi",
      "Daftar se satyapit copy chahiye to tehsil mein aavedan dein aur fees bharein"
    ],
    mistakes: [
      "Purani copy ko maujooda maan lena — naamantaran ke baad record badal jaata hai",
      "Khasra number galat daalna — doosre ki zameen ka record khul jaata hai"
    ],
    tip: "Khareedne se pehle khatauni mein malik ka naam, zameen ka kshetrafal aur us par bank ka bojh (loan) zaroor jaanchein."
  },
  {
    id: "registry",
    title: "Zameen/makaan ki registry",
    sub: "Khareed-bikri ke kaagaz kanooni roop se darj karana",
    kw: "registry sale deed stamp duty sub registrar property",
    need: "Zameen, makaan ya flat khareedte/bechte samay. Registry ke baad hi kanooni malikana haq banta hai; iske bina loan aur naamantaran nahi hota.",
    where: [
      "Zile ka sub-registrar karyalay (SRO)",
      "Stamp shulk online (SHCIL/e-stamp) ya bank se; appointment kai rajyon mein online"
    ],
    fee: "Stamp duty 5–8% (rajya ke hisaab se) + registration fees lagbhag 1% + vakil/lekhak ka kharch. Mahila ke naam par kai rajyon mein chhoot.",
    time: "7–30 din (stamp shulk se lekar registry copy milne tak).",
    docs: [
      "Mool dastavez — vikray patra/uttaradhikar/gift deed",
      "Dono pakshon ka Aadhaar, PAN aur photo",
      "2 gawah — unka Aadhaar",
      "Khatauni/khasra ki taaza nakal",
      "Pichhli registry/chain deed",
      "Tax raseed aur NOC (agar laagu)",
      "Stamp shulk ki raseed",
      "Cheque/DD ki jaankari"
    ],
    steps: [
      "Vikray patra (sale deed) vakil/lekhak se taiyar karwayein — dono pakshon ke naam, zameen ka vivaran aur rakam sahi ho",
      "Stamp shulk jama karein (e-stamp/bank) aur registration fees ka chaalan banwayein",
      "SRO mein appointment lein aur dono paksh + 2 gawah upasthit rahein",
      "Biometric (photo/ungli) aur hastakhar hote hain; dastavez scan hote hain",
      "Registry number milta hai — kuch din baad copy lein",
      "Phir tehsil mein dakhil-kharij (naamantaran) ke liye aavedan dein"
    ],
    mistakes: [
      "Registry ke baad naamantaran na karana — sarkari record mein naam purane malik ka hi rehta hai",
      "Zameen par bank ka loan/NOC jaanche bina registry karna",
      "Gawah na laana ya pehchan patra na laana — registry us din nahi ho paati"
    ],
    tip: "Registry se pehle 30 saal ka title check karwayein — isse bhavishya ka vivaad bachta hai."
  },
  {
    id: "mutation",
    title: "Dakhil-kharij / naamantaran",
    sub: "Registry ke baad zameen sarkari record mein apne naam karana",
    kw: "mutation dakhil kharij naamantaran zameen",
    need: "Jab zameen khareedi, virasat mein mili ya gift mein li ho — tehsil ke record (khatauni) mein naam badalwana.",
    where: [
      "Sambandhit tehsil/naib tehsildar karyalay",
      "Kai rajyon mein bhulekh/e-District portal par online aavedan"
    ],
    fee: "₹10–₹100 (naammatra; rajya anusaar).",
    time: "30–90 din (aapatti ki avadhi aur jaanch ke kaaran).",
    docs: [
      "Registry/vikray patra ki copy",
      "Khatauni/khasra ki taaza nakal",
      "Aadhaar card",
      "Mrityu praman patra + uttaradhikari praman (virasat ke maamle mein)",
      "Halafnama (kuch rajyon mein)",
      "Pichhle malik ka NOC/sahmati (agar laagu)"
    ],
    steps: [
      "Tehsil/portal par 'Mutation/Dakhil Kharij' ka aavedan bharein",
      "Registry, khatauni aur pehchan ke kaagaz jama karein",
      "Daftar aavedan ki soochna gaon mein chaspa karega (aapatti ke liye samay milta hai)",
      "Lekhpal mauke par jaanch kar report dega",
      "Aapatti na ho to naam khatauni mein chadh jaayega — nayi khatauni ki copy lein"
    ],
    mistakes: [
      "Registry ke kai saal baad naamantaran karana — jurmana aur jaanch badh jaati hai",
      "Aapatti ka jawab na dena — aavedan khariz ho sakta hai"
    ],
    tip: "Registry ke 1–2 mahine ke andar naamantaran kara dein, aur nayi khatauni mein apna naam jaanch lein."
  },

  {
    id: "udyam",
    title: "Udyam (MSME) registration",
    sub: "Chhote karobar ka sarkari panjikaran",
    kw: "udyam msme registration small business",
    need: "Chhoti dukaan, factory, service ya online karobar ke liye — sarkari yojanaon, loan, subsidy aur tender mein iski zaroorat padti hai.",
    where: [
      "Online: udyamregistration.gov.in",
      "CSC/udyog karyalay se bhi madad milti hai"
    ],
    fee: "Poori tarah nishulk.",
    time: "10–30 minute mein certificate download.",
    docs: [
      "Aadhaar card (malik/partners ka)",
      "PAN card",
      "Bank khaata (vivaran)",
      "Dukaan/karobar ka pata aur kirayanama",
      "Karobar ka prakar, nivesh aur salana turnover ki jaankari",
      "Mobile number"
    ],
    steps: [
      "udyamregistration.gov.in kholein aur 'New Entrepreneur' chunein",
      "Aadhaar number aur OTP se pehchan jaanchein",
      "Karobar ka naam, prakar (micro/small), pata aur nivesh bharein",
      "Turnover aur karmachariyon ki sankhya daalein",
      "Jama karein — Udyam certificate turant download karein (Udyam number sambhaalein)"
    ],
    mistakes: [
      "Turnover bahut kam/galat dikhana — aage loan mein dikkat hoti hai",
      "Ek se zyada Udyam panjikaran ek hi karobar ke liye karna"
    ],
    tip: "Udyam certificate banwane ke baad use har saal update karein — bank loan aur yojanaon mein yahi number maanga jaata hai."
  },
  {
    id: "fssai-basic",
    title: "FSSAI basic registration",
    sub: "Chhota khane-peene ka kaam shuru karne ke liye",
    kw: "fssai basic registration food license khana licence",
    need: "Chhoti dukaan, tiffin service, bakery, chai-nashta, canteen ya khane ka online dhandha — jiska salana turnover ₹12 lakh se kam hai.",
    where: [
      "Online: foscos.fssai.gov.in",
      "CSC/khadya suraksha karyalay se bhi madad"
    ],
    fee: "Basic registration ₹100 prati saal. State licence ₹2,000–₹5,000, central licence ₹7,500 (20 lakh se zyada turnover par).",
    time: "7–15 din (basic registration).",
    docs: [
      "Aadhaar card (malik ka)",
      "Passport size photo",
      "Dukaan ka pata aur kirayanama/malikana",
      "Bank khaata vivaran",
      "Khane-peene ki vastuon ki soochi (product list)",
      "Mobile number aur email"
    ],
    steps: [
      "foscos.fssai.gov.in par Sign Up karein aur 'Apply for Registration' chunein",
      "Registration ka prakar (Basic/State) turnover ke hisaab se chunein",
      "Dukaan ki jaankari, product list aur kaagaz upload karein",
      "Fees ₹100 bharein",
      "Manzoori ke baad licence download karein aur dukaan mein lagaayein"
    ],
    mistakes: [
      "Turnover se galat prakar ka licence lena — jurmana lag sakta hai",
      "Dukaan ka pata aur kirayanama na milna — aavedan atak jaata hai"
    ],
    tip: "Licence mein 14 ank ka number hota hai — use dukaan ke saamne lagaayein, nirikshak usi se jaanch karte hain."
  },
  {
    id: "gst",
    title: "GST registration",
    sub: "Jis karobar ka turnover seema se upar hai",
    kw: "gst registration gstin tax jee-ess-tee",
    need: "Saaman bechne walon ke liye salana ₹40 lakh se upar aur sevaon ke liye ₹20 lakh se upar (vishesh rajyon mein kam). E-commerce se bechne wale ko shuru se zaroori ho sakta hai.",
    where: [
      "Online: gst.gov.in → Services → Registration",
      "Ya nazdeeki GST seva kendra/CA"
    ],
    fee: "Registration nishulk (sirf CA/agent ka shulk lag sakta hai).",
    time: "7–15 din (verification ke baad).",
    docs: [
      "PAN card (karobar/malik ka)",
      "Aadhaar card",
      "Dukaan/office ka pata — bijli bill/kirayanama",
      "Bank statement/radd cheque",
      "Passport size photo",
      "Dukaan/office ki photo",
      "Mobile aur email (Aadhaar se jude)",
      "Company/firm ho to partnership deed/COI"
    ],
    steps: [
      "gst.gov.in par New Registration chunein aur PART A (TRN) bharein",
      "Mobile OTP se tracking number (TRN) paayein",
      "PART B mein karobar ka vivaran, pata aur kaagaz bharein",
      "Aadhaar authentication (OTP) ya office ki photo se verification poora karein",
      "GSTIN milne par certificate download karein aur har mahine/timahi return bharein"
    ],
    mistakes: [
      "Seema se neeche hone par bhi jaldbaazi mein registration lena — har mahine return bharna padega",
      "Pate ka saboot galat dena — verification fail ho jaata hai",
      "Return na bharna — late fees aur licence rad hone ka khatra"
    ],
    tip: "GST lene se pehle CA se seema aur return ki samajh lein — chhote karobar ke liye composition scheme sasta padta hai."
  },
  {
    id: "shop-establishment",
    title: "Dukaan/gumasta licence",
    sub: "Shop & Establishment — dukaan ke karmachariyon ka panjikaran",
    kw: "shop establishment gumasta licence dukaan licence",
    need: "Dukaan, office, restaurant ya chhote karobar mein karmachari rakhne par. Shram vibhag ka yeh registration dukaan chalane ke liye zaroori hota hai.",
    where: [
      "Rajya ke shram vibhag ka portal (jaise UP ka shopestablishment.up.nic.in)",
      "Ya sthaniya nagar nigam/shram karyalay"
    ],
    fee: "₹500–₹2,000 (rajya, karmachariyon ki sankhya aur dukaan ke prakar ke hisaab se).",
    time: "7–21 din.",
    docs: [
      "Aadhaar card aur PAN card",
      "Dukaan ka pata aur kirayanama/malikana",
      "Karobar ka naam aur prakar",
      "Karmachariyon ki soochi (naam, pata, vetan)",
      "Photo",
      "Bijli bill/registry",
      "Udyam certificate (agar hai)"
    ],
    steps: [
      "Rajya ke shram vibhag portal par registration form bharein",
      "Dukaan, malik aur karmachariyon ki jaankari daalein",
      "Kaagaz upload karein aur fees bharein",
      "Jaanch ke baad registration certificate (gumasta) milega",
      "Dukaan mein lagaayein aur naye karmachari judne par update karayein"
    ],
    mistakes: [
      "Karmachari rakhte hue registration na karana — nirikshan mein jurmana",
      "Dukaan ka pata badalne par registration update na karana"
    ],
    tip: "Yeh registration samay-samay par navinikrit karna hota hai — navinikaran ki tarikh diary mein likh lein."
  }
]);
