/* English — part 1: identity & travel (10) + vehicle & driving (7) */

window.CATS_EN = [
  { id: "identity", name: "Identity & travel", sub: "Aadhaar, PAN, voter ID, passport" },
  { id: "vehicle", name: "Vehicle & driving", sub: "Licence, RC, NOC" },
  { id: "civil", name: "Birth, death, marriage", sub: "Certificates and name change" },
  { id: "certificate", name: "Certificates", sub: "Domicile, income, caste, EWS, UDID" },
  { id: "welfare", name: "Ration & welfare", sub: "Ration card, Ayushman, pension" },
  { id: "land", name: "Land & property", sub: "Khatauni, registry, mutation" },
  { id: "business", name: "Shop & business", sub: "Udyam, FSSAI, GST, gumasta" }
];

window.SERVICES_EN = (window.SERVICES_EN || []).concat([

  {
    id: "aadhaar-new",
    title: "Aadhaar card — new",
    sub: "Getting an Aadhaar for the first time",
    kw: "aadhaar aadhar uidai new enrolment enrollment",
    need: "For anyone without an Aadhaar — adults, children and senior citizens. It is needed for every government scheme, bank account, SIM and school admission.",
    where: [
      "Nearest Aadhaar enrolment centre — a bank branch, post office or UIDAI-authorised centre",
      "To book a slot: appointments.uidai.gov.in; otherwise just walk in to the centre"
    ],
    fee: "New Aadhaar (enrolment) is free. Later updates: name/address/date of birth ₹50, biometric (finger/iris) ₹100.",
    time: "15–30 days for the Aadhaar number. The plastic card arrives by post in 60–90 days.",
    docs: [
      "Proof of identity — birth certificate, Class 10 marksheet, passport, PAN or voter ID (any one)",
      "Proof of address — electricity bill, ration card, bank passbook, rent agreement or gas receipt",
      "Proof of date of birth — birth certificate or school certificate",
      "Mobile number — for OTP; this number gets linked to the Aadhaar",
      "For a child — parents' Aadhaar + the child's birth certificate"
    ],
    steps: [
      "Go to the centre or book an appointment online and give your number",
      "Fill the form — name, date of birth, address and mobile number. For a child, the parents fill it",
      "At the centre your photo, all ten fingerprints and iris scan are taken (free)",
      "Take the acknowledgement slip — it has a 14-digit number used to track the status",
      "After 15 days download the e-Aadhaar PDF from myaadhaar.uidai.gov.in — it is valid as a printed document"
    ],
    mistakes: [
      "Filling the name in a hurry — a correction later costs ₹50 and 30 days",
      "Losing the acknowledgement slip — it is the easiest way to find the Aadhaar number",
      "Not writing the house number clearly — the courier cannot deliver the card"
    ],
    tip: "Do not pay any agent extra at the Aadhaar centre — the government rates are above. Private centres may charge ₹50–₹100 as a service fee."
  },
  {
    id: "aadhaar-update",
    title: "Correcting Aadhaar details",
    sub: "Change name, address, date of birth, mobile or biometrics",
    kw: "aadhaar update correction address name mobile",
    need: "When the name is misspelt, the address has changed, the date of birth needs fixing, a mobile number must be linked, or the name changed after marriage.",
    where: [
      "Address and mobile/email — from home at myaadhaar.uidai.gov.in (easiest)",
      "Name, date of birth, photo and fingerprints — only at an Aadhaar centre"
    ],
    fee: "Online address update ₹50. Mobile/email ₹50. Name or date of birth correction ₹50. Biometric update ₹100.",
    time: "Online address update 7–15 days. Corrections done at a centre 15–30 days.",
    docs: [
      "Identity proof — Aadhaar, voter ID, passport or PAN",
      "Address proof — electricity bill, rent agreement, bank passbook or gas receipt (with name and address printed)",
      "For a name change — marriage certificate or gazette copy",
      "For date of birth — birth certificate or 10th marksheet",
      "For biometrics — you must go to the centre in person"
    ],
    steps: [
      "For address/mobile/email, log in at myaadhaar.uidai.gov.in with your mobile number (OTP)",
      "Choose Update Aadhaar → Address Update, enter the new address and upload proof",
      "Pay ₹50 online — you get a URN, keep it",
      "For name/date of birth/biometrics go to a centre, fill the correction form and give proof",
      "Check Update Status after 7–30 days, then download the new e-Aadhaar"
    ],
    mistakes: [
      "Trying many corrections in one form — a centre form has limits",
      "The mobile linked to Aadhaar is disconnected — no OTP, so you must visit a centre",
      "Uploading a blurred photo in the online update — the request is rejected"
    ],
    tip: "Having a mobile number linked to Aadhaar is the single most useful thing — online work, DBT and every OTP service depends on it."
  },
  {
    id: "pan-new",
    title: "PAN card — new",
    sub: "Applying for a PAN for the first time",
    kw: "pan card new nsdl utiitsl form 49a e-pan",
    need: "For anyone without a PAN. It is required for a bank account, income tax return, large purchases, business and transactions above ₹50,000.",
    where: [
      "Online: NSDL (onlineservices-nsdl.com) or UTIITSL — Aadhaar e-KYC lets you do it from home",
      "Or the nearest PAN service centre (CSC / bank / tax consultant)"
    ],
    fee: "About ₹107 for a physical PAN card (Indian address). A digital e-PAN alone is ₹72. Aadhaar OTP e-KYC is free.",
    time: "e-PAN in 2–5 days by email. Physical card in 10–15 days by post.",
    docs: [
      "Identity proof — Aadhaar, voter ID, passport or driving licence",
      "Address proof — Aadhaar, electricity bill, bank statement or ration card",
      "Date of birth proof — birth certificate, 10th marksheet or Aadhaar",
      "Photo and signature (scanned and uploaded in the online form)",
      "If a mobile is linked to Aadhaar, OTP alone completes everything"
    ],
    steps: [
      "Open onlineservices-nsdl.com → Application Type → New PAN → Form 49A",
      "Choose Aadhaar e-KYC: enter the Aadhaar number, confirm with OTP — no documents to upload",
      "Enter name, date of birth and address exactly as in Aadhaar, upload photo and signature",
      "Pay the fee online and save the acknowledgement number",
      "The e-PAN arrives by email; track the status after 15 days and the card comes by post"
    ],
    mistakes: [
      "Getting more than one PAN — it is against the law and both can be cancelled",
      "Spelling the name differently from Aadhaar — this causes bank and tax problems",
      "Applying again while an old PAN exists — find the old number first"
    ],
    tip: "A PAN is issued once for the whole country; the state does not matter. If you forget the number, use 'Know Your PAN'."
  },
  {
    id: "pan-correction",
    title: "Correcting a PAN card",
    sub: "Change name, date of birth, address or photo",
    kw: "pan correction update name dob address",
    need: "When the name on the PAN is wrong, changed after marriage, the date of birth is incorrect, or the address has changed.",
    where: [
      "Online from the NSDL or UTIITSL portal (the Aadhaar OTP route is easiest)",
      "Or the nearest PAN service centre"
    ],
    fee: "About ₹107 (physical card) or ₹72 (e-PAN only). The fee does not rise with the number of changes.",
    time: "e-PAN 2–5 days, new card 10–15 days.",
    docs: [
      "Copy of the current PAN card",
      "Aadhaar (strongest proof for name and date of birth)",
      "For a name change — marriage certificate, gazette copy or affidavit",
      "For address — electricity bill, rent agreement or bank statement"
    ],
    steps: [
      "On the NSDL portal choose 'Changes or Correction in existing PAN'",
      "Enter your PAN and Aadhaar, and fill in the correct details",
      "Upload scanned proof (a certificate is required for a name change)",
      "Pay the fee and save the acknowledgement number",
      "The corrected card arrives in 10–15 days — the PAN number stays the same"
    ],
    mistakes: [
      "Applying without proof even for an address change — the request gets stuck",
      "Thinking the old PAN is cancelled — the number is the same, only the card changes"
    ],
    tip: "After marriage change things in this order: marriage certificate first, then Aadhaar, then PAN, then the bank. That keeps the name identical everywhere."
  },
  {
    id: "voter-new",
    title: "Voter ID — new",
    sub: "Getting a voter ID card (Form 6)",
    kw: "voter id epic form 6 eci election",
    need: "For every citizen who has turned 18 and is not on the voter list. A voter ID also works as identity proof.",
    where: [
      "Online: voters.eci.gov.in → New Registration (Form 6)",
      "Or the nearest BLO (booth level officer), tehsil or municipal voter help centre"
    ],
    fee: "Completely free. No need to pay any agent.",
    time: "Usually 15–30 days. During revision of the rolls it can take 2–3 months.",
    docs: [
      "One passport-size photo",
      "Age proof — birth certificate, Class 10/12 marksheet or passport",
      "Address proof — Aadhaar, electricity bill, ration card or rent agreement",
      "Aadhaar card (for matching details, the easiest)"
    ],
    steps: [
      "Sign up at voters.eci.gov.in (OTP on your mobile)",
      "Fill Form 6 — name, date of birth, address, assembly constituency",
      "Upload the photo and documents and submit",
      "The BLO will visit your home to verify — be present or keep a phone contact",
      "After approval download the e-EPIC; the plastic card comes by post"
    ],
    mistakes: [
      "Registering the same name in two places — one gets cancelled",
      "Applying before turning 18 — the form is rejected",
      "Not checking whether the name is already on the roll — search first"
    ],
    tip: "Keep the voter ID address the same as Aadhaar. If you have turned 18 and are not on the list, apply this year."
  },
  {
    id: "voter-correction",
    title: "Correcting voter ID or changing address",
    sub: "Form 8 — name, address, age or photo",
    kw: "voter correction form 8 address change",
    need: "When the name on the card is wrong, the age needs fixing, the photo must change, or you have moved to another city or locality.",
    where: [
      "Online: voters.eci.gov.in → Correction of entries (Form 8)",
      "Or at the BLO / tehsil voter help centre"
    ],
    fee: "Free.",
    time: "15–30 days.",
    docs: [
      "Copy of the current voter ID (EPIC)",
      "Proof for the correction — Aadhaar/passport for name, birth certificate for age",
      "Proof of the new address — electricity bill, rent agreement or ration card",
      "A new photo (if changing the photo)"
    ],
    steps: [
      "Log in at voters.eci.gov.in → choose Form 8",
      "Pick what to change: name, age, photo, address or all",
      "Upload the new address and proof, submit (you get a reference number)",
      "After BLO verification your EPIC is updated",
      "Download the new e-EPIC — the old card need not be returned"
    ],
    mistakes: [
      "Forgetting the old booth when changing address — the name stays in two places",
      "Applying fresh without cancelling the old entry"
    ],
    tip: "Changing the address also changes the booth — check your new booth on the list, you will need it on polling day."
  },
  {
    id: "passport-new",
    title: "Passport — new",
    sub: "Applying for a passport for the first time",
    kw: "passport new fresh psk passportindia",
    need: "For going abroad, a visa, or as strong identity proof. Adults get a 10-year passport.",
    where: [
      "Apply online at passportindia.gov.in",
      "Then attend an appointment at the nearest Passport Seva Kendra (PSK) or Post Office PSK (POPSK)"
    ],
    fee: "₹1,500 (36 pages, normal) or ₹2,000 (60 pages). Tatkal adds ₹2,000.",
    time: "15–30 days (after police verification). Tatkal 3–7 days.",
    docs: [
      "Aadhaar card (identity and address both)",
      "Date of birth proof — birth certificate, 10th marksheet or Aadhaar",
      "Address proof — electricity bill, rent agreement, bank passbook",
      "Old passport (if any) or an affidavit",
      "Education proof — Class 10 marksheet (for ECNR)"
    ],
    steps: [
      "Register at passportindia.gov.in and fill a Fresh Passport application",
      "Enter name, address and parents' names exactly as in Aadhaar",
      "Pay the fee online → book a PSK/POPSK appointment (slots come 2–3 weeks out)",
      "On the appointment day carry originals — photo, fingerprints and verification happen there",
      "After police verification the passport arrives by speed post; track status online"
    ],
    mistakes: [
      "Missing the appointment — after 3 no-shows you need a fresh application and fee",
      "Address differing between Aadhaar and the form — verification gets stuck",
      "Writing Shri/Smt/Kumari in the name field — these titles are not printed on the passport"
    ],
    tip: "Carry photocopies of the documents and the form — originals are returned at the PSK."
  },
  {
    id: "passport-renew",
    title: "Passport — renewal or name/address change",
    sub: "After 10 years, pages exhausted, or details changed",
    kw: "passport renewal reissue name change address",
    need: "When the passport is expiring, the pages are full, the name changed (marriage) or the address changed.",
    where: [
      "Online passportindia.gov.in → Re-issue of Passport",
      "An appointment at PSK/POPSK is needed (some cases by post)"
    ],
    fee: "₹1,500 (36 pages) or ₹2,000 (60 pages) — same as a new passport.",
    time: "15–30 days.",
    docs: [
      "Old passport (original)",
      "Aadhaar card (identity and address)",
      "For a name change — marriage certificate or gazette copy",
      "Address proof — electricity bill, rent agreement or bank statement",
      "Date of birth proof"
    ],
    steps: [
      "Choose Re-issue Passport and give the reason (expired / pages exhausted / change in particulars)",
      "Enter the old passport number and issue date",
      "For a name change upload the relevant certificate",
      "Pay the fee and attend the appointment with originals",
      "The new passport comes by post — the old one stays with you, keep it safe"
    ],
    mistakes: [
      "Losing the old passport and applying without an FIR or affidavit",
      "Not providing proof of a name change — the passport is issued with the old name"
    ],
    tip: "If the passport is lost, file a police report (FIR/NC) and then apply as a 'lost passport' — the report copy is required."
  },
  {
    id: "pcc",
    title: "Police Clearance Certificate (PCC)",
    sub: "Character verification for abroad, a job or a visa",
    kw: "pcc police clearance certificate character visa",
    need: "For work, study or residence abroad, and in visa or immigration paperwork. Some employers and institutions ask for it too.",
    where: [
      "Online passportindia.gov.in → Police Clearance Certificate",
      "An appointment at PSK/POPSK, then local police verification"
    ],
    fee: "₹500 (from a Passport Seva Kendra).",
    time: "7–21 days (depends on police verification).",
    docs: [
      "Current passport (original + copy)",
      "Aadhaar card",
      "Address proof — electricity bill, rent agreement or ration card",
      "Reason for travel — job offer letter, admission letter or visa form",
      "Details of every address you lived at in the last year"
    ],
    steps: [
      "Fill the PCC application online — list every address from the last 12 months",
      "Pay ₹500 and book an appointment",
      "At the PSK show originals and complete photo-fingerprint verification",
      "The police will verify at your station — they may ask neighbours",
      "The PCC arrives by post or download once clear"
    ],
    mistakes: [
      "Leaving out old addresses — verification goes there too and delays everything",
      "Not being at home — police do not return, you have to visit the station"
    ],
    tip: "A PCC is usually valid 6 months — time it with your visa date."
  },
  {
    id: "senior-citizen",
    title: "Senior citizen certificate",
    sub: "Age proof for anyone above 60",
    kw: "senior citizen certificate 60 age",
    need: "After turning 60 — for rail/bus concessions, a higher bank interest rate, government schemes and hospital facilities.",
    where: [
      "Apply online on your state's e-District portal",
      "Or at the tehsil / municipal public service centre"
    ],
    fee: "₹10–₹50 (state-dependent; free in many places).",
    time: "7–15 days.",
    docs: [
      "Aadhaar card",
      "Age proof — birth certificate, 10th marksheet, passport or Aadhaar",
      "Address proof — electricity bill/ration card",
      "Passport-size photo",
      "Mobile number"
    ],
    steps: [
      "Go to your state e-District portal and choose 'Senior Citizen Certificate'",
      "Fill the form, upload documents and pay the fee",
      "The application goes to the tehsil/patwari for verification",
      "Download the certificate online after approval, or collect it from the office"
    ],
    mistakes: [
      "Giving age proof where the date of birth is not clear — the application stalls"
    ],
    tip: "Many states ask for this certificate for a bus pass and rail concession after 60 — get it made."
  },

  {
    id: "ll",
    title: "Learner's licence (LL)",
    sub: "Permission to learn driving — the first step",
    kw: "learning licence ll sarathi parivahan learner",
    need: "After turning 18 (16 for a gearless two-wheeler). A learner's licence is required before a permanent driving licence.",
    where: [
      "Online: sarathi.parivahan.gov.in → Apply for Learner's Licence",
      "The test can be taken at the RTO or online (from home in many states)"
    ],
    fee: "About ₹200 (learner's licence fee + test fee).",
    time: "1–7 days from application; download immediately after passing.",
    docs: [
      "Aadhaar card",
      "Age proof — birth certificate, 10th marksheet or Aadhaar",
      "Passport-size photo",
      "Above 50 — medical form 1A (from a doctor)",
      "Mobile number (for OTP)"
    ],
    steps: [
      "On sarathi.parivahan.gov.in choose your state → Apply for Learner's Licence",
      "Fill the form, upload documents and pay the fee",
      "Pick a test date/time — 12 of 20 answers must be correct",
      "Download the LL after passing (also available in DigiLocker)",
      "Take the permanent DL test within 6 months"
    ],
    mistakes: [
      "Not reading the traffic rules — 8 wrong answers means a fail",
      "Forgetting your phone/documents on test day"
    ],
    tip: "An LL is valid 6 months and you can attempt the DL test twice — use the time to practise well."
  },
  {
    id: "dl-new",
    title: "Permanent driving licence",
    sub: "The DL test and smart card after the LL",
    kw: "driving licence dl permanent sarathi test",
    need: "To take the driving test 30 days after the learner's licence (within 6 months).",
    where: [
      "Online sarathi.parivahan.gov.in → Apply for Driving Licence",
      "You attend the RTO with a vehicle for the test"
    ],
    fee: "About ₹200 + smart card fee ₹200–₹300 (state-dependent).",
    time: "7–15 days for the card after passing.",
    docs: [
      "Learner's licence (valid)",
      "Aadhaar card",
      "Passport-size photo",
      "Medical form 1 (form 1A above 50)",
      "Test vehicle papers — RC, insurance, PUC"
    ],
    steps: [
      "30 days after the LL, book a DL slot on sarathi",
      "Pay the fee and choose a test date",
      "Reach the RTO with your vehicle — an inspector watches you drive",
      "Pass → your DL goes into production",
      "Download it after 15 days (DigiLocker) or the card comes by speed post"
    ],
    mistakes: [
      "Arriving without a vehicle or without insurance/RC — the test is cancelled",
      "Showing an LL younger than 30 days on test day — it is not accepted"
    ],
    tip: "The digital DL in DigiLocker is valid — show it from your phone during a police check."
  },
  {
    id: "dl-renew",
    title: "DL renewal or duplicate",
    sub: "An expired or lost driving licence",
    kw: "dl renewal duplicate licence lost",
    need: "When the licence expires (every 10 years), or is lost or damaged. After 40 the validity is 10 years or until age 50.",
    where: [
      "Online sarathi.parivahan.gov.in → Renewal / Duplicate DL",
      "An RTO visit may be needed for the medical form"
    ],
    fee: "About ₹200 (renewal) + smart card fee; duplicate about ₹200–₹300.",
    time: "7–15 days.",
    docs: [
      "Copy of the old DL (original for renewal)",
      "Aadhaar card",
      "Medical form 1A (above 40)",
      "Photo",
      "If lost — police report (FIR/NC) and an affidavit"
    ],
    steps: [
      "Log in to sarathi → Driving Licence → Renewal or Duplicate",
      "Enter the DL number and date of birth, upload the medical form",
      "Pay the fee and book a slot (a biometric visit may be needed)",
      "The card arrives by post; the downloaded DL is valid meanwhile"
    ],
    mistakes: [
      "Applying more than a year after expiry — a fresh DL test may be required",
      "Not filing a police report when lost — no duplicate is issued"
    ],
    tip: "Apply a month before expiry — no fine and no break in driving."
  },
  {
    id: "rc-new",
    title: "New vehicle registration (RC)",
    sub: "Getting an RC when you buy a vehicle",
    kw: "rc registration new vehicle vahan number plate",
    need: "When you buy a new car, bike or scooter. The dealer usually handles it, but you should know the papers and fees.",
    where: [
      "Through the dealer (easiest) or yourself at vahan.parivahan.gov.in / RTO",
      "The dealer gives a temporary number; the permanent RC comes from the RTO"
    ],
    fee: "Road tax + registration fee — depends on the vehicle price and state (usually 8–13% of the price).",
    time: "15–30 days for the RC smart card by post.",
    docs: [
      "Vehicle invoice and sale certificate",
      "Insurance policy",
      "Aadhaar card / address proof",
      "Form 20 and Form 21 (given by the dealer)",
      "PAN (for vehicles above ₹10 lakh)",
      "Photo"
    ],
    steps: [
      "Give the dealer your Aadhaar, PAN and photo when buying",
      "The dealer submits forms 20/21, invoice and insurance to the RTO",
      "Pay road tax and registration fee (keep the receipt)",
      "The RC smart card arrives by post — the temporary number works until then",
      "When the RC arrives, check the name, engine number and address"
    ],
    mistakes: [
      "The permanent RC not arriving after the temporary number expires — complain at the RTO",
      "A wrong address — insurance and challan notices never reach you"
    ],
    tip: "Register your mobile number in the RC — the government sends reminders for challans, insurance renewal and PUC."
  },
  {
    id: "rc-transfer",
    title: "RC transfer (changing the owner)",
    sub: "Bought or sold a vehicle — get the name changed",
    kw: "rc transfer ownership change vahan form 29 30",
    need: "When buying or selling a second-hand vehicle. If the RC name is not changed, challans and accident liability stay with the old owner.",
    where: [
      "Online vahan.parivahan.gov.in → Transfer of Ownership",
      "Or at the concerned RTO with a form signed by both parties"
    ],
    fee: "About ₹300–₹1,000 (vehicle type and state) + form and service charges.",
    time: "15–30 days.",
    docs: [
      "Original RC",
      "Forms 29 and 30 (signed by both parties)",
      "Sale letter in two copies",
      "Aadhaar and photo of both parties",
      "Insurance, PUC and tax receipt",
      "Vehicle NOC (if it came from another state)",
      "Two witnesses"
    ],
    steps: [
      "Buyer and seller both sign forms 29/30",
      "Submit at the RTO with copies and fees (or online on Vahan)",
      "The vehicle may be inspected — the chassis number is matched",
      "After approval the RC is issued in the new owner's name",
      "Inform the insurance company of the new owner — otherwise claims suffer"
    ],
    mistakes: [
      "Only writing a sale letter and not changing the RC — the vehicle stays in the old name on paper",
      "Leaving dues or challans unpaid — the transfer stops"
    ],
    tip: "Clear all challans in your name before selling, and check on Vahan after the sale that the name changed."
  },
  {
    id: "rc-duplicate",
    title: "Duplicate RC",
    sub: "The RC is lost or damaged",
    kw: "rc duplicate lost card",
    need: "When the vehicle's RC card is lost, stolen or damaged.",
    where: [
      "Online vahan.parivahan.gov.in → Duplicate RC",
      "Or at the concerned RTO"
    ],
    fee: "About ₹200–₹500 (vehicle type and state).",
    time: "7–15 days.",
    docs: [
      "Police report (FIR/NC) — if lost",
      "Copy of the damaged RC — if torn",
      "Aadhaar card",
      "Insurance, PUC",
      "Photo and signature"
    ],
    steps: [
      "File a report/NC at the nearest police station if lost",
      "Fill the Duplicate RC application on Vahan and upload the papers",
      "Pay the fee (online or at the RTO counter)",
      "After verification the new RC smart card arrives by post"
    ],
    mistakes: [
      "Applying without a police report — not accepted in many states",
      "Pending tax or challans — the application is held"
    ],
    tip: "Keep a photo/scan of the RC on your phone — if lost, the number and details are at hand."
  },
  {
    id: "noc",
    title: "NOC — taking a vehicle to another state",
    sub: "Permission to transfer the RC to another state",
    kw: "noc no objection certificate vahan other state",
    need: "When moving a vehicle to another state for more than 12 months and you want to change the RC/number there.",
    where: [
      "Online vahan.parivahan.gov.in → NOC",
      "Or at the RTO where the vehicle is registered"
    ],
    fee: "About ₹200–₹500 (vehicle type).",
    time: "7–21 days.",
    docs: [
      "Original RC",
      "Insurance, PUC",
      "Aadhaar card",
      "Form 28",
      "Proof of the new state/address (job letter, rent agreement)",
      "Bank NOC if the vehicle is on loan"
    ],
    steps: [
      "Fill the NOC application on Vahan and pay the fee",
      "The RTO inspects the vehicle (chassis/engine number)",
      "You get an NOC letter — valid 6 months",
      "Submit NOC, RC and tax at the new state's RTO for the RC transfer",
      "Pay the new state's road tax and get the new number/RC"
    ],
    mistakes: [
      "Letting the 6-month NOC validity expire — you must apply again",
      "Not taking the bank NOC while a loan is running"
    ],
    tip: "Start the RC transfer within 30 days of moving — delay brings a fine."
  }
]);
