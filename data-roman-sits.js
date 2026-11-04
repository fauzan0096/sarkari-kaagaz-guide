/* Roman Hinglish — "Yeh hua to kya karein" (11 sthitiyaan)
   har step ka service link Hindi data se apne aap jud jaata hai. */

window.SITUATIONS_RN = (window.SITUATIONS_RN || []).concat([

  {
    id: "shaadi",
    title: "Shaadi ho gayi — naam ya pata badalna hai",
    sub: "Aadhaar se bank tak, kis kram mein badlein",
    intro: "Shaadi ke baad aamtaur par patni naam ya pata badalti hai. Sabse pehle shaadi ka praman patra banwayein — baaki har jagah wahi saboot banega. Phir Aadhaar, PAN, voter ID, passport aur bank isi kram mein update karein.",
    steps: [
      { t: "Vivah panjikaran karayein — yahi aage sab jagah 'saboot' banega" },
      { t: "Aadhaar mein naam aur pata sudhaar karayein (naam badlav ka kaagaz saath le jaayein)" },
      { t: "PAN card mein naam sudhaar karayein" },
      { t: "Voter ID mein naam aur pata badalwayein" },
      { t: "Passport mein naam/pata badalwayein (re-issue karna padta hai)" },
      { t: "Driving licence aur gaadi ke RC mein naam badalwayein" },
      { t: "Bank, bima, PF aur SIM company mein naya naam/pata darj karayein" },
      { t: "Ration card mein naam jodein ya badlein" }
    ]
  },
  {
    id: "document-kho-gaya",
    title: "Koi kaagaz kho gaya hai",
    sub: "Aadhaar, PAN, voter ID, DL, RC ya passport",
    intro: "Kaagaz khone par ghabrane ki zaroorat nahi — har dastavez ki duplicate nikalne ki prakriya hai. Pehle kaagaz ka number pata karein (photo, email, SMS ya purani copy), phir aavedan karein. Chori ho gaya ho to police report zaroori hai.",
    steps: [
      { t: "Aadhaar: e-Aadhaar download karein (number yaad ho to turant) ya UIDAI par pata karein" },
      { t: "PAN: 'Know Your PAN' se number pata karein, card ki duplicate copy mangwayein" },
      { t: "Voter ID: e-EPIC download karein ya duplicate card ke liye aavedan dein" },
      { t: "Driving licence: police report + duplicate DL ka aavedan" },
      { t: "RC: thaane mein report/NC ke baad duplicate RC" },
      { t: "Passport: police report ke saath 'lost passport' ke roop mein naya aavedan" }
    ]
  },
  {
    id: "ghar-kharida",
    title: "Ghar ya zameen khareedi hai",
    sub: "Registry se apne naam tak ke kaagaz",
    intro: "Zameen/makaan khareedne ke baad sirf registry hona kaafi nahi — sarkari record mein naam chadhwana (naamantaran) aur bijli/paani jaisi suvidhaayein apne naam karana baaki rehta hai.",
    steps: [
      { t: "Khareedne se pehle khatauni aur title check karein (malik, kshetrafal, loan)" },
      { t: "Stamp shulk jama karke sub-registrar karyalay mein registry karayein" },
      { t: "Tehsil mein naamantaran (dakhil-kharij) ka aavedan dein" },
      { t: "Nayi khatauni mein apna naam jaanchein" }
    ]
  },
  {
    id: "bachcha-hua",
    title: "Ghar mein bachcha hua hai",
    sub: "Janm praman patra se Aadhaar tak",
    intro: "Bachche ke janm ke baad sabse pehle janm praman patra banwayein — yahi aage school, Aadhaar aur sarkari yojanaon ka aadhaar banega. Jaldi karein, taaki jurmana aur deri wali jaanch se bachein.",
    steps: [
      { t: "21 din ke andar janm praman patra banwayein (nagar nigam/panchayat)" },
      { t: "Bachche ka Aadhaar banwayein" },
      { t: "Ration card mein bachche ka naam judwayein" },
      { t: "Ayushman/Sukanya jaisi yojanaon mein patrata jaanchein" }
    ]
  },
  {
    id: "mrityu",
    title: "Kisi ki mrityu ho gayi hai",
    sub: "Mrityu praman patra, waaris aur bank/pension ke kaagaz",
    intro: "Is samay kaagazon ka sahi kram bahut madad karta hai. Sabse pehle mrityu praman patra, phir uttaradhikari praman patra, aur uske baad bank, bima, pension aur sampatti ke kaam — isi kram mein hone chahiye.",
    steps: [
      { t: "Mrityu praman patra banwayein (8–10 copy)" },
      { t: "Uttaradhikari (waaris) praman patra banwayein" },
      { t: "Bank mein khaata jaankari aur nomini/waaris ki prakriya poori karein" },
      { t: "Bima company ko claim dein (mrityu praman patra + waaris praman)" },
      { t: "Pension band/parivarik pension ke liye aavedan dein" },
      { t: "Ration card aur voter list se naam hatwayein" },
      { t: "Sampatti ho to naamantaran/uttaradhikar ki prakriya shuru karein" }
    ]
  },
  {
    id: "naukri-videsh",
    title: "Naukri ya videsh jaane ke kaagaz",
    sub: "Passport, PCC, charitra praman aur medical",
    intro: "Videsh jaane ya badi naukri ke liye passport sabse pehle banwayein (isme samay lagta hai), saath mein PCC aur charitra praman patra ki taiyari rakhein.",
    steps: [
      { t: "Passport banwayein ya renew karayein" },
      { t: "PCC (police clearance) ke liye aavedan dein — 6 mahine tak maanya" },
      { t: "Thaane se charitra praman patra lein (jahan maanga gaya ho)" },
      { t: "Bank khaata aur Aadhaar/PAN ke naam ek jaise rakhein" }
    ]
  },
  {
    id: "dukaan-shuru",
    title: "Dukaan ya chhota kaam shuru kiya hai",
    sub: "Udyam, FSSAI, gumasta aur GST",
    intro: "Karobar chhota ho ya bada, shuruaat mein 3–4 registration kaam aate hain. Khane-peene ka kaam hai to FSSAI sabse pehle, karmachari rakhne par gumasta, aur turnover badhne par GST.",
    steps: [
      { t: "Udyam (MSME) registration karayein — muft aur turant" },
      { t: "Khane-peene ka kaam hai to FSSAI registration lein" },
      { t: "Dukaan/gumasta licence (shram vibhag) lein" },
      { t: "Turnover seema se upar jaane par GST registration karayein" }
    ]
  },
  {
    id: "shift",
    title: "Doosre shahar ya rajya mein shift hue hain",
    sub: "Pata badalne se lekar gaadi tak",
    intro: "Naye shahar mein aane ke baad pehle Aadhaar aur voter ID ka pata badalwayein — baaki kaagaz usi saboot par badal jaate hain. Gaadi saath laayi hai to NOC aur RC transfer ka samay 30 din ka hota hai.",
    steps: [
      { t: "Aadhaar mein naya pata jodein (online ₹50)" },
      { t: "Voter ID ka pata badlein (Form 8)" },
      { t: "Ration card ka pata ya naya card" },
      { t: "Bank, bima aur SIM mein naya pata darj karayein" },
      { t: "Gaadi saath laayi hai to NOC lein aur naye rajya mein RC transfer karayein" },
      { t: "Bachchon ke school mein TC/naya admission — janm praman patra aur Aadhaar lagenge" }
    ]
  },
  {
    id: "gaadi",
    title: "Gaadi khareedi ya bechi hai",
    sub: "RC transfer, bima, PUC aur NOC",
    intro: "Gaadi bechne ke baad RC par naam na badalwana sabse badi galti hai — chaalan aur durghatna ki zimmedari purane malik par aati hai. Khareedne wale ke taur par bhi naamantaran karana zaroori hai.",
    steps: [
      { t: "Nayi gaadi hai to RC (registration) banwayein" },
      { t: "Purani gaadi khareedi/bechi hai to RC transfer karayein" },
      { t: "Doosre rajya jaana hai to NOC lein aur wahan tax bharein" },
      { t: "Bima naye malik ke naam par karayein aur PUC banwayein" },
      { t: "Driving licence nahi hai to learning licence se shuru karein" }
    ]
  },
  {
    id: "18-saal",
    title: "18 saal poore ho gaye hain",
    sub: "Teen kaagaz jo har yuva ke paas hone chahiye",
    intro: "18 saal poore hone par voter ID, driving licence aur PAN card — ye teeno aage ki har zaroorat (naukri, bank, college) mein kaam aate hain.",
    steps: [
      { t: "Voter ID ke liye aavedan karein (18 saal poore hone par)" },
      { t: "PAN card banwayein (bank aur tax ke liye)" },
      { t: "Learning licence se shuru karke driving licence banwayein" },
      { t: "Bank mein apna khaata khulwayein (Aadhaar se link)" }
    ]
  },
  {
    id: "certificate-chahiye",
    title: "Sarkari certificate chahiye",
    sub: "Aay, jaati, nivas — ghar baithe kaise banwayein",
    intro: "Aay, jaati, nivas jaise zyadatar praman patra ab rajya ke e-District portal se ghar baithe ban jaate hain. Fees ₹10–₹50 hai aur kaagaz 2–3 hafte mein mil jaate hain.",
    steps: [
      { t: "Aay praman patra (scholarship, fees maafi, EWS ke liye)" },
      { t: "Jaati praman patra (SC/ST/OBC aarakshan ke liye)" },
      { t: "EWS praman patra (samanya varg ke liye)" },
      { t: "Nivas/mool nivas praman patra" },
      { t: "Viklangta hai to UDID card" }
    ]
  }
]);
