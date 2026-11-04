/* English — "If this happened, what to do" (11 situations)
   Service links for each step come from the Hindi data automatically. */

window.SITUATIONS_EN = (window.SITUATIONS_EN || []).concat([

  {
    id: "shaadi",
    title: "You got married — name or address change",
    sub: "From Aadhaar to the bank, in the right order",
    intro: "After marriage the wife usually changes her name or address. First get the marriage certificate — it becomes the proof everywhere. Then update Aadhaar, PAN, voter ID, passport and the bank in that order.",
    steps: [
      { t: "Register the marriage — this becomes the proof everywhere" },
      { t: "Correct the name and address in Aadhaar (carry the name-change document)" },
      { t: "Correct the name on the PAN card" },
      { t: "Change the name and address on the voter ID" },
      { t: "Change the name/address on the passport (needs a re-issue)" },
      { t: "Change the name on the driving licence and the vehicle RC" },
      { t: "Update the name/address at the bank, insurance, PF and the SIM company" },
      { t: "Add or change the name on the ration card" }
    ]
  },
  {
    id: "document-kho-gaya",
    title: "You lost a document",
    sub: "Aadhaar, PAN, voter ID, DL, RC or passport",
    intro: "Do not panic — every document has a duplicate process. First find the document's number (a photo, email, SMS or old copy), then apply. If it was stolen, a police report is required.",
    steps: [
      { t: "Aadhaar: download e-Aadhaar (if you know the number) or find it on UIDAI" },
      { t: "PAN: use 'Know Your PAN' to find the number and order a duplicate card" },
      { t: "Voter ID: download e-EPIC or apply for a duplicate card" },
      { t: "Driving licence: police report + duplicate DL application" },
      { t: "RC: file a report/NC at the station, then apply for a duplicate RC" },
      { t: "Passport: apply as a 'lost passport' with the police report" }
    ]
  },
  {
    id: "ghar-kharida",
    title: "You bought a house or land",
    sub: "From the sale deed to the name on paper",
    intro: "Buying land or a house is not done with the registry alone — mutation in the government record and transferring electricity/water to your name are still pending.",
    steps: [
      { t: "Before buying, check the khatauni and title (owner, area, loan)" },
      { t: "Pay stamp duty and register the deed at the sub-registrar's office" },
      { t: "Apply for mutation (name transfer) at the tehsil" },
      { t: "Check your name in the new khatauni" }
    ]
  },
  {
    id: "bachcha-hua",
    title: "A baby was born",
    sub: "From the birth certificate to Aadhaar",
    intro: "Get the birth certificate first — it becomes the base for school, Aadhaar and schemes. Do it early to avoid a late fee and verification.",
    steps: [
      { t: "Get the birth certificate within 21 days (municipality/panchayat)" },
      { t: "Get an Aadhaar for the child" },
      { t: "Add the child's name to the ration card" },
      { t: "Check eligibility for schemes like Ayushman or Sukanya" }
    ]
  },
  {
    id: "mrityu",
    title: "Someone in the family passed away",
    sub: "Death certificate, heirs, bank and pension papers",
    intro: "The right order of papers helps a lot here. First the death certificate, then the legal heir certificate, and after that bank, insurance, pension and property work — in that order.",
    steps: [
      { t: "Get the death certificate (8–10 copies)" },
      { t: "Get the legal heir certificate" },
      { t: "Complete the bank's account and nominee/heir process" },
      { t: "Submit the insurance claim (death certificate + heir certificate)" },
      { t: "Apply to stop the pension or for a family pension" },
      { t: "Remove the name from the ration card and voter list" },
      { t: "If there is property, start the mutation/inheritance process" }
    ]
  },
  {
    id: "naukri-videsh",
    title: "Papers for a job or going abroad",
    sub: "Passport, PCC, character certificate and medical",
    intro: "Get the passport first (it takes time), and prepare the PCC and character certificate alongside it.",
    steps: [
      { t: "Get or renew the passport" },
      { t: "Apply for a PCC — valid 6 months" },
      { t: "Get a character certificate from the police station (where asked)" },
      { t: "Keep the name on the bank account, Aadhaar and PAN identical" }
    ]
  },
  {
    id: "dukaan-shuru",
    title: "You started a shop or small business",
    sub: "Udyam, FSSAI, gumasta and GST",
    intro: "Whether the business is small or big, 3–4 registrations help at the start. For food, FSSAI first; when you hire staff, gumasta; and GST as turnover grows.",
    steps: [
      { t: "Do the Udyam (MSME) registration — free and instant" },
      { t: "If it is a food business, get FSSAI registration" },
      { t: "Get the shop/gumasta licence from the labour department" },
      { t: "Register for GST when turnover crosses the limit" }
    ]
  },
  {
    id: "shift",
    title: "You moved to another city or state",
    sub: "From an address change to the vehicle",
    intro: "After moving, change the address on Aadhaar and the voter ID first — other papers follow that proof. If you brought a vehicle, NOC and RC transfer take 30 days.",
    steps: [
      { t: "Add the new address in Aadhaar (online ₹50)" },
      { t: "Change the voter ID address (Form 8)" },
      { t: "Change the ration card address or get a new card" },
      { t: "Update the address at the bank, insurance and SIM" },
      { t: "Take an NOC and transfer the RC if you brought a vehicle" },
      { t: "For a school change you need the birth certificate and Aadhaar" }
    ]
  },
  {
    id: "gaadi",
    title: "You bought or sold a vehicle",
    sub: "RC transfer, insurance, PUC and NOC",
    intro: "The biggest mistake after selling is not changing the RC name — challans and accident liability stay with the old owner. As a buyer you must also get the transfer done.",
    steps: [
      { t: "For a new vehicle, get the RC (registration)" },
      { t: "For a used purchase or sale, transfer the RC" },
      { t: "If moving to another state, take an NOC and pay tax there" },
      { t: "Move the insurance to the new owner and get a PUC" },
      { t: "If you have no licence, start with a learner's licence" }
    ]
  },
  {
    id: "18-saal",
    title: "You turned 18",
    sub: "Three documents every young person should have",
    intro: "At 18: voter ID, driving licence and PAN card — all three are needed for work, banking and college.",
    steps: [
      { t: "Apply for a voter ID (after turning 18)" },
      { t: "Get a PAN card (for the bank and taxes)" },
      { t: "Start with a learner's licence and then the driving licence" },
      { t: "Open your own bank account (linked to Aadhaar)" }
    ]
  },
  {
    id: "certificate-chahiye",
    title: "You need a government certificate",
    sub: "Income, caste, residence — from home",
    intro: "Most income, caste and residence certificates are now issued from home through the state e-District portal. The fee is ₹10–₹50 and papers arrive in 2–3 weeks.",
    steps: [
      { t: "Income certificate (for scholarships, fee waivers, EWS)" },
      { t: "Caste certificate (for SC/ST/OBC reservation)" },
      { t: "EWS certificate (for the general category)" },
      { t: "Residence / domicile certificate" },
      { t: "For a disability, the UDID card" }
    ]
  }
]);
