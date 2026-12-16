export type Language = "en" | "ml";

export interface BilingualText {
  en: string;
  ml: string;
}

export interface BilingualList {
  en: string[];
  ml: string[];
}

export interface ServiceOption {
  id: string;
  title: BilingualText;
  purpose: BilingualText;
  outcomes: BilingualList;
  requiredDocs: BilingualList;
}

export interface ServiceCategory {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  options: ServiceOption[];
}

export interface ReviewItem {
  id: string;
  name: string;
  location: BilingualText;
  serviceUsed: BilingualText;
  rating: number;
  comment: BilingualText;
  date: string;
  isUserSubmitted?: boolean;
}

export interface StaffMember {
  name: BilingualText;
  role: BilingualText;
  focus: BilingualText;
}

export const HERO_IMAGE = "/assets/aistudio/IMG_6409_da32af68.png";
export const ABOUT_TEAM_IMAGE = "/assets/aistudio/IMG_6410_2215fc7f.png";
export const EXPAT_SUPPORT_IMAGE = "/assets/aistudio/IMG_6411_89bf7cc9.png";

export const UI_COPY = {
  nav: {
    home: { en: "Home", ml: "ഹോം" },
    about: { en: "About Us", ml: "ഞങ്ങളെക്കുറിച്ച്" },
    services: { en: "Services", ml: "സേവനങ്ങൾ" },
    contact: { en: "Contact", ml: "ബന്ധപ്പെടുക" },
    menuTitle: { en: "Menu", ml: "മെനു" },
    callSoonTitle: { en: "Phone line updating soon", ml: "ഫോൺ നമ്പർ ഉടൻ ലഭ്യമാകും" },
    callSoonDesc: {
      en: "Direct calling is currently turned off because our official phone number is not yet active. Once updated, tapping this icon will place a call automatically. Please reach us by email or Instagram for now.",
      ml: "നിലവിൽ ഔദ്യോഗിക ഫോൺ നമ്പർ ചേർക്കാത്തതിനാൽ ഓട്ടോമാറ്റിക് കാളിംഗ് സൗകര്യം തൽക്കാലം ഓൺ ചെയ്തിട്ടില്ല. നമ്പർ അപ്ഡേറ്റ് ചെയ്യുന്ന മുറയ്ക്ക് ഈ ചിഹ്നത്തിൽ തൊട്ടാൽ നേരിട്ട് കോൾ പോകുന്നതാണ്. ഇപ്പോൾ ഇമെയിൽ വഴിയോ ഇൻസ്റ്റഗ്രാം വഴിയോ ബന്ധപ്പെടാവുന്നതാണ്.",
    },
    callNowLabel: { en: "Call Now", ml: "ഇപ്പോൾ വിളിക്കുക" },
    close: { en: "Close", ml: "അടയ്ക്കുക" },
  },
  hero: {
    regions: {
      en: "Kerala · UAE · Saudi Arabia · Oman · Qatar · Europe",
      ml: "കേരളം · യു.എ.ഇ · സൗദി അറേബ്യ · ഒമാൻ · ഖത്തർ · യൂറോപ്പ്",
    },
    headline: {
      en: "Kerala paperwork handled online, wherever you live.",
      ml: "നാട്ടിലെ ഏത് പേപ്പർ വർക്കും എവിടെയിരുന്നും വിശ്വസ്തതയോടെ ചെയ്തുതീർക്കാം.",
    },
    subtext: {
      en: "Whether you live in Kerala or work abroad in Saudi Arabia, Oman, Qatar, the UAE, or Europe, Globex updates coordinates your K-Smart, e-District, land, building, and personal documentation cleanly from home.",
      ml: "നിങ്ങൾ കേരളത്തിൽ താമസിക്കുന്നവരോ സൗദി, ഒമാൻ, ഖത്തർ, യു.എ.ഇ, യൂറോപ്പ് തുടങ്ങിയ രാജ്യങ്ങളിൽ ജോലി ചെയ്യുന്ന പ്രവാസികളോ ആകട്ടെ — കെ-സ്മാർട്ട്, ഇ-ഡിസ്ട്രിക്റ്റ്, ഭൂമി, കെട്ടിടം, മറ്റ് ഔദ്യോഗിക രേഖകൾ എന്നിവയ്ക്കായി നാട്ടിലേക്ക് വരേണ്ടതില്ല. ഞങ്ങളുടെ ടീം അത് കൃത്യമായി ചെയ്തുതരും.",
    },
    ctaPrimary: { en: "Explore Services", ml: "സേവനങ്ങൾ കാണുക" },
    ctaSecondary: { en: "Send an Inquiry", ml: "ബന്ധപ്പെടുക" },
    imageCaption: {
      en: "Globex Document Solutions — dedicated coordination center for Kerala & NRI services",
      ml: "ഗ്ലോബക്സ് ഡോക്യുമെന്റ് സൊല്യൂഷൻസ് — കേരളത്തിനും പ്രവാസികൾക്കുമുള്ള സേവന കേന്ദ്രം",
    },
  },
  stats: [
    {
      value: "1,450+",
      label: { en: "People Who Trust Us", ml: "ഞങ്ങളെ വിശ്വസിക്കുന്നവർ" },
      note: { en: "Across Kerala, GCC & Europe", ml: "കേരളത്തിലും വിദേശത്തുമായി" },
    },
    {
      value: "12",
      label: { en: "Dedicated Staff Members", ml: "പരിചയസമ്പന്നരായ സ്റ്റാഫ്" },
      note: { en: "Documentation & portal specialists", ml: "പോർട്ടൽ & ഡോക്യുമെന്റ് വിദഗ്ധർ" },
    },
    {
      value: "8+",
      label: { en: "Countries Coordinated", ml: "രാജ്യങ്ങളിലെ സേവനം" },
      note: { en: "GCC & European NRI desks", ml: "ജി.സി.സി & യൂറോപ്പ് പിന്തുണ" },
    },
    {
      value: "100%",
      label: { en: "Remote Online Filing", ml: "സമ്പൂർണ്ണ ഓൺലൈൻ സേവനം" },
      note: { en: "Clear updates from start to finish", ml: "ഓരോ ഘട്ടത്തിലും കൃത്യമായ അപ്ഡേറ്റുകൾ" },
    },
  ],
  about: {
    eyebrow: { en: "About Us", ml: "ഞങ്ങളെക്കുറിച്ച്" },
    heading: {
      en: "One reliable Kerala team bridging home and abroad.",
      ml: "പ്രവാസികൾക്കും നാട്ടുകാർക്കും ഒരുപോലെ ആശ്രയിക്കാവുന്ന ടീം.",
    },
    body1: {
      en: "Many people living across the Gulf and Europe struggle to complete routine Kerala municipality, panchayat, village office, and personal paperwork without taking leave or asking relatives to stand in queues. Even residents within Kerala often lose days navigating multiple portals.",
      ml: "സൗദി, ഒമാൻ, ഖത്തർ, യു.എ.ഇ, യൂറോപ്പ് എന്നിവിടങ്ങളിൽ ജോലി ചെയ്യുന്ന പ്രവാസികൾക്ക് നാട്ടിലെ വില്ലേജ് ഓഫീസ്, പഞ്ചായത്ത്, മുൻസിപ്പാലിറ്റി കാര്യങ്ങൾ നേരിട്ട് വന്ന് ചെയ്യാൻ പ്രയാസമാണ്. നാട്ടിലുള്ളവർക്കും വിവിധ പോർട്ടലുകൾ വഴി രേഖകൾ ശരിയാക്കാൻ സമയനഷ്ടമുണ്ടാകുന്നു.",
    },
    body2: {
      en: "Globex updates solves this with a straightforward promise: share your requirements online from anywhere, and our trained team in Kerala prepares the forms, verifies supporting records, submits applications on official portals, and tracks every stage until your certificate or approval is ready.",
      ml: "ഇതിനൊരു ലളിതമായ പരിഹാരമാണ് ഗ്ലോബക്സ് അപ്ഡേറ്റ്സ് (Globex updates). നിങ്ങൾ ലോകത്തിന്റെ ഏത് കോണിലായിരുന്നാലും ഞങ്ങളുമായി ബന്ധപ്പെട്ടാൽ മതി. രേഖകളുടെ പരിശോധന മുതൽ അപേക്ഷ സമർപ്പണവും തുടർനടപടികളും വരെ ഞങ്ങളുടെ ടീം സുതാര്യമായി പൂർത്തിയാക്കി തരും.",
    },
    teamTitle: { en: "Our Staff & Coordination Desk", ml: "ഞങ്ങളുടെ സ്റ്റാഫും പ്രവർത്തന രീതിയും" },
    teamSubtitle: {
      en: "Structured teams for civic portals, land records, and personal ID paperwork.",
      ml: "ഓരോ വിഭാഗത്തിനും പ്രത്യേകം പരിശീലനം ലഭിച്ച സ്റ്റാഫ് അംഗങ്ങൾ.",
    },
    howTitle: { en: "How Our Team Works", ml: "ഞങ്ങൾ പ്രവർത്തിക്കുന്ന രീതി" },
    howSteps: [
      {
        title: { en: "01. Share Your Requirement", ml: "01. ആവശ്യം അറിയിക്കുക" },
        desc: {
          en: "Message us via email or Instagram with the certificate or application you need, whether from Kerala, GCC, or Europe.",
          ml: "നിങ്ങൾക്ക് ആവശ്യമുള്ള സേവനം ഏതാണെന്ന് ഇമെയിൽ വഴിയോ ഇൻസ്റ്റഗ്രാം വഴിയോ ഞങ്ങളെ അറിയിക്കുക.",
        },
      },
      {
        title: { en: "02. Document Check & Filing", ml: "02. രേഖ പരിശോധനയും അപേക്ഷയും" },
        desc: {
          en: "Our staff reviews scanned copies, prevents avoidable rejections, and submits accurately on K-Smart, e-District, or central portals.",
          ml: "രേഖകളിലെ തെറ്റുകൾ നേരത്തെ പരിശോധിച്ച് കെ-സ്മാർട്ട്, ഇ-ഡിസ്ട്രിക്റ്റ് തുടങ്ങിയ പോർട്ടലുകളിൽ കൃത്യമായി അപേക്ഷ നൽകുന്നു.",
        },
      },
      {
        title: { en: "03. Tracking & Digital Delivery", ml: "03. തുടർനടപടിയും ഡെലിവറിയും" },
        desc: {
          en: "We monitor status updates, handle follow-ups with offices when needed, and deliver verified digital documents directly to you.",
          ml: "അപേക്ഷയുടെ ഓരോ ഘട്ടവും നിരീക്ഷിച്ച് സർട്ടിഫിക്കറ്റുകൾ തയ്യാറാകുമ്പോൾ തന്നെ നിങ്ങൾക്ക് സുരക്ഷിതമായി കൈമാറുന്നു.",
        },
      },
    ],
    logoSlotNote: {
      en: "Globex Document Solutions · Your Documents, Our Priority",
      ml: "Globex Document Solutions · നിങ്ങളുടെ രേഖകൾ, ഞങ്ങളുടെ മുൻഗണന",
    },
  },
  services: {
    eyebrow: { en: "Services", ml: "സേവനങ്ങൾ" },
    heading: {
      en: "Select a service to view its purpose and required documents.",
      ml: "സേവനത്തിന്റെ ഉദ്ദേശവും ആവശ്യമായ രേഖകളും കാണാൻ ഓപ്ഷനിൽ തൊടുക.",
    },
    subtitle: {
      en: "Choose any main category below and tap an option to see what the certificate helps you achieve and the exact documents needed.",
      ml: "താഴെയുള്ള ഓരോ പ്രധാന വിഭാഗത്തിന് കീഴിലുമുള്ള സേവനങ്ങളിൽ തൊട്ടാൽ, അതുകൊണ്ടുള്ള പ്രയോജനവും ആവശ്യമായ രേഖകളും കാണാവുന്നതാണ്.",
    },
    allFilter: { en: "All Categories", ml: "എല്ലാ വിഭാഗങ്ങളും" },
    purposeTitle: { en: "Purpose & What It Enables", ml: "ഉദ്ദേശവും പ്രയോജനവും" },
    outcomesTitle: { en: "Where It Helps", ml: "പ്രധാന ആവശ്യങ്ങൾ" },
    docsTitle: { en: "Required Documents", ml: "ആവശ്യമായ രേഖകൾ" },
    inquireAction: { en: "Apply / Inquire via Email", ml: "അപേക്ഷിക്കാൻ ഇമെയിൽ അയക്കുക" },
    tapHint: {
      en: "Tap any item to view purpose & required documents",
      ml: "ഉദ്ദേശവും രേഖകളും കാണാൻ തൊടുക",
    },
  },
  reviewsSection: {
    eyebrow: { en: "Client Reviews", ml: "ഉപഭോക്താക്കളുടെ അഭിപ്രായങ്ങൾ" },
    heading: {
      en: "Trusted by families in Kerala and NRIs across GCC & Europe.",
      ml: "കേരളത്തിലെയും വിദേശത്തെയും പ്രവാസികളുടെ വിശ്വാസം നേടിയ സേവനം.",
    },
    averageLabel: { en: "Average Client Rating", ml: "ശരാശരി റേറ്റിംഗ്" },
  },
  contact: {
    eyebrow: { en: "Contact & Reviews", ml: "ബന്ധപ്പെടുക & അഭിപ്രായങ്ങൾ" },
    heading: {
      en: "Reach Globex updates or share your experience.",
      ml: "ഞങ്ങളുമായി ബന്ധപ്പെടാനും നിങ്ങളുടെ അഭിപ്രായം രേഖപ്പെടുത്താനും.",
    },
    subtitle: {
      en: "Contact us anytime from Kerala, Saudi Arabia, Oman, Qatar, UAE, or Europe. Active channels are listed first; upcoming social & phone slots will activate as soon as details are added.",
      ml: "കേരളത്തിൽ നിന്നോ ഗൾഫ്, യൂറോപ്പ് രാജ്യങ്ങളിൽ നിന്നോ എപ്പോൾ വേണമെങ്കിലും ബന്ധപ്പെടാം. ഫോൺ നമ്പറും മറ്റ് സോഷ്യൽ മീഡിയ പേജുകളും ഉടൻ ആക്ടീവ് ആക്കുന്നതാണ്.",
    },
    channelsTitle: { en: "Direct Channels", ml: "ബന്ധപ്പെടാനുള്ള മാർഗ്ഗങ്ങൾ" },
    activeLabel: { en: "Active", ml: "ലഭ്യമാണ്" },
    pendingLabel: { en: "Coming soon (blank slot)", ml: "ഉടൻ വരുന്നു" },
    copyEmail: { en: "Copy", ml: "കോപ്പി" },
    copiedEmail: { en: "Copied", ml: "കോപ്പി ചെയ്തു" },
    emailLabel: { en: "Email", ml: "ഇമെയിൽ" },
    instagramLabel: { en: "Instagram", ml: "ഇൻസ്റ്റഗ്രാം" },
    phoneLabel: { en: "Phone Number", ml: "ഫോൺ നമ്പർ" },
    facebookLabel: { en: "Facebook", ml: "ഫേസ്ബുക്ക്" },
    twitterLabel: { en: "Twitter / X", ml: "ട്വിറ്റർ / X" },
    yahooLabel: { en: "Yahoo Mail", ml: "യാഹൂ മെയിൽ" },
    reviewFormTitle: { en: "Leave a Review & Comment", ml: "റിവ്യൂ & കമന്റ് രേഖപ്പെടുത്തുക" },
    reviewFormSubtitle: {
      en: "Worked with our team? Rate our service and share a comment for others.",
      ml: "ഞങ്ങളുടെ സേവനം ഉപയോഗിച്ചവരാണെങ്കിൽ നിങ്ങളുടെ അഭിപ്രായവും സ്റ്റാർ റേറ്റിംഗും ഇവിടെ നൽകാം.",
    },
    namePlaceholder: { en: "Your name", ml: "നിങ്ങളുടെ പേര്" },
    locationPlaceholder: { en: "City / Country (e.g., Dubai, Kochi, London)", ml: "സ്ഥലം / രാജ്യം (ഉദാ: ദുബായ്, കൊച്ചി, ലണ്ടൻ)" },
    servicePlaceholder: { en: "Service used (e.g., K-Smart, Kudikkadam, PAN)", ml: "ഉപയോഗിച്ച സേവനം (ഉദാ: കെ-സ്മാർട്ട്, കുടിക്കടം)" },
    commentPlaceholder: { en: "Write your review or comment here...", ml: "നിങ്ങളുടെ അഭിപ്രായം ഇവിടെ എഴുതുക..." },
    ratingLabel: { en: "Your Rating", ml: "നിങ്ങളുടെ റേറ്റിംഗ്" },
    submitReview: { en: "Post Review", ml: "റിവ്യൂ സമർപ്പിക്കുക" },
    reviewSuccess: {
      en: "Thank you! Your review has been added.",
      ml: "നന്ദി! നിങ്ങളുടെ അഭിപ്രായം വിജയകരമായി ചേർത്തിരിക്കുന്നു.",
    },
    reviewError: {
      en: "Please enter your name and comment before submitting.",
      ml: "ദയവായി നിങ്ങളുടെ പേരും അഭിപ്രായവും നൽകുക.",
    },
  },
  footer: {
    note: {
      en: "Serving Kerala residents and Malayali expatriates across Saudi Arabia, Oman, Qatar, UAE, and Europe.",
      ml: "കേരളത്തിലുള്ളവർക്കും സൗദി, ഒമാൻ, ഖത്തർ, യു.എ.ഇ, യൂറോപ്പ് എന്നിവിടങ്ങളിലെ പ്രവാസികൾക്കുമുള്ള വിശ്വസ്ത സേവനം.",
    },
  },
};

