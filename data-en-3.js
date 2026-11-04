/* English — part 3: ration & welfare (8) + land (3) + business (4) */

window.SERVICES_EN = (window.SERVICES_EN || []).concat([

  {
    id: "ration-new",
    title: "Ration card — new",
    sub: "Subsidised grain and access to schemes",
    kw: "ration card new pds bpl apl",
    need: "For families without a ration card. It brings subsidised grain, the Ayushman card, scholarships and eligibility for many schemes.",
    where: [
      "Apply online on your state's food department portal (in many states)",
      "Or at the tehsil/block food security office, anganwadi or CSC centre"
    ],
    fee: "Free in most states, or ₹10–₹50.",
    time: "30–60 days (after survey/verification).",
    docs: [
      "Aadhaar cards of all family members",
      "Residence certificate / address proof",
      "Income certificate (for BPL/priority)",
      "A family photo",
      "Old ration card (if any)",
      "Bank passbook",
      "Mobile number"
    ],
    steps: [
      "Get the application from the food department portal or the tehsil",
      "Enter details of every family member (name, age, Aadhaar, income)",
      "Submit documents — keep the application number",
      "The department surveys/visits the home and decides eligibility",
      "Download the e-ration card after approval; the plastic card comes by post or from the office"
    ],
    mistakes: [
      "Missing a family member — adding one later is a separate application",
      "Address differing between Aadhaar and the ration card — units/eligibility get muddled",
      "Holding more than one ration card — both can be cancelled"
    ],
    tip: "Every name on the ration card counts for Ayushman, scholarships and pension — add new members immediately."
  },
  {
    id: "ration-update",
    title: "Changes in the ration card",
    sub: "Add or remove a name, change address or units",
    kw: "ration card update add name remove address",
    need: "After a marriage, a birth or a death, or when the house/address changes.",
    where: [
      "The state food department portal or the tehsil/food security office",
      "In some states the CSC or the local ration dealer gives the form"
    ],
    fee: "Mostly free or ₹10–₹50.",
    time: "15–45 days.",
    docs: [
      "Current ration card (original + copy)",
      "Aadhaar of the member being added",
      "Birth certificate (for a child)",
      "Marriage certificate (for a name added after marriage)",
      "Death certificate (to remove a name)",
      "Proof of the new address (for an address change)"
    ],
    steps: [
      "Get the 'Ration Card Correction' form from the portal or office",
      "State what to change — add, remove, address or category",
      "Submit documents and keep the application number",
      "The card is updated after verification — some states take back the old card",
      "Download the new e-card and check every name"
    ],
    mistakes: [
      "Continuing to draw grain after removing a name — an official irregularity",
      "Not cancelling the old state's card when changing address"
    ],
    tip: "After marriage add the bride to the in-laws' card or remove her from the parents' card — a name in two places causes problems."
  },
  {
    id: "ayushman",
    title: "Ayushman Bharat card",
    sub: "Free treatment up to ₹5 lakh",
    kw: "ayushman bharat pmjay health card free treatment",
    need: "For low-income families — free treatment up to ₹5 lakh a year at government and empanelled private hospitals. Eligibility follows SECC or the state list.",
    where: [
      "Online: beneficiary.nha.gov.in or the PM-JAY app",
      "Or the nearest CSC, Ayushman kendra or hospital counter"
    ],
    fee: "Completely free.",
    time: "15–30 minutes via e-KYC if the name is on the list.",
    docs: [
      "Aadhaar card",
      "Ration card (to check eligibility)",
      "Mobile number",
      "Family members' details"
    ],
    steps: [
      "Go to beneficiary.nha.gov.in or open the PM-JAY app",
      "Choose the state and check 'Am I Eligible' with mobile/Aadhaar",
      "If the name is found, complete e-KYC (OTP)",
      "Download the cards for family members",
      "Show the Ayushman card and Aadhaar when admitted to hospital"
    ],
    mistakes: [
      "Claiming at a hospital when the name is not on the list — refused",
      "Names differing between the ration card and Aadhaar — e-KYC fails"
    ],
    tip: "The card works only when admitted to hospital — OPD and medicines are not covered."
  },
  {
    id: "pension-old",
    title: "Old age pension",
    sub: "A monthly payment for people above 60",
    kw: "old age pension nsap monthly",
    need: "For low-income people above 60. The central NSAP scheme pays a pension and states add their share.",
    where: [
      "Your state's pension portal or the e-District portal",
      "Or the tehsil/block social welfare office"
    ],
    fee: "Free.",
    time: "30–60 days (after eligibility check).",
    docs: [
      "Aadhaar card",
      "Age proof — birth certificate/10th marksheet/Aadhaar",
      "Bank account (linked to Aadhaar and DBT active)",
      "Income certificate",
      "Residence certificate",
      "Passport-size photo",
      "Mobile number"
    ],
    steps: [
      "Fill the 'Old Age Pension' form on the state pension or e-District portal",
      "Upload Aadhaar, age proof, income and bank details",
      "The application goes to the tehsil/social welfare department",
      "After approval the pension arrives directly in the bank (DBT)",
      "A life certificate may be needed every year"
    ],
    mistakes: [
      "Bank account not linked to Aadhaar — no money arrives",
      "Income shown above the limit — the application is cancelled"
    ],
    tip: "Submit a 'life certificate' every year even after the pension starts — otherwise it stops."
  },
  {
    id: "scholarship",
    title: "Scholarship",
    sub: "Government financial help for studies",
    kw: "scholarship nsp financial aid students",
    need: "For SC/ST/OBC/EWS/minority and low-income students — fee support and stipends for school, college and technical courses.",
    where: [
      "Online: scholarships.gov.in (National Scholarship Portal)",
      "Many states have their own scholarship portal too"
    ],
    fee: "Free (no fee to apply).",
    time: "Application window usually July–November; money reaches the bank in 2–6 months.",
    docs: [
      "Aadhaar card",
      "Bank account (linked to Aadhaar, DBT active)",
      "Previous class marksheet",
      "Caste certificate (if applicable)",
      "Income certificate",
      "Bonafide/institution admission proof",
      "Fee receipt",
      "Photo and mobile number"
    ],
    steps: [
      "Register at scholarships.gov.in with mobile OTP (OTR)",
      "Choose your category's scholarship and fill the form",
      "Upload documents and select the institution correctly",
      "The institution (school/college) verifies — remind them",
      "Money reaches your bank after approval; track status online"
    ],
    mistakes: [
      "Bank account not linked to Aadhaar — the scholarship stops",
      "Not getting the institution to verify — the application lapses",
      "Taking two scholarships in one year — not allowed"
    ],
    tip: "Apply before the last date — the portal closes afterwards."
  },
  {
    id: "ujjwala",
    title: "Ujjwala scheme (LPG connection)",
    sub: "A free gas connection for poor families",
    kw: "ujjwala lpg connection free gas",
    need: "For women whose home has no LPG connection and who have a ration card/eligibility. The connection is free (you pay for the cylinder).",
    where: [
      "Online: pmuy.gov.in",
      "Or the form at the nearest LPG distributor (Indane/Bharat Gas/HP Gas)"
    ],
    fee: "Connection, regulator and first receipt are free under the scheme. You pay for the gas cylinder.",
    time: "7–21 days.",
    docs: [
      "Aadhaar card (in the woman's name)",
      "Ration card",
      "Bank account (linked to Aadhaar)",
      "Address proof",
      "Mobile number",
      "Passport-size photo"
    ],
    steps: [
      "Go to pmuy.gov.in or get the form from the nearest gas distributor",
      "Fill Aadhaar, ration card and bank details",
      "The distributor does e-KYC (Aadhaar and OTP)",
      "The connection is issued after eligibility check",
      "Refill the first cylinder — keep the receipt and consumer number"
    ],
    mistakes: [
      "Applying for a home that already has a connection — rejected",
      "No woman's name on the ration card — eligibility fails"
    ],
    tip: "The benefit is in the woman's name — connection, subsidy and receipts all stay in her name."
  },
  {
    id: "eshram",
    title: "e-Shram card",
    sub: "An identity card for unorganised-sector workers",
    kw: "eshram card unorganised worker labour",
    need: "For daily-wage workers, masons, drivers, domestic workers, farm labour and small workers — access to schemes and insurance.",
    where: [
      "Online: eshram.gov.in (CSCs can help too)"
    ],
    fee: "Free.",
    time: "UAN number instantly; card download instantly.",
    docs: [
      "Aadhaar card",
      "Bank account (linked to Aadhaar)",
      "Mobile number (linked to Aadhaar)"
    ],
    steps: [
      "Choose 'Register on e-Shram' at eshram.gov.in",
      "Enter the Aadhaar number and confirm with OTP",
      "Fill name, address, type of work and bank details",
      "Submit — download the UAN number and e-Shram card",
      "Check the name and address on the card and get errors fixed"
    ],
    mistakes: [
      "The mobile linked to Aadhaar is inactive — no OTP",
      "Wrong bank details — scheme money will not arrive"
    ],
    tip: "The card includes accident insurance (up to ₹2 lakh) — carry the number and tell your family."
  },
  {
    id: "bank-account",
    title: "Opening a bank account (Jan Dhan)",
    sub: "To receive government money directly",
    kw: "bank account jan dhan zero balance",
    need: "Every scheme, pension, scholarship, DBT transfer and refund needs a bank account. A Jan Dhan account opens with zero balance.",
    where: [
      "Any bank branch, post office or Bank Mitra (BC) centre",
      "Some banks also offer online/video KYC"
    ],
    fee: "Opening is free. Jan Dhan accounts allow zero balance.",
    time: "The account opens the same day; kit/chequebook in a few days.",
    docs: [
      "Aadhaar card (most important)",
      "Two passport-size photos",
      "Address proof — electricity bill/ration card",
      "PAN card (if any — for interest/tax)",
      "Mobile number"
    ],
    steps: [
      "Go to the nearest branch/BC centre and ask for the Jan Dhan form",
      "Give Aadhaar, photo and address proof — biometric verification is done",
      "Give your mobile number and activate SMS alerts",
      "Collect the passbook and account number — ask for Aadhaar linking (for DBT)",
      "The account becomes fully active after the first deposit"
    ],
    mistakes: [
      "Not linking the account to Aadhaar — government money does not arrive",
      "Giving a wrong mobile number — no OTPs or alerts",
      "Keeping DBT active on more than one account — money gets stuck"
    ],
    tip: "For government money (DBT) get 'Aadhaar seeding' done at the bank — it is one form."
  },

  {
    id: "land-record",
    title: "Land papers (khatauni/7-12 copy)",
    sub: "Getting a copy of your land record",
    kw: "land record khatauni khasra bhulekh 7/12",
    need: "For buying or selling land, loans, bank work, inheritance or disputes — to find the plot number and owner.",
    where: [
      "Your state's land records portal (e.g. bhulekh.up.gov.in for UP, mahabhulekh.maharashtra.gov.in for Maharashtra)",
      "Or the tehsil/lekhpal (patwari) office"
    ],
    fee: "₹10–₹50 per copy (state-dependent); online downloads are free in many places.",
    time: "Online instantly; 2–7 days from the office.",
    docs: [
      "Khasra/khata number or the farmer's name",
      "Village/tehsil/district details",
      "Aadhaar card (if collecting a copy from the office)",
      "An application (if going to the office)",
      "Old khatauni copy (if any)"
    ],
    steps: [
      "Open the land records portal and choose district → tehsil → village",
      "Search by plot number or name",
      "Read the khata/khatauni — owner, area and crop details",
      "Click download — a PDF copy is saved",
      "For a certified copy, apply at the tehsil and pay the fee"
    ],
    mistakes: [
      "Treating an old copy as current — the record changes after mutation",
      "Entering a wrong plot number — someone else's land appears"
    ],
    tip: "Before buying, check the owner's name, area and any bank loan on the land in the khatauni — this is the most important paper."
  },
  {
    id: "registry",
    title: "Sale deed / property registration",
    sub: "Registering a purchase legally",
    kw: "registry sale deed stamp duty sub registrar",
    need: "When buying or selling land, a house or a flat. Legal ownership begins only after registration; without it there is no loan and no mutation.",
    where: [
      "The district sub-registrar's office (SRO)",
      "Stamp duty online (SHCIL/e-stamp) or from a bank; appointments are online in many states"
    ],
    fee: "Stamp duty 5–8% (state-dependent) + about 1% registration fee + lawyer/writer charges. Many states offer a rebate for women buyers.",
    time: "7–30 days (from paying stamp duty to getting the copy).",
    docs: [
      "The original deed — sale deed/inheritance/gift deed",
      "Aadhaar, PAN and photo of both parties",
      "Two witnesses — their Aadhaar",
      "A recent khatauni/khasra copy",
      "The previous registry/chain deed",
      "Tax receipt and NOC (where applicable)",
      "Stamp duty receipt",
      "Cheque/DD details"
    ],
    steps: [
      "Have the sale deed prepared by a lawyer/writer — names, land details and amount must be exact",
      "Pay stamp duty (e-stamp/bank) and prepare the registration fee challan",
      "Book a slot at the SRO and attend with both parties + 2 witnesses",
      "Biometrics (photo/fingerprints) and signatures are taken; documents are scanned",
      "You get a registration number — collect the copy after a few days",
      "Then apply at the tehsil for mutation (name transfer)"
    ],
    mistakes: [
      "Not doing mutation after registration — the government record keeps the old owner's name",
      "Registering without checking a bank loan or NOC on the land",
      "Not bringing witnesses or their ID — registration cannot happen that day"
    ],
    tip: "Get a 30-year title check before buying — it prevents future disputes. Always keep two copies of the deed."
  },
  {
    id: "mutation",
    title: "Mutation / name transfer",
    sub: "Putting the land in your name in the government record",
    kw: "mutation dakhil kharij name transfer land",
    need: "When you buy land, inherit it or receive it as a gift — to change the name in the tehsil record (khatauni).",
    where: [
      "The concerned tehsil/naib tehsildar office",
      "Online on the bhulekh/e-District portal in many states"
    ],
    fee: "₹10–₹100 (nominal; state-dependent).",
    time: "30–90 days (objection period and verification).",
    docs: [
      "Copy of the registry/sale deed",
      "A recent khatauni/khasra copy",
      "Aadhaar card",
      "Death certificate + heir certificate (for inheritance)",
      "Affidavit (in some states)",
      "NOC/consent of the previous owner (where applicable)"
    ],
    steps: [
      "Fill the 'Mutation' application at the tehsil or on the portal",
      "Submit the registry, khatauni and identity papers",
      "The office posts a notice in the village (time for objections)",
      "The lekhpal inspects and reports",
      "If there is no objection the name is entered — collect the new khatauni"
    ],
    mistakes: [
      "Doing mutation years after registration — the fine and scrutiny grow",
      "Not replying to an objection — the application can be rejected"
    ],
    tip: "Complete mutation within 1–2 months of the registry and check your name in the new khatauni."
  },

  {
    id: "udyam",
    title: "Udyam (MSME) registration",
    sub: "Official registration for a small business",
    kw: "udyam msme registration small business",
    need: "For a small shop, factory, service or online business — needed for schemes, loans, subsidies and tenders.",
    where: [
      "Online: udyamregistration.gov.in",
      "CSCs and district industries offices can help"
    ],
    fee: "Completely free.",
    time: "10–30 minutes to download the certificate.",
    docs: [
      "Aadhaar (owner/partners)",
      "PAN card",
      "Bank account details",
      "Shop/business address and rent agreement",
      "Type of business, investment and yearly turnover",
      "Mobile number"
    ],
    steps: [
      "Open udyamregistration.gov.in and choose 'New Entrepreneur'",
      "Verify identity with Aadhaar and OTP",
      "Enter the business name, type (micro/small), address and investment",
      "Enter turnover and number of employees",
      "Submit — download the Udyam certificate (save the Udyam number)"
    ],
    mistakes: [
      "Showing a very low or wrong turnover — causes loan problems later",
      "Registering more than one Udyam for the same business"
    ],
    tip: "Update the Udyam certificate every year — banks and schemes ask for this number."
  },
  {
    id: "fssai-basic",
    title: "FSSAI basic registration",
    sub: "For a small food business",
    kw: "fssai basic registration food licence",
    need: "For a small shop, tiffin service, bakery, tea/snacks, canteen or online food business with turnover below ₹12 lakh a year.",
    where: [
      "Online: foscos.fssai.gov.in",
      "CSC or the food safety office can help"
    ],
    fee: "Basic registration ₹100 a year. State licence ₹2,000–₹5,000, central licence ₹7,500 (above ₹20 lakh turnover).",
    time: "7–15 days (basic registration).",
    docs: [
      "Aadhaar card (owner)",
      "Passport-size photo",
      "Shop address and rent agreement/ownership",
      "Bank account details",
      "List of food products",
      "Mobile number and email"
    ],
    steps: [
      "Sign up at foscos.fssai.gov.in and choose 'Apply for Registration'",
      "Choose the type (Basic/State) according to turnover",
      "Fill shop details and product list, upload papers",
      "Pay ₹100",
      "Download the licence after approval and display it at the shop"
    ],
    mistakes: [
      "Taking a licence type that does not match turnover — a fine may follow",
      "Shop address not matching the rent agreement — the application stalls"
    ],
    tip: "The licence has a 14-digit number — display it outside the shop; inspectors check with it."
  },
  {
    id: "gst",
    title: "GST registration",
    sub: "For a business above the turnover limit",
    kw: "gst registration gstin tax",
    need: "For sellers of goods above ₹40 lakh a year and services above ₹20 lakh (lower in special states). Sellers on e-commerce may need it from the start.",
    where: [
      "Online: gst.gov.in → Services → Registration",
      "Or the nearest GST service centre / CA"
    ],
    fee: "Registration is free (a CA/agent fee may apply).",
    time: "7–15 days (after verification).",
    docs: [
      "PAN card (business/owner)",
      "Aadhaar card",
      "Shop/office address — electricity bill/rent agreement",
      "Bank statement/cancelled cheque",
      "Passport-size photo",
      "A photo of the shop/office",
      "Mobile and email (linked to Aadhaar)",
      "Partnership deed/COI for companies"
    ],
    steps: [
      "Choose New Registration on gst.gov.in and fill PART A (TRN)",
      "Get the tracking number (TRN) via mobile OTP",
      "Fill PART B with business details, address and papers",
      "Complete verification via Aadhaar authentication (OTP) or office photo",
      "Download the certificate once GSTIN is issued and file returns monthly/quarterly"
    ],
    mistakes: [
      "Registering in a hurry below the threshold — you will have to file returns every month",
      "Giving wrong address proof — verification fails",
      "Not filing returns — late fees and cancellation risk"
    ],
    tip: "Before taking GST, ask your CA about the threshold and returns — the composition scheme is cheaper for small businesses."
  },
  {
    id: "shop-establishment",
    title: "Shop & Establishment licence",
    sub: "Registration for shop employees",
    kw: "shop establishment gumasta licence shop",
    need: "When you employ people in a shop, office, restaurant or small business. The labour department registration is required to run the shop.",
    where: [
      "Your state's labour department portal",
      "Or the local municipal/labour office"
    ],
    fee: "₹500–₹2,000 (state, number of employees and type of shop).",
    time: "7–21 days.",
    docs: [
      "Aadhaar and PAN card",
      "Shop address and rent agreement/ownership",
      "Business name and type",
      "Employee list (name, address, salary)",
      "Photo",
      "Electricity bill/registry",
      "Udyam certificate (if any)"
    ],
    steps: [
      "Fill the registration form on the labour department portal",
      "Enter shop, owner and employee details",
      "Upload papers and pay the fee",
      "The registration certificate (gumasta) is issued after verification",
      "Display it in the shop and update it when employees join"
    ],
    mistakes: [
      "Employing staff without registration — a fine during inspection",
      "Not updating the registration when the shop address changes"
    ],
    tip: "This registration must be renewed periodically — write the renewal date in your diary."
  }
]);
