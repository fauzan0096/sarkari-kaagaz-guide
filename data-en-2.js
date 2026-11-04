/* English — part 2: birth, death, marriage (7) + certificates (5) */

window.SERVICES_EN = (window.SERVICES_EN || []).concat([

  {
    id: "birth-new",
    title: "Birth certificate — new",
    sub: "A baby's first government paper",
    kw: "birth certificate newborn municipal hospital",
    need: "Within 21 days of birth. It is needed later for school admission, Aadhaar, passport and government schemes.",
    where: [
      "The birth & death registrar's office of the municipality/panchayat where the baby was born",
      "In many states the hospital sends the intimation itself — you can then get a copy online",
      "Applications are also accepted on the state e-District or municipal portal"
    ],
    fee: "Free within 21 days, or ₹10–₹50. Late registration costs ₹50–₹200 or more, state-dependent.",
    time: "7–15 days (if applied within 21 days).",
    docs: [
      "Hospital discharge slip / birth intimation",
      "Parents' Aadhaar cards",
      "Parents' marriage certificate (in some states)",
      "Hospital ticket/registration number",
      "Address proof"
    ],
    steps: [
      "Get the birth intimation from the hospital right after the birth",
      "Fill the form at the municipality/panchayat birth & death office or on the portal",
      "Submit the parents' Aadhaar and the hospital paper",
      "Collect the certificate copy once registered — get 2–3 copies",
      "A digital copy can also be downloaded later"
    ],
    mistakes: [
      "Applying after 21 days — a late fee applies and verification is added",
      "Spelling the child's name wrong — correction later is expensive",
      "Not keeping copies — school and passport ask for them"
    ],
    tip: "The birth certificate is the base for the child's Aadhaar and school admission — get the name and date of birth right the first time."
  },
  {
    id: "birth-late",
    title: "Birth certificate — late or duplicate",
    sub: "Registration after 21 days, or a copy of a lost certificate",
    where: [
      "The birth & death registrar's office of the municipality/panchayat concerned",
      "On the e-District portal in many states under 'Late Registration'"
    ],
    kw: "birth certificate late registration duplicate",
    need: "When the birth was not registered within 21 days (a year in some states), or the certificate is lost.",
    fee: "About ₹50–₹300 (delay period and state) + affidavit/notary costs.",
    time: "15–30 days (cases older than a year may need a magistrate's approval).",
    docs: [
      "Hospital record or discharge slip/ticket",
      "Parents' Aadhaar and marriage certificate",
      "Affidavit stating the reason for delay",
      "School record/marksheet (for older persons)",
      "Witness signatures and address proof",
      "Photocopy of the old certificate (for a duplicate)"
    ],
    steps: [
      "Get the 'Late Registration of Birth' form from the portal or office",
      "Prepare the affidavit and attach hospital or school records",
      "Submit the form and papers, pay the fee and keep the receipt",
      "The registrar verifies; cases older than a year may go to the magistrate",
      "Once approved you get the certificate — for a duplicate write 'search & issue copy'"
    ],
    mistakes: [
      "Not stating the reason in the affidavit — the form is rejected",
      "Different names or dates across papers — verification stalls"
    ],
    tip: "Before applying for a late birth certificate, match the date of birth in school records and Aadhaar."
  },
  {
    id: "death-cert",
    title: "Death certificate",
    sub: "Registering someone's death",
    kw: "death certificate pension insurance",
    need: "Within 21 days of death. It is needed for pension, insurance claims, closing a bank account, property transfer and heir matters.",
    where: [
      "The birth & death registrar's office of the municipality/panchayat where the death occurred",
      "The hospital also sends intimation; online on the e-District/CRS portal in many states",
      "Duplicate copies from the same office or portal"
    ],
    fee: "Free or ₹10–₹50 within 21 days; late registration ₹50–₹300 (state-dependent).",
    time: "7–15 days.",
    docs: [
      "Hospital death intimation/discharge slip (if the death occurred there)",
      "The deceased's Aadhaar card",
      "Applicant's (family member's) Aadhaar",
      "Cause of death — doctor's certificate (if outside a hospital)",
      "Cremation/burial receipt (in some states)"
    ],
    steps: [
      "Report the death to the hospital or panchayat immediately",
      "Fill the form at the registrar's office — date of birth, date and cause of death",
      "Submit the papers and ask for 2–3 copies",
      "Keep the copies safe — banks, pension and property work need them",
      "For a duplicate, file a 'search' application at the same office"
    ],
    mistakes: [
      "Not getting the cause of death recorded — insurance or pension claims suffer",
      "Taking only one copy — bank, pension and registry each need one"
    ],
    tip: "Get 8–10 copies of the death certificate — every office keeps a copy."
  },
  {
    id: "marriage",
    title: "Marriage registration",
    sub: "The government certificate for a marriage",
    kw: "marriage registration certificate wedding",
    need: "For changing a name or address after marriage, a passport, a spouse visa, insurance, property and many official matters — it is the strongest proof.",
    where: [
      "The registrar's office of the municipality or tehsil where the marriage took place",
      "In many states an online application on the e-District portal + appointment"
    ],
    fee: "₹100–₹1,000 (state-dependent). A late fee may apply.",
    time: "7–30 days (after appointment and witness).",
    docs: [
      "Aadhaar cards of both (and one PAN each)",
      "Age proof — birth certificate/10th marksheet",
      "Passport-size photos of both",
      "Two or three witnesses — their Aadhaar and presence",
      "Wedding photos and invitation card",
      "Proof of both new addresses"
    ],
    steps: [
      "Get the marriage registration form from the state portal or registrar's office",
      "Attach both persons' documents, photos and the invitation card",
      "Both parties and the witnesses attend on the appointment date",
      "The registrar verifies the form and the witnesses' statements",
      "Collect 2–3 copies of the marriage certificate after approval"
    ],
    mistakes: [
      "Not bringing witnesses — registration does not happen without them",
      "A mismatch between the wedding date and the invitation card",
      "Missing age proof (21 for the groom, 18 for the bride)"
    ],
    tip: "Order of a name change after marriage: marriage certificate, then Aadhaar, then PAN and the bank."
  },
  {
    id: "legal-heir",
    title: "Legal heir certificate",
    sub: "The list of a deceased person's legal heirs",
    kw: "legal heir certificate waris succession",
    need: "After a death — banks, insurance, pension, provident fund and property transfer need to know who the heirs are.",
    where: [
      "Tehsil/naib tehsildar office (or collector/registrar as per state rules)",
      "Online on the e-District portal in some states"
    ],
    fee: "Nominal — ₹10–₹100 (court fee/stamp + affidavit costs extra).",
    time: "15–45 days.",
    docs: [
      "Death certificate of the deceased",
      "The deceased's Aadhaar (and address)",
      "Aadhaar and photos of all family members",
      "Family tree — parents, spouse, children",
      "Affidavit (from a notary)",
      "Consent/no-objection from other heirs",
      "Ration card or residence proof"
    ],
    steps: [
      "Get the application form from the tehsil office or e-District",
      "Prepare an affidavit listing the full family tree",
      "Submit the death certificate, heirs' Aadhaar and witnesses",
      "The lekhpal/patwari visits and verifies, questioning family members",
      "Submit the certificate to the bank/pension/registry (keep several copies)"
    ],
    mistakes: [
      "Leaving out a family member — this causes disputes later",
      "Wrong names or address in the affidavit — verification is delayed"
    ],
    tip: "If the property is disputed, this certificate is not enough — you need a 'succession certificate' from court."
  },
  {
    id: "name-change",
    title: "Name change (gazette)",
    sub: "Officially change your name or its spelling",
    kw: "name change gazette publication affidavit",
    need: "When you want to change your name (conversion, a big spelling change, or the name differs across three documents). For a name change after marriage a gazette is not needed — the marriage certificate is enough.",
    where: [
      "Affidavit from a notary",
      "Gazette publication — the Department of Publication (Government of India) or the state gazette",
      "Online: egazette.gov.in / the Department of Publication website"
    ],
    fee: "About ₹1,000 gazette fee + ₹200–₹500 affidavit + ₹1,000–₹2,000 newspaper advertisement (estimated).",
    time: "1–3 months (from affidavit to the gazette copy).",
    docs: [
      "Affidavit — old name, new name and reason",
      "Aadhaar/passport/voter ID (in the old name)",
      "Name-change advertisement in 2 newspapers (one English, one local)",
      "Birth certificate or educational certificates",
      "Passport-size photo and address proof",
      "Gazette form and fee receipt"
    ],
    steps: [
      "Get an affidavit made by a notary — mention both the old and new name",
      "Publish the name-change advertisement in 2 newspapers as your state requires",
      "Submit the affidavit, newspaper cutting and papers with the Department of Publication form",
      "Pay the fee — save the application number",
      "Once the name appears in the gazette, use that copy as proof for Aadhaar, PAN, bank and everything else"
    ],
    mistakes: [
      "Changing Aadhaar/PAN before the gazette — refused for lack of proof",
      "A spelling mistake in the advertisement — the same error is printed in the gazette"
    ],
    tip: "Do this only if you really need it — it is long and expensive. After marriage the marriage certificate is enough."
  },
  {
    id: "character-certificate",
    title: "Character certificate",
    sub: "A good-conduct certificate from the police station",
    kw: "character certificate police conduct",
    need: "For a government or private job, foreign paperwork, admission or a licence when 'good character' proof is asked for.",
    where: [
      "Apply at your local police station (or the police commissioner's office)",
      "In some states through the police online service (CCTNS/e-Seva)"
    ],
    fee: "Free up to ₹100 (state-dependent).",
    time: "7–21 days.",
    docs: [
      "Aadhaar card",
      "Address proof — electricity bill/ration card",
      "Passport-size photo",
      "A written application stating the purpose",
      "Job or admission letter (if any)"
    ],
    steps: [
      "Write a simple application and submit it at your police station (state the purpose)",
      "Submit Aadhaar, address proof and photo",
      "Police verify your record and the neighbourhood",
      "Collect the certificate from the station — keep 2 copies"
    ],
    mistakes: [
      "Not stating the purpose — the application is returned",
      "Hiding an old case — it shows up in verification"
    ],
    tip: "For going abroad most embassies want a PCC (from a Passport Seva Kendra), not a police-station character certificate."
  },

  {
    id: "domicile",
    title: "Domicile / residence certificate",
    sub: "Proof that you are a permanent resident of the state",
    kw: "domicile residence certificate nivas",
    need: "For state government jobs, school/college admission, scholarships, state schemes and many subsidies.",
    fee: "₹10–₹50 (state-dependent).",
    time: "7–21 days.",
    where: [
      "Your state's e-District portal (from home)",
      "Or the tehsil/collector office public service centre"
    ],
    docs: [
      "Aadhaar card",
      "Address proof — electricity bill, ration card, rent agreement",
      "For domicile — a parent's or grandparent's residence proof, old khatauni or marksheet",
      "Birth certificate or 10th marksheet",
      "Photo and mobile number",
      "Affidavit (in some states)"
    ],
    steps: [
      "Register on the state e-District portal and choose 'Domicile Certificate'",
      "Fill the form, upload documents and pay online",
      "The application goes to the tehsil/patwari for address verification",
      "If something is missing you get a portal message — fix it quickly",
      "Download the certificate after approval"
    ],
    mistakes: [
      "Address proof differing from the Aadhaar address — verification stalls",
      "Not giving any record for a parent/grandparent for domicile",
      "Getting residence certificates from two states at the same time"
    ],
    tip: "Residence and domicile can be two different documents — check which one your work asks for."
  },
  {
    id: "income-cert",
    title: "Income certificate",
    sub: "Proof of the family's yearly income",
    kw: "income certificate salary scholarship ews",
    need: "For scholarships, school fee waivers, EWS/reservation, government schemes, hospital subsidies and legal aid.",
    fee: "₹10–₹50 (state-dependent; free in many places).",
    time: "7–21 days. Usually valid 6–12 months.",
    where: [
      "Your state's e-District portal (easiest)",
      "Or the tehsil/naib tehsildar office"
    ],
    docs: [
      "Aadhaar card",
      "Address proof — ration card/electricity bill",
      "Income proof — salary slip, Form 16, or an affidavit (for daily-wage and farm workers)",
      "List of family members",
      "Ration card (BPL/APL details)",
      "Bank passbook (in some states)"
    ],
    steps: [
      "Choose 'Income Certificate' on the e-District portal and fill the form",
      "Write the total yearly family income and sources accurately",
      "Upload documents and pay the fee",
      "The tehsil/lekhpal verifies (sometimes in the village)",
      "Download the certificate after approval — note the date required by the office you are submitting to"
    ],
    mistakes: [
      "Under-reporting income — the certificate is cancelled and action taken if caught",
      "Using a certificate older than a year — not accepted in many places"
    ],
    tip: "Get it for the year you need — schools and colleges usually want the current financial year's certificate."
  },
  {
    id: "caste-cert",
    title: "Caste certificate (SC/ST/OBC)",
    sub: "For reservation and government benefits",
    kw: "caste certificate sc st obc reservation",
    need: "For government jobs, admission, scholarships and reserved schemes. For SC/ST it is valid for life; OBC needs periodic renewal.",
    where: [
      "Your state's e-District portal",
      "Or the tehsil/naib tehsildar office"
    ],
    fee: "₹10–₹50 (state-dependent).",
    time: "15–30 days (after verification).",
    docs: [
      "Aadhaar card and address proof",
      "Father's or grandfather's caste certificate (strongest proof)",
      "Old marksheet or school register showing the caste",
      "Affidavit",
      "Passport-size photo",
      "Ration card"
    ],
    steps: [
      "Choose 'Caste Certificate' on the e-District portal and pick the category (SC/ST/OBC)",
      "Fill the form — father's name, details of the old caste certificate",
      "Upload papers and pay the fee",
      "The tehsil verifies, sometimes in the village",
      "Download the certificate — OBC holders must renew in time"
    ],
    mistakes: [
      "Not knowing the father's caste certificate details — verification is slow",
      "An expired OBC certificate — not accepted for a job or admission"
    ],
    tip: "Get a separate copy for each family member — one paper cannot be given everywhere."
  },
  {
    id: "ews",
    title: "EWS certificate",
    sub: "Proof of economically weaker section",
    kw: "ews certificate economically weaker section",
    need: "For general-category people whose income and assets are within the limit — for the 10% reservation in government jobs and educational institutions.",
    fee: "₹10–₹50 (state-dependent).",
    time: "15–30 days. Usually valid for that financial year, renewed yearly.",
    where: [
      "Your state's e-District portal",
      "Or the tehsil office"
    ],
    docs: [
      "Aadhaar card and address proof",
      "Income certificate (current year)",
      "Proof of general category (certificate or affidavit)",
      "Asset details — khatauni/registry/house papers",
      "Affidavit",
      "Photo and mobile number"
    ],
    steps: [
      "Choose 'EWS Certificate' on the e-District portal",
      "Enter the family income and assets correctly",
      "Upload the income certificate and asset papers",
      "Pay the fee and submit",
      "Download the certificate after verification — renew every year"
    ],
    mistakes: [
      "Using a previous year's income certificate — EWS needs the current year",
      "Hiding assets — the certificate can be cancelled"
    ],
    tip: "EWS and OBC/SC/ST reservations are different — get the certificate that matches your situation."
  },
  {
    id: "udid",
    title: "UDID / disability card",
    sub: "One identity card for persons with disabilities",
    kw: "udid disability certificate divyang",
    need: "For people with 40% or more disability — government schemes, pension, rail/bus concessions, reservation and assistive devices.",
    where: [
      "Online: swavlambancard.gov.in",
      "Then attend the medical board at a nearby government hospital"
    ],
    fee: "Free (medical examination or photo costs may apply).",
    time: "30–60 days (after the medical board).",
    docs: [
      "Aadhaar card",
      "Address proof",
      "Passport-size photo",
      "Medical papers — doctor's prescription, test reports, hospital records",
      "Mobile number",
      "Bank account (for benefits)"
    ],
    steps: [
      "Register at swavlambancard.gov.in and fill the application",
      "Upload the photo, Aadhaar and medical papers",
      "Choose the hospital/medical board and take an examination date",
      "The board decides the disability percentage",
      "Download the UDID number and digital card after approval"
    ],
    mistakes: [
      "Old or incomplete medical papers — the board holds the application",
      "Missing the hospital date — a new appointment takes a month"
    ],
    tip: "The UDID number is what every scheme uses — save it on your phone and keep a photocopy."
  }
]);