export const STAFF_MEMBERS: StaffMember[] = [
  {
    name: { en: "K-Smart & Local Body Desk", ml: "കെ-സ്മാർട്ട് & തദ്ദേശ സ്വയംഭരണ വിഭാഗം" },
    role: { en: "4 Specialists", ml: "4 വിദഗ്ധർ" },
    focus: {
      en: "Municipality & Panchayat building permits, property tax, birth/death/marriage records, and D&O trade licenses.",
      ml: "മുൻസിപ്പാലിറ്റി, പഞ്ചായത്ത് ബിൽഡിംഗ് പെർമിറ്റുകൾ, നികുതി, ജനന-മരണ-വിവാഹ സർട്ടിഫിക്കറ്റുകൾ, കട ലൈസൻസുകൾ.",
    },
  },
  {
    name: { en: "Revenue, Land & e-District Desk", ml: "റവന്യൂ, ഭൂമി & ഇ-ഡിസ്ട്രിക്റ്റ് വിഭാഗം" },
    role: { en: "4 Specialists", ml: "4 വിദഗ്ധർ" },
    focus: {
      en: "Encumbrance certificates (Kudikkadam), village office land tax, mutation (Pokkuvaravu), possession & income certificates.",
      ml: "കുടിക്കടം (EC), വില്ലേജ് ഓഫീസ് ഭൂനികുതി, പോക്കുവരവ്, കൈവശാവകാശ-വരുമാന-ജാതി സർട്ടിഫിക്കറ്റുകൾ.",
    },
  },
  {
    name: { en: "NRI, Passport & Banking Desk", ml: "പ്രവാസി, പാസ്‌പോർട്ട് & ബാങ്ക് വിഭാഗം" },
    role: { en: "4 Specialists", ml: "4 വിദഗ്ധർ" },
    focus: {
      en: "Passport, PAN, Aadhaar, bank KYC documentation, NORKA registration, and overseas coordination across GCC & Europe.",
      ml: "പാസ്‌പോർട്ട്, പാൻ കാർഡ്, ആധാർ, ബാങ്ക് കെ.വൈ.സി, നോർക്ക രജിസ്ട്രേഷൻ, പ്രവാസി ഡോക്യുമെന്റ് സഹായം.",
    },
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "edistrict",
    title: {
      en: "e-District Kerala",
      ml: "ഇ-ഡിസ്ട്രിക്റ്റ് (e-District)",
    },
    subtitle: {
      en: "Official Taluk & Village Office revenue certificates issued online.",
      ml: "വില്ലേജ് ഓഫീസ്, താലൂക്ക് ഓഫീസ് വഴിയുള്ള പ്രധാന സർട്ടിഫിക്കറ്റുകൾ.",
    },
    options: [
      {
        id: "ed-income",
        title: { en: "Income Certificate", ml: "വരുമാന സർട്ടിഫിക്കറ്റ് (Income)" },
        purpose: {
          en: "Certifies the total annual income of a family from all sources, issued by the Village Officer for official verification.",
          ml: "ഒരു കുടുംബത്തിന്റെ വാർഷിക വരുമാനം ഔദ്യോഗികമായി സാക്ഷ്യപ്പെടുത്തുന്ന സർട്ടിഫിക്കറ്റാണിത്.",
        },
        outcomes: {
          en: [
            "Applying for school/college scholarships and educational fee concessions",
            "Availing government welfare schemes, medical aid, and housing grants",
            "Priority ration card, pension, or subsidized loan eligibility checks",
          ],
          ml: [
            "സ്കൂൾ/കോളേജ് സ്കോളർഷിപ്പുകൾക്കും ഫീസ് ആനുകൂല്യങ്ങൾക്കും അപേക്ഷിക്കാൻ",
            "സർക്കാർ ക്ഷേമപദ്ധതികൾ, ചികിത്സാ സഹായം, ഭവന പദ്ധതികൾ എന്നിവ ലഭിക്കാൻ",
            "റേഷൻ കാർഡ് ആനുകൂല്യങ്ങൾക്കും സബ്സിഡി ലോണുകൾക്കും",
          ],
        },
        requiredDocs: {
          en: [
            "Aadhaar Card of applicant & earning family members",
            "Ration Card copy",
            "Latest Land Tax receipt (Nikuthi receipt)",
            "Salary certificate / Pension book / Self-declaration of income",
          ],
          ml: [
            "അപേക്ഷകന്റെയും കുടുംബാംഗങ്ങളുടെയും ആധാർ കാർഡ്",
            "റേഷൻ കാർഡിന്റെ പകർപ്പ്",
            "നിലവിലെ ഭൂനികുതി രസീത്",
            "ശമ്പള സർട്ടിഫിക്കറ്റ് / പെൻഷൻ ബുക്ക് / വരുമാന സത്യവാങ്മൂലം",
          ],
        },
      },
      {
        id: "ed-legal-heir",
        title: { en: "Legal Heirship Certificate", ml: "അവകാശ സർട്ടിഫിക്കറ്റ് (Legal Heir)" },
        purpose: {
          en: "Officially establishes the lawful surviving heirs of a deceased person after Gazette notification and Taluk verification.",
          ml: "മരണപ്പെട്ട വ്യക്തിയുടെ നിയമാനുസൃതമായ അവകാശികളെ ഔദ്യോഗികമായി സ്ഥിരീകരിക്കുന്ന രേഖയാണിത്.",
        },
        outcomes: {
          en: [
            "Claiming bank deposits, fixed deposits, insurance, and PF amounts",
            "Transferring deceased person's property, land, or vehicle ownership",
            "Family pension claims and compassionate employment applications",
          ],
          ml: [
            "മരണപ്പെട്ടയാളുടെ ബാങ്ക് നിക്ഷേപങ്ങൾ, ഇൻഷുറൻസ്, പി.എഫ് എന്നിവ കൈപ്പറ്റാൻ",
            "വസ്തുവകകൾ, വീട്, വാഹനം എന്നിവ അവകാശികളുടെ പേരിലേക്ക് മാറ്റാൻ",
            "ഫാമിലി പെൻഷൻ, ആശ്രിത നിയമന അപേക്ഷകൾ എന്നിവയ്ക്കായി",
          ],
        },
        requiredDocs: {
          en: [
            "Death Certificate of the deceased",
            "Ration Card & Aadhaar Cards of all legal heirs",
            "Birth certificates / SSLC books to prove relationship",
            "Affidavit / Gazette publication details & witness details",
          ],
          ml: [
            "മരണ സർട്ടിഫിക്കറ്റ്",
            "റേഷൻ കാർഡ് & എല്ലാ അവകാശികളുടെയും ആധാർ കാർഡുകൾ",
            "ബന്ധം തെളിയിക്കുന്ന ജനന സർട്ടിഫിക്കറ്റ് / എസ്.എസ്.എൽ.സി ബുക്ക്",
            "അവകാശികളുടെ സത്യവാങ്മൂലം & സാക്ഷികളുടെ വിവരങ്ങൾ",
          ],
        },
      },
      {
        id: "ed-ncl",
        title: { en: "Non-Creamy Layer Certificate", ml: "നോൺ-ക്രീമി ലെയർ സർട്ടിഫിക്കറ്റ്" },
        purpose: {
          en: "Verifies that an applicant belonging to OBC / SEBC falls within the government income threshold for reservation benefits.",
          ml: "ഒ.ബി.സി / എസ്.ഇ.ബി.സി വിഭാഗത്തിലുള്ളവർക്ക് സംവരണ ആനുകൂല്യങ്ങൾക്ക് അർഹതയുണ്ടെന്ന് തെളിയിക്കുന്ന രേഖയാണിത്.",
        },
        outcomes: {
          en: [
            "Central & State government job reservations (PSC, UPSC, SSC)",
            "Seat reservation and fee benefits in professional & higher education admissions",
            "Eligibility for minority/OBC scholarships and competitive exams",
          ],
          ml: [
            "കേന്ദ്ര-സംസ്ഥാന സർക്കാർ ജോലികളിൽ (PSC, UPSC) സംവരണം ലഭിക്കാൻ",
            "ഉന്നത വിദ്യാഭ്യാസ പ്രവേശനത്തിനും പ്രൊഫഷണൽ കോഴ്സ് അഡ്മിഷനും",
            "വിദ്യാഭ്യാസ സ്കോളർഷിപ്പുകൾക്കും മത്സര പരീക്ഷകൾക്കും",
          ],
        },
        requiredDocs: {
          en: [
            "Applicant's Aadhaar Card & SSLC / School certificate showing caste",
            "Ration Card & Income Certificate / Parents' salary details",
            "Parents' caste proof or prior community certificate",
            "Land Tax receipt of family property",
          ],
          ml: [
            "അപേക്ഷകന്റെ ആധാർ കാർഡ് & ജാതി രേഖപ്പെടുത്തിയ എസ്.എസ്.എൽ.സി/സ്കൂൾ സർട്ടിഫിക്കറ്റ്",
            "റേഷൻ കാർഡ് & മാതാപിതാക്കളുടെ വരുമാന വിവരങ്ങൾ",
            "മാതാപിതാക്കളുടെ ജാതി തെളിയിക്കുന്ന രേഖ",
            "കുടുംബ സ്വത്തിന്റെ ഭൂനികുതി രസീത്",
          ],
        },
      },
      {
        id: "ed-caste",
        title: { en: "Caste & Community Certificate", ml: "ജാതി / കമ്മ്യൂണിറ്റി സർട്ടിഫിക്കറ്റ്" },
        purpose: {
          en: "Confirms an individual's caste or community identity for statutory records, education, and employment verification.",
          ml: "വിദ്യാഭ്യാസത്തിനും ജോലിക്കും ഔദ്യോഗിക ആവശ്യങ്ങൾക്കുമായി ഒരാളുടെ ജാതി/സമുദായം സാക്ഷ്യപ്പെടുത്തുന്ന രേഖ.",
        },
        outcomes: {
          en: [
            "School/college admission and SC/ST/OBC reservation validation",
            "PSC, central job applications, and scholarship verification",
            "Inter-caste or community welfare board benefits",
          ],
          ml: [
            "സ്കൂൾ-കോളേജ് അഡ്മിഷനുകൾക്കും സംവരണ പരിശോധനയ്ക്കും",
            "പി.എസ്.സി, കേന്ദ്ര ജോലി അപേക്ഷകൾ, സ്കോളർഷിപ്പുകൾ എന്നിവയ്ക്ക്",
            "വിവിധ ക്ഷേമ ബോർഡ് ആനുകൂല്യങ്ങൾ ലഭിക്കാൻ",
          ],
        },
        requiredDocs: {
          en: [
            "SSLC / School Admission Extract showing caste",
            "Aadhaar Card & Ration Card",
            "Parents' school/caste proof",
          ],
          ml: [
            "ജാതി രേഖപ്പെടുത്തിയ എസ്.എസ്.എൽ.സി / സ്കൂൾ അഡ്മിഷൻ രേഖ",
            "ആധാർ കാർഡ് & റേഷൻ കാർഡ്",
            "മാതാപിതാക്കളുടെ ജാതി തെളിയിക്കുന്ന രേഖ",
          ],
        },
      },
      {
        id: "ed-nativity",
        title: { en: "Nativity & Domicile Certificate", ml: "നേറ്റിവിറ്റി / സ്വദേശിത്വ സർട്ടിഫിക്കറ്റ്" },
        purpose: {
          en: "Proves that a person was born in Kerala or is a permanent resident of the state for regional quota eligibility.",
          ml: "അപേക്ഷകൻ കേരളത്തിൽ ജനിച്ചയാളാണെന്നോ സ്ഥിരതാമസക്കാരനാണെന്നോ സാക്ഷ്യപ്പെടുത്തുന്ന സർട്ടിഫിക്കറ്റ്.",
        },
        outcomes: {
          en: [
            "KEAM, NEET State Quota, and Kerala university admissions",
            "State government job eligibility and local residency verification",
            "Passport / embassy residency proof when requested",
          ],
          ml: [
            "കീം (KEAM), നീറ്റ് സ്റ്റേറ്റ് ക്വാട്ട, യൂണിവേഴ്സിറ്റി പ്രവേശനങ്ങൾക്ക്",
            "കേരള സർക്കാർ ജോലി അപേക്ഷകൾക്കും സ്ഥിരതാമസ തെളിവിനും",
            "പാസ്‌പോർട്ട് / എംബസി ആവശ്യങ്ങൾക്ക്",
          ],
        },
        requiredDocs: {
          en: [
            "Birth Certificate or SSLC showing place of birth",
            "Aadhaar Card & Ration Card",
            "Parents' Nativity/Birth proof if born outside Kerala",
          ],
          ml: [
            "ജനന സർട്ടിഫിക്കറ്റ് അല്ലെങ്കിൽ ജനനസ്ഥലം കാണിക്കുന്ന എസ്.എസ്.എൽ.സി",
            "ആധാർ കാർഡ് & റേഷൻ കാർഡ്",
            "മാതാപിതാക്കളുടെ സ്ഥിരതാമസ/ജനന രേഖ",
          ],
        },
      },
      {
        id: "ed-possession",
        title: { en: "Possession & Location Certificate", ml: "കൈവശാവകാശ & ലൊക്കേഷൻ സർട്ടിഫിക്കറ്റ്" },
        purpose: {
          en: "Verifies physical possession and exact geographic sketch/location of land registered under a Thandaper.",
          ml: "ഭൂമി നിലവിൽ ഉടമയുടെ കൈവശമാണെന്നും ഭൂമിയുടെ കൃത്യമായ സ്ഥാനവും സ്കെച്ചും സാക്ഷ്യപ്പെടുത്തുന്ന രേഖ.",
        },
        outcomes: {
          en: [
            "Home loans, mortgage loans, and agricultural bank loans",
            "Applying for building permit, electricity, or water connection",
            "Land boundary verification and property sale documentation",
          ],
          ml: [
            "ബാങ്ക് ലോൺ, ഭവന വായ്പ, കാർഷിക വായ്പ എന്നിവ ലഭിക്കാൻ",
            "കെട്ടിട നിർമ്മാണ അനുമതി, വൈദ്യുതി-വാട്ടർ കണക്ഷൻ എന്നിവയ്ക്ക്",
            "വസ്തു വിൽപ്പനയ്ക്കും അതിർത്തി പരിശോധനയ്ക്കും",
          ],
        },
        requiredDocs: {
          en: [
            "Title Deed (Aadharam) copy",
            "Current Land Tax receipt & Encumbrance Certificate (EC)",
            "Aadhaar Card of property owner",
          ],
          ml: [
            "വസ്തുവിന്റെ ആധാരം പകർപ്പ്",
            "നിലവിലെ ഭൂനികുതി രസീതും കുടിക്കടവും (EC)",
            "വസ്തു ഉടമയുടെ ആധാർ കാർഡ്",
          ],
        },
      },
      {
        id: "ed-one-same",
        title: { en: "One & Same / Dependency Certificate", ml: "വൺ ആൻഡ് സെയിം / ഡിപ്പൻഡൻസി" },
        purpose: {
          en: "Certifies that minor name variations across documents refer to the same person, or establishes family dependency.",
          ml: "വിവിധ രേഖകളിൽ പേരിൽ ചെറിയ വ്യത്യാസങ്ങളുള്ളത് ഒരാൾ തന്നെയാണെന്നും അല്ലെങ്കിൽ ആശ്രിത ബന്ധവും തെളിയിക്കുന്ന രേഖ.",
        },
        outcomes: {
          en: [
            "Resolving name mismatches in Passport, Visa, or NRI bank accounts",
            "Pension, insurance, and employment dependency verification",
            "University equivalency and overseas embassy submissions",
          ],
          ml: [
            "പാസ്‌പോർട്ട്, വിസ, ബാങ്ക് രേഖകളിലെ പേര് വ്യത്യാസങ്ങൾ പരിഹരിക്കാൻ",
            "പെൻഷൻ, ഇൻഷുറൻസ്, ആശ്രിത നിയമന ആവശ്യങ്ങൾക്ക്",
            "വിദേശ എംബസി ആവശ്യങ്ങൾക്കും യൂണിവേഴ്സിറ്റി വെരിഫിക്കേഷനും",
          ],
        },
        requiredDocs: {
          en: [
            "Both documents showing the name/relationship variations",
            "Aadhaar Card & Ration Card",
            "Notarized Affidavit / Self-declaration",
          ],
          ml: [
            "വ്യത്യാസമുള്ള രണ്ട് രേഖകളുടെയും പകർപ്പുകൾ",
            "ആധാർ കാർഡ് & റേഷൻ കാർഡ്",
            "സത്യവാങ്മൂലം / അഫിഡവിറ്റ്",
          ],
        },
      },
    ],
  },
  {
    id: "ksmart",
    title: {
      en: "K-Smart (LSGD Kerala)",
      ml: "കെ-സ്മാർട്ട് (തദ്ദേശ സ്വയംഭരണം)",
    },
    subtitle: {
      en: "Municipality, Corporation, and Grama Panchayat services online.",
      ml: "മുൻസിപ്പാലിറ്റി, കോർപ്പറേഷൻ, ഗ്രാമപഞ്ചായത്ത് സേവനങ്ങൾ.",
    },
    options: [
      {
        id: "ks-birth",
        title: { en: "Birth Certificate & Corrections", ml: "ജനന സർട്ടിഫിക്കറ്റ് & തിരുത്തൽ" },
        purpose: {
          en: "Digital registration, child name inclusion, spelling/parent corrections, and certified K-Smart QR-coded downloads.",
          ml: "പുതിയ ജനന രജിസ്ട്രേഷൻ, കുഞ്ഞിന്റെ പേര് ചേർക്കൽ, തിരുത്തലുകൾ, ഡിജിറ്റൽ സർട്ടിഫിക്കറ്റ് ഡൗൺലോഡ്.",
        },
        outcomes: {
          en: [
            "School admission, Aadhaar enrollment, and child passport application",
            "Dependent visa sponsorship for families moving to GCC or Europe",
            "Correcting name mismatches before overseas immigration",
          ],
          ml: [
            "സ്കൂൾ പ്രവേശനം, ആധാർ, കുട്ടികളുടെ പാസ്‌പോർട്ട് എന്നിവയ്ക്ക്",
            "ഗൾഫ്, യൂറോപ്പ് രാജ്യങ്ങളിലേക്കുള്ള ഫാമിലി വിസയ്ക്ക്",
            "പേരിലെ തെറ്റുകൾ തിരുത്തി വിദേശ രേഖകളുമായി യോജിപ്പിക്കാൻ",
          ],
        },
        requiredDocs: {
          en: [
            "Hospital birth summary / existing Birth Certificate",
            "Parents' Aadhaar Cards & Passports / Marriage Certificate",
            "School SSLC / Hospital letter (for corrections)",
          ],
          ml: [
            "ആശുപത്രി ഡിസ്ചാർജ് രേഖ / പഴയ ജനന സർട്ടിഫിക്കറ്റ്",
            "മാതാപിതാക്കളുടെ ആധാർ, പാസ്‌പോർട്ട്, വിവാഹ സർട്ടിഫിക്കറ്റ്",
            "തിരുത്തലുകൾക്ക് സ്കൂൾ രേഖ / ആശുപത്രി കത്ത്",
          ],
        },
      },
      {
        id: "ks-marriage",
        title: { en: "Marriage Certificate (K-Smart)", ml: "വിവാഹ സർട്ടിഫിക്കറ്റ് (K-Smart)" },
        purpose: {
          en: "Common Marriage Registration under Kerala Rules with video-KYC / digital verification options for NRIs.",
          ml: "നിയമപരമായ വിവാഹ രജിസ്ട്രേഷനും പ്രവാസികൾക്കായി ഓൺലൈൻ/വീഡിയോ കെ.വൈ.സി വഴിയുള്ള സർട്ടിഫിക്കറ്റും.",
        },
        outcomes: {
          en: [
            "Spouse visa sponsorship in UAE, Saudi, Oman, Qatar, and Europe",
            "Adding spouse name in Passport, bank nominee, and insurance",
            "Embassy attestation and Apostille processing",
          ],
          ml: [
            "ഗൾഫ്, യൂറോപ്പ് രാജ്യങ്ങളിലേക്ക് സ്പൗസ് വിസയ്ക്ക് അപേക്ഷിക്കാൻ",
            "പാസ്‌പോർട്ടിൽ പങ്കാളിയുടെ പേര് ചേർക്കാനും ബാങ്ക്-ഇൻഷുറൻസ് ആവശ്യങ്ങൾക്കും",
            "എംബസി അറ്റസ്റ്റേഷൻ, അപ്പോസ്റ്റിൽ എന്നിവയ്ക്ക്",
          ],
        },
        requiredDocs: {
          en: [
            "Marriage proof from religious/community hall or temple/church/mahal",
            "Passport-size photos & Aadhaar/Passport of bride & groom",
            "Age proof (SSLC/Birth/Passport) & 2 witnesses' ID copies",
          ],
          ml: [
            "വിവാഹം നടന്നതിന്റെ മഹല്ല്/ക്ഷേത്ര/പള്ളി/ഓഡിറ്റോറിയം സാക്ഷ്യപത്രം",
            "വധൂവരന്മാരുടെ ഫോട്ടോ, ആധാർ / പാസ്‌പോർട്ട് പകർപ്പ്",
            "വയസ്സ് തെളിയിക്കുന്ന രേഖയും 2 സാക്ഷികളുടെ ഐ.ഡി കാർഡും",
          ],
        },
      },
      {
        id: "ks-death",
        title: { en: "Death Certificate", ml: "മരണ സർട്ടിഫിക്കറ്റ്" },
        purpose: {
          en: "Official digital death registration and certified QR-coded extract from local bodies via K-Smart.",
          ml: "കെ-സ്മാർട്ട് വഴി ഔദ്യോഗിക മരണ രജിസ്ട്രേഷനും ഡിജിറ്റൽ സർട്ടിഫിക്കറ്റും ലഭ്യമാക്കുന്നു.",
        },
        outcomes: {
          en: [
            "Legal Heirship certificate and estate/property succession",
            "Insurance, pension, and bank claim settlements",
            "Closing utility connections or updating Ration Card",
          ],
          ml: [
            "അവകാശ സർട്ടിഫിക്കറ്റിനും സ്വത്ത് കൈമാറ്റ നടപടികൾക്കും",
            "ഇൻഷുറൻസ്, പെൻഷൻ, ബാങ്ക് ക്ലെയിമുകൾക്കായി",
            "റേഷൻ കാർഡ് അപ്ഡേറ്റ് ചെയ്യാനും മറ്റ് ഔദ്യോഗിക ആവശ്യങ്ങൾക്കും",
          ],
        },
        requiredDocs: {
          en: [
            "Hospital death report / Medical certification",
            "Aadhaar Card of deceased & applicant",
            "Burial / Cremation receipt (if applicable)",
          ],
          ml: [
            "ആശുപത്രി മരണ റിപ്പോർട്ട് / ഡോക്ടറുടെ സാക്ഷ്യപത്രം",
            "മരണപ്പെട്ടയാളുടെയും അപേക്ഷകന്റെയും ആധാർ കാർഡ്",
            "ശ്മശാനം/പള്ളി/മഹല്ല് രസീത് (ആവശ്യമെങ്കിൽ)",
          ],
        },
      },
      {
        id: "ks-building",
        title: { en: "Building Permit & Regularization", ml: "കെട്ടിട നിർമ്മാണ അനുമതി & റെഗുലറൈസേഷൻ" },
        purpose: {
          en: "Online filing for new house/commercial building permits, occupancy certificates, building numbers, and regularization.",
          ml: "പുതിയ വീട്/കട നിർമ്മാണ അനുമതി, ഒക്യുപൻസി സർട്ടിഫിക്കറ്റ്, കെട്ടിട നമ്പർ, ക്രമവൽക്കരണ അപേക്ഷകൾ.",
        },
        outcomes: {
          en: [
            "Legal permission to construct or renovate homes while living abroad",
            "Obtaining building number, electricity, and water connections",
            "Regularizing existing unnumbered extensions for bank loans or sale",
          ],
          ml: [
            "പ്രവാസികൾക്ക് നാട്ടിൽ വീട് നിർമ്മിക്കാനുള്ള അനുമതി ഓൺലൈനായി നേടാൻ",
            "കെട്ടിട നമ്പറും വൈദ്യുതി-വാട്ടർ കണക്ഷനുകളും ലഭിക്കാൻ",
            "നിലവിലുള്ള കെട്ടിടങ്ങൾ ക്രമവൽക്കരിച്ച് ലോൺ/വിൽപ്പന യോഗ്യമാക്കാൻ",
          ],
        },
        requiredDocs: {
          en: [
            "Building plan & site plan prepared by licensed engineer/supervisor",
            "Title Deed (Aadharam), Land Tax & Possession Certificate",
            "Owner's Aadhaar / Passport copy",
          ],
          ml: [
            "ലൈസൻസുള്ള എഞ്ചിനീയർ തയ്യാറാക്കിയ ബിൽഡിംഗ് പ്ലാനും സൈറ്റ് പ്ലാനും",
            "ആധാരം, ഭൂനികുതി രസീത്, കൈവശാവകാശ സർട്ടിഫിക്കറ്റ്",
            "ഉടമസ്ഥന്റെ ആധാർ / പാസ്‌പോർട്ട് പകർപ്പ്",
          ],
        },
      },
      {
        id: "ks-property-tax",
        title: { en: "Property Tax & Ownership Change", ml: "കെട്ടിട നികുതി & ഉടമസ്ഥാവകാശ മാറ്റം" },
        purpose: {
          en: "Annual house/building tax payment, ownership name transfer after purchase/inheritance, and assessment extracts.",
          ml: "കെട്ടിട നികുതി ഓൺലൈനായി അടയ്ക്കാനും വസ്തു വാങ്ങിയ ശേഷമോ പിന്തുടർച്ചയായോ ഉടമസ്ഥാവകാശം മാറ്റാനും.",
        },
        outcomes: {
          en: [
            "Keeping NRI properties tax-compliant without late penalties",
            "Obtaining Ownership / Residence Certificate for visas or bank loans",
            "Updating local body records in the new owner's name",
          ],
          ml: [
            "പ്രവാസികളുടെ നാട്ടിലെ വീടിന്റെ നികുതി പിഴയില്ലാതെ അടയ്ക്കാൻ",
            "ബാങ്ക് ലോണിനും മറ്റും ഉടമസ്ഥാവകാശ/താമസ സർട്ടിഫിക്കറ്റ് ലഭിക്കാൻ",
            "പുതിയ ഉടമയുടെ പേരിലേക്ക് കെട്ടിട രേഖകൾ മാറ്റാൻ",
          ],
        },
        requiredDocs: {
          en: [
            "Previous Building Tax receipt & Ward/Building Number",
            "Title Deed (Aadharam) or Death + Legal Heir certificate (for transfer)",
            "Applicant Aadhaar Card",
          ],
          ml: [
            "പഴയ കെട്ടിട നികുതി രസീത് & വാർഡ്/കെട്ടിട നമ്പർ",
            "ആധാരം (മാറ്റത്തിന്) അല്ലെങ്കിൽ മരണ-അവകാശ സർട്ടിഫിക്കറ്റ്",
            "അപേക്ഷകന്റെ ആധാർ കാർഡ്",
          ],
        },
      },
      {
        id: "ks-shop-license",
        title: { en: "Shop & Trade (D&O) License", ml: "കടയുടെ ലൈസൻസ് (Trade License)" },
        purpose: {
          en: "New K-Smart business/shop license applications and annual renewals for retail shops, offices, and commercial units.",
          ml: "കടകൾ, ഓഫീസുകൾ, ചെറുകിട സ്ഥാപനങ്ങൾ എന്നിവയ്ക്കുള്ള പുതിയ ലൈസൻസും വാർഷിക പുതുക്കലും.",
        },
        outcomes: {
          en: [
            "Operating any commercial shop or office legally in Kerala",
            "Mandatory document for current bank account & Mudra/MSME loans",
            "Smooth GST, FSSAI, and Shop Act registrations",
          ],
          ml: [
            "കേരളത്തിൽ നിയമപരമായി കടയും സ്ഥാപനവും പ്രവർത്തിപ്പിക്കാൻ",
            "കറന്റ് ബാങ്ക് അക്കൗണ്ട് തുറക്കാനും ബിസിനസ് ലോണുകൾക്കും",
            "ജി.എസ്.ടി, ഫുഡ് ലൈസൻസ്, ഷോപ്പ് ആക്ട് എന്നിവ ലഭിക്കാൻ",
          ],
        },
        requiredDocs: {
          en: [
            "Rental agreement + Owner consent letter (or Building Tax receipt if owned)",
            "Owner/Partner Aadhaar, PAN & Photo",
            "Building Assessment / Property Tax paid receipt",
          ],
          ml: [
            "വാടക കരാറും കെട്ടിട ഉടമയുടെ സമ്മതപത്രവും (സ്വന്തമാണെങ്കിൽ നികുതി രസീത്)",
            "ഉടമയുടെ ആധാർ, പാൻ കാർഡ്, ഫോട്ടോ",
            "കെട്ടിട നികുതി അടച്ച രസീത്",
          ],
        },
      },
    ],
  },
  {
    id: "land",
    title: {
      en: "Land, Revenue & Kudikkadam",
      ml: "ഭൂമി, വില്ലേജ് ഓഫീസ് & കുടിക്കടം",
    },
    subtitle: {
      en: "Property records, Encumbrance Certificates (EC), and village filings.",
      ml: "ഭൂമി ഇടപാടുകൾക്കും ലോണുകൾക്കുമുള്ള വില്ലേജ്-രജിസ്ട്രേഷൻ രേഖകൾ.",
    },
    options: [
      {
        id: "land-ec",
        title: { en: "Encumbrance Certificate (Kudikkadam)", ml: "കുടിക്കടം സർട്ടിഫിക്കറ്റ് (EC)" },
        purpose: {
          en: "Certifies that a property is free from legal or financial liabilities/mortgages over a requested period of years.",
          ml: "ഒരു വസ്തുവിന് മേൽ മുൻകാലങ്ങളിൽ ബാദ്ധ്യതകളോ പണയമോ ഇല്ലെന്ന് സാക്ഷ്യപ്പെടുത്തുന്ന രജിസ്ട്രേഷൻ വകുപ്പിന്റെ രേഖയാണിത്.",
        },
        outcomes: {
          en: [
            "Mandatory for all bank home loans, gold-backed/mortgage loans",
            "Essential verification before buying or selling land in Kerala",
            "Clearing NRI property disputes or confirming clear title",
          ],
          ml: [
            "ഭവന വായ്പയ്ക്കും വസ്തു പണയപ്പെടുത്തി ലോൺ എടുക്കാനും നിർബന്ധമാണ്",
            "ഭൂമി വാങ്ങുന്നതിനും വിൽക്കുന്നതിനും മുമ്പ് ബാദ്ധ്യതകൾ പരിശോധിക്കാൻ",
            "പ്രവാസികളുടെ വസ്തുവിന്റെ ഉടമസ്ഥാവകാശം ഉറപ്പുവരുത്താൻ",
          ],
        },
        requiredDocs: {
          en: [
            "Title Deed (Aadharam) copy showing Survey No., Sub-division & Village",
            "SRO (Sub-Registrar Office) name & required year range (e.g. 15 or 30 years)",
            "Applicant Aadhaar Card",
          ],
          ml: [
            "സർവേ നമ്പർ, വില്ലേജ് എന്നിവ വ്യക്തമാക്കുന്ന ആധാരം പകർപ്പ്",
            "സബ്-രജിസ്ട്രാർ ഓഫീസിന്റെ പേര് & എത്ര വർഷത്തെ കുടിക്കടം വേണം എന്ന വിവരം",
            "അപേക്ഷകന്റെ ആധാർ കാർഡ്",
          ],
        },
      },
      {
        id: "land-tax",
        title: { en: "Land Tax & Thandaper Copy", ml: "ഭൂനികുതി & തണ്ടപ്പേർ പകർപ്പ്" },
        purpose: {
          en: "Online payment of annual basic land tax (Nikuthi) and retrieval of Thandaper account records from ReLIS.",
          ml: "വാർഷിക ഭൂനികുതി ഓൺലൈനായി അടയ്ക്കാനും വില്ലേജ് ഓഫീസിലെ തണ്ടപ്പേർ പകർപ്പ് എടുക്കാനും.",
        },
        outcomes: {
          en: [
            "Avoiding land tax arrears for NRIs staying abroad",
            "Required for Possession, Income, and Building Permit filings",
            "Verifying exact land extent registered under your name",
          ],
          ml: [
            "വിദേശത്തുള്ളവർക്ക് നാട്ടിലെ ഭൂമിയുടെ നികുതി മുടങ്ങാതെ അടയ്ക്കാൻ",
            "കൈവശാവകാശ സർട്ടിഫിക്കറ്റിനും കെട്ടിട പെർമിറ്റിനും",
            "തന്റെ പേരിൽ എത്ര ഭൂമി രജിസ്റ്റർ ചെയ്തിട്ടുണ്ടെന്ന് ഉറപ്പിക്കാൻ",
          ],
        },
        requiredDocs: {
          en: [
            "Previous Land Tax receipt or Thandaper Number",
            "District, Taluk, Village & Survey / Block number details",
          ],
          ml: [
            "പഴയ ഭൂനികുതി രസീത് അല്ലെങ്കിൽ തണ്ടപ്പേർ നമ്പർ",
            "ജില്ല, താലൂക്ക്, വില്ലേജ്, സർവേ/ബ്ലോക്ക് നമ്പർ വിവരങ്ങൾ",
          ],
        },
      },
      {
        id: "land-pokkuvaravu",
        title: { en: "Mutation (Pokkuvaravu)", ml: "പോക്കുവരവ് (Mutation)" },
        purpose: {
          en: "Transfers land revenue records into the new buyer's or legal heir's name after registration or partition.",
          ml: "ഭൂമി രജിസ്റ്റർ ചെയ്തതിനോ ഭാഗം വെച്ചതിനോ ശേഷം വില്ലേജ് രേഖകളിൽ പേര് മാറ്റുന്ന പ്രക്രിയയാണിത്.",
        },
        outcomes: {
          en: [
            "Completing legal ownership in Village Office records after buying land",
            "Generating your own Thandaper number to pay land tax",
            "Enables future bank loans, building permits, or property sale",
          ],
          ml: [
            "വസ്തു വാങ്ങിയ ശേഷം വില്ലേജ് ഓഫീസിൽ ഉടമസ്ഥാവകാശം ഉറപ്പിക്കാൻ",
            "സ്വന്തം പേരിൽ തണ്ടപ്പേർ ലഭിക്കാനും നികുതി അടയ്ക്കാനും",
            "ഭാവിയിൽ ലോൺ, വീട് നിർമ്മാണം, വിൽപ്പന എന്നിവയ്ക്ക്",
          ],
        },
        requiredDocs: {
          en: [
            "Registered Title Deed / Partition Deed / Will",
            "Previous owner's Land Tax receipt & EC",
            "New owner's Aadhaar Card",
          ],
          ml: [
            "രജിസ്റ്റർ ചെയ്ത പുതിയ ആധാരം / ഭാഗപത്രം",
            "മുൻ ഉടമയുടെ ഭൂനികുതി രസീത് & കുടിക്കടം",
            "പുതിയ ഉടമയുടെ ആധാർ കാർഡ്",
          ],
        },
      },
    ],
  },
  {
    id: "identity",
    title: {
      en: "Identity, Passport & Banking",
      ml: "തിരിച്ചറിയൽ രേഖകൾ, പാസ്‌പോർട്ട് & ബാങ്ക്",
    },
    subtitle: {
      en: "Essential personal, travel, tax, and banking documentation.",
      ml: "നിത്യജീവിതത്തിനും യാത്രയ്ക്കും ബാങ്കിംഗിനും ആവശ്യമായ രേഖകൾ.",
    },
    options: [
      {
        id: "id-passport",
        title: { en: "Passport & Police Clearance (PCC)", ml: "പാസ്‌പോർട്ട് & പി.സി.സി (PCC)" },
        purpose: {
          en: "End-to-end slot booking and form filing for fresh passports, renewals, Tatkal, ECR/ECNR, and PCC.",
          ml: "പുതിയ പാസ്‌പോർട്ട്, പുതുക്കൽ, തത്കാൽ, പോലീസ് ക്ലിയറൻസ് സർട്ടിഫിക്കറ്റ് (PCC) എന്നിവയ്ക്കുള്ള ഓൺലൈൻ അപേക്ഷ.",
        },
        outcomes: {
          en: [
            "Fast renewal or fresh passport slot booking at nearest PSK",
            "PCC needed for GCC/European employment & residence visas",
            "Adding spouse name or updating permanent address",
          ],
          ml: [
            "അടുത്തുള്ള പാസ്‌പോർട്ട് സേവാ കേന്ദ്രത്തിൽ വേഗത്തിൽ അപ്പോയിന്റ്മെന്റ് ലഭിക്കാൻ",
            "ഗൾഫ്, യൂറോപ്പ് ജോലി/താമസ വിസകൾക്ക് ആവശ്യമായ പി.സി.സി ലഭിക്കാൻ",
            "പങ്കാളിയുടെ പേര് ചേർക്കാനും വിലാസം പുതുക്കാനും",
          ],
        },
        requiredDocs: {
          en: [
            "Existing Passport (for renewal/PCC) & Aadhaar Card",
            "SSLC / Birth Certificate (for date of birth & ECNR)",
            "Visa / Offer letter copy (for PCC if requested)",
          ],
          ml: [
            "നിലവിലുള്ള പാസ്‌പോർട്ട് (പുതുക്കലിന്/PCC-ക്ക്) & ആധാർ കാർഡ്",
            "എസ്.എസ്.എൽ.സി / ജനന സർട്ടിഫിക്കറ്റ്",
            "വിസ / ഓഫർ ലെറ്റർ പകർപ്പ് (PCC ആവശ്യത്തിന്)",
          ],
        },
      },
      {
        id: "id-pan",
        title: { en: "PAN Card (New, Correction & NRI)", ml: "പാൻ കാർഡ് (പുതിയത്, തിരുത്തൽ & NRI)" },
        purpose: {
          en: "Fresh PAN applications (Indian & NRI), name/DOB corrections, lost card reprint, and PAN-Aadhaar linking.",
          ml: "പുതിയ പാൻ കാർഡ്, പ്രവാസി പാൻ കാർഡ്, പേര്/ജനനത്തീയതി തിരുത്തൽ, ആധാർ ലിങ്കിംഗ് സേവനങ്ങൾ.",
        },
        outcomes: {
          en: [
            "Opening NRE/NRO or savings bank accounts and Demat accounts",
            "Property buying/selling above statutory limits & IT filing",
            "Fixing Aadhaar-PAN mismatch so bank accounts stay active",
          ],
          ml: [
            "ബാങ്ക് അക്കൗണ്ട്, NRE/NRO അക്കൗണ്ട് എന്നിവ തുടങ്ങാൻ",
            "ഭൂമി ഇടപാടുകൾക്കും ആദായനികുതി ആവശ്യങ്ങൾക്കും",
            "ആധാർ-പാൻ ലിങ്കിംഗ് പൂർത്തിയാക്കി അക്കൗണ്ട് തടസ്സങ്ങൾ ഒഴിവാക്കാൻ",
          ],
        },
        requiredDocs: {
          en: [
            "Aadhaar Card (or Passport + overseas address proof for NRIs)",
            "2 Passport-size photographs & signature scan",
            "Existing PAN copy (for corrections/reprint)",
          ],
          ml: [
            "ആധാർ കാർഡ് (പ്രവാസികൾക്ക് പാസ്‌പോർട്ടും വിദേശ വിലാസ രേഖയും)",
            "2 പാസ്‌പോർട്ട് സൈസ് ഫോട്ടോയും ഒപ്പും",
            "പഴയ പാൻ കാർഡ് പകർപ്പ് (തിരുത്തലുകൾക്ക്)",
          ],
        },
      },
      {
        id: "id-aadhaar",
        title: { en: "Aadhaar Update & Document Support", ml: "ആധാർ അപ്ഡേറ്റ് & രേഖാ സഹായം" },
        purpose: {
          en: "Online document update (POI/POA), address changes, PVC card order, and demographic update guidance.",
          ml: "ആധാർ അഡ്രസ്സ് മാറ്റം, പി.വി.സി കാർഡ് ഓർഡർ, 10 വർഷം കഴിഞ്ഞ ആധാർ ഡോക്യുമെന്റ് അപ്ഡേറ്റ് സഹായം.",
        },
        outcomes: {
          en: [
            "Keeping Aadhaar active with 10-year POI/POA compliance",
            "Updating Kerala address cleanly before passport or bank KYC",
            "Ordering official PVC Aadhaar card to your Kerala address",
          ],
          ml: [
            "ആധാർ രേഖകൾ കാലികമായി നിലനിർത്താൻ",
            "ബാങ്ക് കെ.വൈ.സി, പാസ്‌പോർട്ട് എന്നിവയ്ക്ക് മുമ്പ് വിലാസം ശരിയാക്കാൻ",
            "ഔദ്യോഗിക പി.വി.സി ആധാർ കാർഡ് ഓർഡർ ചെയ്യാൻ",
          ],
        },
        requiredDocs: {
          en: [
            "Aadhaar Number (with Aadhaar-linked mobile number for OTP)",
            "Valid address/identity proof (Passport, Voter ID, Ration Card, Bank Passbook)",
          ],
          ml: [
            "ആധാർ നമ്പർ & ഒ.ടി.പി ലഭിക്കുന്ന ലിങ്ക് ചെയ്ത മൊബൈൽ നമ്പർ",
            "വിലാസം/തിരിച്ചറിയൽ തെളിയിക്കുന്ന രേഖ (പാസ്‌പോർട്ട്/റേഷൻ കാർഡ്/ബാങ്ക് പാസ്ബുക്ക്)",
          ],
        },
      },
      {
        id: "id-bank",
        title: { en: "Bank Details, KYC & NRE/NRO Support", ml: "ബാങ്ക് ഡീറ്റെയിൽസ്, കെ.വൈ.സി & NRE/NRO" },
        purpose: {
          en: "Form preparation, document checklists, and re-KYC / NRE-NRO status conversion paperwork guidance.",
          ml: "ബാങ്ക് കെ.വൈ.സി പുതുക്കൽ, NRE/NRO അക്കൗണ്ട് മാറ്റങ്ങൾ, നോമിനി അപ്ഡേറ്റ് എന്നിവയ്ക്കുള്ള ഡോക്യുമെന്റേഷൻ സഹായം.",
        },
        outcomes: {
          en: [
            "Preventing NRI bank account freeze due to pending Re-KYC",
            "Preparing clean NRE/NRO conversion or nominee forms from abroad",
            "Ensuring PAN, Aadhaar, and bank records match accurately",
          ],
          ml: [
            "കെ.വൈ.സി മുടങ്ങി പ്രവാസി ബാങ്ക് അക്കൗണ്ടുകൾ ബ്ലോക്കാവുന്നത് തടയാൻ",
            "വിദേശത്തിരുന്ന് NRE/NRO അക്കൗണ്ട് രേഖകളും നോമിനി ഫോമുകളും തയ്യാറാക്കാൻ",
            "പാൻ, ആധാർ, ബാങ്ക് വിവരങ്ങൾ കൃത്യമായി യോജിപ്പിക്കാൻ",
          ],
        },
        requiredDocs: {
          en: [
            "Passport, Visa/Residence ID copy & PAN Card",
            "Bank passbook front page / account details",
            "Aadhaar Card & Passport-size photos",
          ],
          ml: [
            "പാസ്‌പോർട്ട്, വിസ/റെസിഡൻസ് ഐ.ഡി പകർപ്പ്, പാൻ കാർഡ്",
            "ബാങ്ക് പാസ്ബുക്ക് / അക്കൗണ്ട് വിവരങ്ങൾ",
            "ആധാർ കാർഡ് & ഫോട്ടോ",
          ],
        },
      },
      {
        id: "id-ration",
        title: { en: "Ration Card, Voter ID & Parivahan", ml: "റേഷൻ കാർഡ്, വോട്ടർ ഐഡി & പരിവാഹൻ" },
        purpose: {
          en: "Ration card member addition/deletion/NRI marking, Voter ID services, and driving licence/RC online filings.",
          ml: "റേഷൻ കാർഡ് അംഗങ്ങളെ ചേർക്കൽ/മാറ്റൽ/പ്രവാസി സ്റ്റാറ്റസ്, വോട്ടർ ഐഡി, ഡ്രൈവിംഗ് ലൈസൻസ് & ആർ.സി സേവനങ്ങൾ.",
        },
        outcomes: {
          en: [
            "Updating family Ration Card after marriage, birth, or return from abroad",
            "Renewing driving licence, address change on RC, or paying challans",
            "Enrolling or transferring Voter ID cleanly",
          ],
          ml: [
            "വിവാഹം, ജനനം എന്നിവയ്ക്ക് ശേഷം റേഷൻ കാർഡ് പുതുക്കാൻ",
            "ഡ്രൈവിംഗ് ലൈസൻസ് പുതുക്കാനും ആർ.സി വിലാസം മാറ്റാനും",
            "വോട്ടർ ഐ.ഡി പുതുക്കാനും ചേർക്കാനും",
          ],
        },
        requiredDocs: {
          en: [
            "Existing Ration Card / Driving Licence / RC book copy",
            "Aadhaar Cards of relevant members",
            "Passport / Birth / Marriage proof for additions",
          ],
          ml: [
            "നിലവിലുള്ള റേഷൻ കാർഡ് / ലൈസൻസ് / ആർ.സി ബുക്ക് പകർപ്പ്",
            "ബന്ധപ്പെട്ട അംഗങ്ങളുടെ ആധാർ കാർഡുകൾ",
            "പേര് ചേർക്കലിന് പാസ്‌പോർട്ട് / ജനന / വിവാഹ രേഖ",
          ],
        },
      },
    ],
  },
  {
    id: "nri",
    title: {
      en: "NRI / Pravasi & Business Support",
      ml: "പ്രവാസി (NRI) & ബിസിനസ് സേവനങ്ങൾ",
    },
    subtitle: {
      en: "Specialized support for Malayalis in GCC & Europe and local businesses.",
      ml: "ഗൾഫ്-യൂറോപ്പ് പ്രവാസികൾക്കും കേരളത്തിലെ സംരംഭകർക്കുമുള്ള പ്രത്യേക സേവനങ്ങൾ.",
    },
    options: [
      {
        id: "nri-norka",
        title: { en: "NORKA Pravasi ID & Welfare Fund", ml: "നോർക്ക പ്രവാസി ഐഡി & ക്ഷേമനിധി" },
        purpose: {
          en: "New registration and renewal for NORKA Roots Pravasi ID card and Kerala Pravasi Welfare Fund membership.",
          ml: "നോർക്ക പ്രവാസി ഐ.ഡി കാർഡിനും കേരള പ്രവാസി ക്ഷേമനിധിക്കുമുള്ള പുതിയ രജിസ്ട്രേഷനും പുതുക്കലും.",
        },
        outcomes: {
          en: [
            "Official Pravasi insurance coverage & medical/accidental benefits",
            "Eligibility for NORKA pension, rehabilitation loans, and subsidies",
            "Official NRI identity recognized across Kerala institutions",
          ],
          ml: [
            "പ്രവാസി ഇൻഷുറൻസ് പരിരക്ഷയും ചികിത്സാ-അപകട ആനുകൂല്യങ്ങളും ലഭിക്കാൻ",
            "നോർക്ക പെൻഷൻ, പ്രവാസി പുനരധിവാസ ലോൺ ആനുകൂല്യങ്ങൾക്ക്",
            "കേരളത്തിൽ ഔദ്യോഗിക പ്രവാസി തിരിച്ചറിയൽ രേഖയായി ഉപയോഗിക്കാൻ",
          ],
        },
        requiredDocs: {
          en: [
            "Passport front & back pages + valid Visa / Residence Permit",
            "Passport-size photo & signature",
            "Bank passbook copy & Aadhaar Card",
          ],
          ml: [
            "പാസ്‌പോർട്ട് പകർപ്പും കാലാവധിയുള്ള വിസ/റെസിഡൻസ് പെർമിറ്റും",
            "പാസ്‌പോർട്ട് സൈസ് ഫോട്ടോയും ഒപ്പും",
            "ബാങ്ക് പാസ്ബുക്ക് പകർപ്പ് & ആധാർ കാർഡ്",
          ],
        },
      },
      {
        id: "nri-attestation",
        title: { en: "Attestation & Power of Attorney Support", ml: "അറ്റസ്റ്റേഷൻ & പവർ ഓഫ് അറ്റോർണി" },
        purpose: {
          en: "Document readiness for MEA/Apostille/Embassy attestation and drafting support for NRI Power of Attorney.",
          ml: "സർട്ടിഫിക്കറ്റ് അറ്റസ്റ്റേഷൻ, അപ്പോസ്റ്റിൽ, നാട്ടിലെ കാര്യങ്ങൾക്കുള്ള പവർ ഓഫ് അറ്റോർണി തയ്യാറാക്കൽ സഹായം.",
        },
        outcomes: {
          en: [
            "Making degrees, marriage, and birth certificates valid in UAE/GCC/Europe",
            "Authorizing family in Kerala to handle property/bank matters legally",
            "Preventing embassy rejections caused by spelling/seal errors",
          ],
          ml: [
            "വിദ്യാഭ്യാസ-വിവാഹ-ജനന സർട്ടിഫിക്കറ്റുകൾ വിദേശ രാജ്യങ്ങളിൽ സാധുവാക്കാൻ",
            "വിദേശത്തിരുന്ന് നാട്ടിലെ വസ്തു-ബാങ്ക് കാര്യങ്ങൾ ബന്ധുക്കൾ വഴി നടത്താൻ",
            "രേഖകളിലെ തെറ്റുകൾ മൂലമുള്ള എംബസി റിജക്ഷൻ ഒഴിവാക്കാൻ",
          ],
        },
        requiredDocs: {
          en: [
            "Original / Clear scanned certificates to be attested",
            "Passport copy of applicant (and attorney holder for POA)",
            "Details of property/purpose for Power of Attorney",
          ],
          ml: [
            "അറ്റസ്റ്റ് ചെയ്യേണ്ട സർട്ടിഫിക്കറ്റുകളുടെ പകർപ്പ്",
            "അപേക്ഷകന്റെ (പവർ നൽകുന്നയാളുടെയും വാങ്ങുന്നയാളുടെയും) പാസ്‌പോർട്ട് പകർപ്പ്",
            "പവർ ഓഫ് അറ്റോർണി ആവശ്യമുള്ള വസ്തു/കാര്യങ്ങളുടെ വിവരങ്ങൾ",
          ],
        },
      },
      {
        id: "nri-business",
        title: { en: "Shop Act, Udyam MSME & FSSAI", ml: "ഷോപ്പ് ആക്ട്, ഉദ്യം & ഫുഡ് ലൈസൻസ്" },
        purpose: {
          en: "Complete business registration filings for shops, restaurants, bakeries, clinics, and home enterprises.",
          ml: "കടകൾ, ഹോട്ടലുകൾ, ബേക്കറികൾ, ചെറുകിട സംരംഭങ്ങൾ എന്നിവയ്ക്ക് ആവശ്യമായ ബിസിനസ് രജിസ്ട്രേഷനുകൾ.",
        },
        outcomes: {
          en: [
            "Legal labor compliance (Kerala Shops & Commercial Establishments Act)",
            "Udyam MSME certificate for subsidized business loans & tenders",
            "FSSAI Food Registration/License for food & beverage businesses",
          ],
          ml: [
            "കേരള ഷോപ്പ് ആക്ട് പ്രകാരമുള്ള നിയമപരമായ രജിസ്ട്രേഷന്",
            "ബിസിനസ് ലോണുകൾക്കും സബ്സിഡികൾക്കും ഉദ്യം (MSME) സർട്ടിഫിക്കറ്റ് ലഭിക്കാൻ",
            "ഭക്ഷ്യ സംരംഭങ്ങൾക്ക് നിർബന്ധമായ FSSAI ലൈസൻസ് നേടാൻ",
          ],
        },
        requiredDocs: {
          en: [
            "Owner Aadhaar, PAN & Photo",
            "Shop Rental Agreement / Ownership Tax receipt",
            "Bank Account details & Employee count (for Shop Act)",
          ],
          ml: [
            "ഉടമയുടെ ആധാർ, പാൻ കാർഡ്, ഫോട്ടോ",
            "കടയുടെ വാടക കരാർ / ഉടമസ്ഥാവകാശ നികുതി രസീത്",
            "ബാങ്ക് അക്കൗണ്ട് വിവരങ്ങൾ & ജീവനക്കാരുടെ എണ്ണം",
          ],
        },
      },
    ],
  },
];

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    name: "Shameer K.",
    location: { en: "Dubai, UAE", ml: "ദുബായ്, യു.എ.ഇ" },
    serviceUsed: { en: "Kudikkadam & Land Tax", ml: "കുടിക്കടം & ഭൂനികുതി" },
    rating: 5,
    comment: {
      en: "I needed an updated Encumbrance Certificate and village land tax receipt urgently for a bank process while working in Dubai. Globex updates verified the survey details and sent the digital copies within days without me needing to travel.",
      ml: "ദുബായിൽ ജോലി ചെയ്യുന്നതിനിടെ ബാങ്ക് ആവശ്യത്തിനായി കുടിക്കടവും ഭൂനികുതി രസീതും അത്യാവശ്യമായിരുന്നു. നാട്ടിൽ വരാതെ തന്നെ കൃത്യമായി സർവേ വിവരങ്ങൾ പരിശോധിച്ച് രേഖകൾ വേഗത്തിൽ ലഭ്യമാക്കി തന്നു.",
    },
    date: "November 2026",
  },
  {
    id: "rev-2",
    name: "Anitha Menon",
    location: { en: "London, UK", ml: "ലണ്ടൻ, യു.കെ" },
    serviceUsed: { en: "K-Smart Marriage & Birth Record", ml: "കെ-സ്മാർട്ട് വിവാഹ-ജനന രേഖ" },
    rating: 5,
    comment: {
      en: "Living in Europe makes it tough to coordinate with local municipality hours in Kerala. Their staff corrected a spelling mismatch on K-Smart and kept me informed at every step.",
      ml: "യൂറോപ്പിൽ താമസിക്കുമ്പോൾ നാട്ടിലെ മുൻസിപ്പാലിറ്റി സമയം അനുസരിച്ച് കാര്യങ്ങൾ നീക്കാൻ പ്രയാസമായിരുന്നു. കെ-സ്മാർട്ടിലെ പേരിലെ തെറ്റ് തിരുത്തി സർട്ടിഫിക്കറ്റ് കൃത്യമായി വാങ്ങിത്തന്നു.",
    },
    date: "October 2026",
  },
  {
    id: "rev-3",
    name: "Niyas Rahman",
    location: { en: "Riyadh, Saudi Arabia", ml: "റിയാദ്, സൗദി അറേബ്യ" },
    serviceUsed: { en: "PAN Correction & NORKA ID", ml: "പാൻ തിരുത്തൽ & നോർക്ക ഐഡി" },
    rating: 5,
    comment: {
      en: "Very calm and straightforward service. They guided me on PAN-Aadhaar linking and helped renew my NORKA Pravasi ID smoothly over email.",
      ml: "വളരെ ലളിതവും കൃത്യവുമായ സേവനം. പാൻ-ആധാർ ലിങ്കിംഗും നോർക്ക പ്രവാസി ഐഡി പുതുക്കലും ഇമെയിൽ വഴി തന്നെ വളരെ എളുപ്പത്തിൽ ചെയ്തുതന്നു.",
    },
    date: "September 2026",
  },
  {
    id: "rev-4",
    name: "Pradeep Varghese",
    location: { en: "Thrissur, Kerala", ml: "തൃശ്ശൂർ, കേരളം" },
    serviceUsed: { en: "Shop D&O & FSSAI License", ml: "കടയുടെ ലൈസൻസ് & FSSAI" },
    rating: 4,
    comment: {
      en: "Instead of running between offices for my new store in Thrissur, Globex updates handled my K-Smart trade license, shop registration, and FSSAI filing neatly.",
      ml: "തൃശ്ശൂരിൽ പുതിയ കട തുടങ്ങിയപ്പോൾ ഓഫീസുകൾ കയറിയിറങ്ങാതെ തന്നെ കെ-സ്മാർട്ട് ലൈസൻസും ഷോപ്പ് ആക്ടും FSSAI രജിസ്ട്രേഷനും വൃത്തിയായി ചെയ്തുതന്നു.",
    },
    date: "August 2026",
  },
];
