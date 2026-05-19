const disclaimer =
  "This platform provides basic legal information, not professional legal advice. Please consult a qualified lawyer for serious cases.";

const legalCategories = [
  {
    slug: "family-issues",
    title: "Family Issues",
    translationKey: "familyIssues",
    icon: "Users",
    description: "Divorce, custody, marriage",
    explanation:
      "Family matters can include marriage registration, divorce, maintenance, child custody, adoption concerns, and domestic relationships. Start by collecting documents and understanding whether mediation, family court, or protection services are needed.",
    law: "Hindu Marriage Act, 1955; Special Marriage Act, 1954; Family Courts Act, 1984; Bharatiya Nagarik Suraksha Sanhita, 2023 where criminal complaint support is needed.",
    constitutionalRight:
      "Article 14 protects equality before law and Article 21 protects dignity, life, and personal liberty.",
    steps: [
      "Write down the issue, important dates, and people involved.",
      "Collect marriage, identity, address, child-related, and financial records.",
      "Try mediation where safe and suitable.",
      "Approach the family court, legal services authority, or a qualified lawyer.",
      "In urgent safety situations, contact police or women helpline immediately."
    ],
    requiredDocuments: [
      "Identity proof",
      "Address proof",
      "Marriage certificate or wedding proof",
      "Income proof",
      "Child birth certificates, if relevant",
      "Prior court orders or notices"
    ],
    emergencyContacts: [
      { name: "Women Helpline", phone: "1091" },
      { name: "National Emergency", phone: "112" }
    ],
    disclaimer
  },
  {
    slug: "property-disputes",
    title: "Property Disputes",
    translationKey: "propertyDisputes",
    icon: "Landmark",
    description: "Land issues, ownership",
    explanation:
      "Property disputes may involve ownership, boundaries, inheritance, illegal occupation, sale agreements, or mutation records. Most cases depend heavily on documents and local land records.",
    law: "Transfer of Property Act, 1882; Registration Act, 1908; Specific Relief Act, 1963; state land revenue laws.",
    constitutionalRight:
      "Article 300A says no person shall be deprived of property except by authority of law.",
    steps: [
      "Collect all title deeds, sale deeds, tax receipts, survey records, and mutation entries.",
      "Check the encumbrance certificate and land record status.",
      "Send a legal notice if another party is interfering with possession or title.",
      "Approach revenue authorities for record correction or civil court for injunction/title relief.",
      "Avoid forceful possession or confrontation."
    ],
    requiredDocuments: [
      "Sale deed or title deed",
      "Encumbrance certificate",
      "Property tax receipts",
      "Khata, RTC, mutation, or revenue records",
      "Survey sketch",
      "Photographs and notices"
    ],
    emergencyContacts: [{ name: "Police", phone: "100" }],
    disclaimer
  },
  {
    slug: "consumer-complaints",
    title: "Consumer Complaints",
    translationKey: "consumerComplaints",
    icon: "ShoppingBag",
    description: "Refunds, faulty products",
    explanation:
      "Consumer complaints cover defective goods, poor services, unfair trade practices, delayed refunds, misleading ads, and overcharging.",
    law: "Consumer Protection Act, 2019 and Consumer Protection (E-Commerce) Rules, 2020.",
    constitutionalRight:
      "Article 14 supports equal protection of law. Consumer law protects access to fair marketplace remedies.",
    steps: [
      "Keep the bill, payment proof, warranty, screenshots, and complaint emails.",
      "Raise a written complaint with the seller or service provider.",
      "Use the National Consumer Helpline or online consumer commission filing.",
      "Ask for refund, replacement, repair, compensation, or removal of unfair charges.",
      "File in the district, state, or national consumer commission depending on claim value."
    ],
    requiredDocuments: [
      "Invoice or receipt",
      "Warranty card",
      "Payment proof",
      "Photos or videos of defect",
      "Emails, chats, complaint numbers",
      "Identity and address proof"
    ],
    emergencyContacts: [{ name: "National Consumer Helpline", phone: "1915" }],
    disclaimer
  },
  {
    slug: "women-safety",
    title: "Women Safety",
    translationKey: "womenSafety",
    icon: "ShieldCheck",
    description: "Harassment, violence",
    explanation:
      "Women safety issues include domestic violence, stalking, workplace harassment, dowry harassment, sexual assault, threats, and online abuse. Immediate safety comes first.",
    law: "Protection of Women from Domestic Violence Act, 2005; Sexual Harassment of Women at Workplace Act, 2013; Bharatiya Nyaya Sanhita, 2023.",
    constitutionalRight:
      "Articles 14, 15, and 21 protect equality, non-discrimination, dignity, and personal liberty.",
    steps: [
      "Move to a safe place if there is immediate danger.",
      "Call 112, 100, or 1091 for urgent help.",
      "Preserve messages, medical records, photos, witness details, and call logs.",
      "File a police complaint or FIR for criminal offences.",
      "Approach a protection officer, magistrate, or legal services authority for protection orders and support."
    ],
    requiredDocuments: [
      "Identity proof",
      "Medical records, if any",
      "Photos, screenshots, call logs",
      "Address and relationship proof, if relevant",
      "Witness details",
      "Previous complaint copies"
    ],
    emergencyContacts: [
      { name: "National Emergency", phone: "112" },
      { name: "Women Helpline", phone: "1091" }
    ],
    disclaimer
  },
  {
    slug: "police-fir-help",
    title: "Police & FIR Help",
    translationKey: "policeFirHelp",
    icon: "BadgeHelp",
    description: "FIR, complaints, arrests",
    explanation:
      "Police help may be needed for FIR registration, non-cognizable complaints, missing documents, threats, arrest concerns, or refusal to register a complaint.",
    law: "Bharatiya Nagarik Suraksha Sanhita, 2023; Bharatiya Nyaya Sanhita, 2023.",
    constitutionalRight:
      "Article 21 protects life and personal liberty. Article 22 gives protections against arrest and detention.",
    steps: [
      "Write a clear complaint with date, place, facts, names, and evidence.",
      "Submit it at the police station and request an acknowledgement.",
      "If FIR is refused, approach senior police officers or the magistrate.",
      "For arrest, ask for grounds of arrest, inform a relative, and request a lawyer.",
      "Keep copies of every complaint and acknowledgement."
    ],
    requiredDocuments: [
      "Identity proof",
      "Written complaint",
      "Evidence such as photos, videos, screenshots, receipts",
      "Witness names and phone numbers",
      "Medical report, if relevant",
      "Earlier complaint acknowledgements"
    ],
    emergencyContacts: [
      { name: "Police", phone: "100" },
      { name: "National Emergency", phone: "112" }
    ],
    disclaimer
  },
  {
    slug: "employment-issues",
    title: "Employment Issues",
    translationKey: "employmentIssues",
    icon: "BriefcaseBusiness",
    description: "Salary, termination, rights",
    explanation:
      "Employment issues include unpaid salary, illegal termination, unsafe workplace, contract disputes, harassment, provident fund issues, and denial of basic rights.",
    law: "Industrial Disputes Act, 1947; Code on Wages, 2019; Employees' Provident Funds and Miscellaneous Provisions Act, 1952; Shops and Establishments laws.",
    constitutionalRight:
      "Article 14 protects equality and Article 23 protects against forced labour.",
    steps: [
      "Collect appointment letter, salary slips, bank statements, attendance, and emails.",
      "Send a written request to HR or employer for pending dues or correction.",
      "Approach the labour department, labour commissioner, or relevant tribunal.",
      "For harassment or safety issues, use the workplace complaint committee or police where needed.",
      "Seek legal aid before signing settlement or resignation papers under pressure."
    ],
    requiredDocuments: [
      "Appointment letter or contract",
      "Salary slips and bank statements",
      "Attendance records",
      "Termination letter or emails",
      "PF or ESI details",
      "Workplace complaint records"
    ],
    emergencyContacts: [],
    disclaimer
  },
  {
    slug: "tenant-rent-issues",
    title: "Tenant / Rent Issues",
    translationKey: "tenantRentIssues",
    icon: "Home",
    description: "Eviction, rent agreements",
    explanation:
      "Tenant and rent problems include eviction threats, deposit refund disputes, repairs, rent increase, lockouts, and unclear rental agreements.",
    law: "State Rent Control Acts; Transfer of Property Act, 1882; Indian Contract Act, 1872.",
    constitutionalRight:
      "Article 21 includes dignity and shelter-related protections through court interpretation, subject to law and facts.",
    steps: [
      "Review the rent agreement, notice period, deposit clause, and repair obligations.",
      "Document rent payments, deposit transfer, photos, and messages.",
      "Respond to eviction or demand notices in writing.",
      "Do not accept illegal lockout or forceful removal; contact police if threatened.",
      "Approach rent authority, civil court, or legal services authority depending on the dispute."
    ],
    requiredDocuments: [
      "Rent agreement",
      "Rent receipts or bank proof",
      "Deposit payment proof",
      "Notice copies",
      "Photos of property condition",
      "Messages with landlord or tenant"
    ],
    emergencyContacts: [{ name: "Police", phone: "100" }],
    disclaimer
  },
  {
    slug: "accident-compensation",
    title: "Accident Compensation",
    translationKey: "accidentCompensation",
    icon: "Ambulance",
    description: "Claims, insurance help",
    explanation:
      "Accident compensation may include medical expenses, loss of income, disability, vehicle damage, insurance claims, and motor accident tribunal cases.",
    law: "Motor Vehicles Act, 1988 and related insurance regulations.",
    constitutionalRight:
      "Article 21 protects life and personal liberty, including access to emergency medical care.",
    steps: [
      "Call ambulance and police immediately after an accident.",
      "Get medical treatment and preserve all records and bills.",
      "File police report and collect FIR or accident information report.",
      "Inform the insurer within policy timelines.",
      "Approach the Motor Accident Claims Tribunal for compensation where applicable."
    ],
    requiredDocuments: [
      "FIR or police report",
      "Medical records and bills",
      "Vehicle registration and insurance documents",
      "Driving licence",
      "Photos of accident scene and vehicle damage",
      "Income proof"
    ],
    emergencyContacts: [
      { name: "Ambulance", phone: "108" },
      { name: "Police", phone: "100" }
    ],
    disclaimer
  },
  {
    slug: "cyber-crime",
    title: "Cyber Crime",
    translationKey: "cyberCrime",
    icon: "LockKeyhole",
    description: "Online fraud, UPI fraud, social media abuse",
    explanation:
      "Cyber crime includes online fraud, UPI or bank scams, identity theft, social media harassment, fake profiles, hacking, and obscene or threatening messages.",
    law: "Information Technology Act, 2000; Bharatiya Nyaya Sanhita, 2023; Bharatiya Sakshya Adhiniyam, 2023 for electronic evidence.",
    constitutionalRight:
      "Article 21 protects privacy, dignity, and personal liberty.",
    steps: [
      "Call 1930 quickly for financial cyber fraud.",
      "Freeze payment channels through your bank or UPI app where possible.",
      "Save screenshots, URLs, transaction IDs, account details, and chat records.",
      "File a complaint on the national cyber crime portal or at a police station.",
      "Do not delete evidence or negotiate with scammers."
    ],
    requiredDocuments: [
      "Transaction ID and bank statement",
      "Screenshots and URLs",
      "Phone numbers, emails, or profile links",
      "Device details, if relevant",
      "Identity proof",
      "Complaint acknowledgement"
    ],
    emergencyContacts: [{ name: "Cyber Crime Helpline", phone: "1930" }],
    disclaimer
  },
  {
    slug: "senior-citizen-rights",
    title: "Senior Citizen Rights",
    translationKey: "seniorCitizenRights",
    icon: "HeartHandshake",
    description: "Maintenance, protection",
    explanation:
      "Senior citizens can seek maintenance, protection from abuse, property support, medical help, and relief from neglect by children or relatives.",
    law: "Maintenance and Welfare of Parents and Senior Citizens Act, 2007; Bharatiya Nyaya Sanhita, 2023 where abuse or cheating is involved.",
    constitutionalRight:
      "Article 21 protects dignity and life. Article 41 guides public assistance in old age.",
    steps: [
      "Document neglect, abuse, financial exploitation, or property pressure.",
      "Call the senior citizen helpline for support.",
      "Approach the maintenance tribunal for monthly maintenance or protection.",
      "Contact police for threats, assault, or illegal property grabbing.",
      "Seek legal aid for property and maintenance documents."
    ],
    requiredDocuments: [
      "Age and identity proof",
      "Address proof",
      "Medical records",
      "Property documents, if relevant",
      "Bank records",
      "Evidence of neglect or abuse"
    ],
    emergencyContacts: [
      { name: "Senior Citizen Helpline", phone: "14567" },
      { name: "National Emergency", phone: "112" }
    ],
    disclaimer
  },
  {
    slug: "rti-help",
    title: "RTI Help",
    translationKey: "rtiHelp",
    icon: "FileSearch",
    description: "Right to Information application",
    explanation:
      "RTI helps citizens request information from public authorities about government records, decisions, schemes, spending, and services.",
    law: "Right to Information Act, 2005.",
    constitutionalRight:
      "Article 19 supports freedom of speech and expression, which includes the right to know in many public matters.",
    steps: [
      "Identify the correct public authority and public information officer.",
      "Write a clear request asking for records or information, not explanations or opinions.",
      "Pay the RTI fee or claim exemption if eligible.",
      "Track the 30-day response timeline.",
      "File first appeal if there is no reply or the response is incomplete."
    ],
    requiredDocuments: [
      "RTI application",
      "Fee proof or BPL proof if claiming exemption",
      "Address for reply",
      "Earlier application or appeal details, if any"
    ],
    emergencyContacts: [],
    disclaimer
  },
  {
    slug: "education-rights",
    title: "Education Rights",
    translationKey: "educationRights",
    icon: "GraduationCap",
    description: "Student rights, admission issues",
    explanation:
      "Education rights issues include admission denial, fee disputes, discrimination, school transfer certificates, unsafe school conditions, and scholarship problems.",
    law: "Right of Children to Free and Compulsory Education Act, 2009; University Grants Commission regulations; state education rules.",
    constitutionalRight:
      "Article 21A gives children aged 6 to 14 the right to free and compulsory education. Articles 14 and 15 protect equality and non-discrimination.",
    steps: [
      "Collect admission records, fee receipts, school notices, and written communication.",
      "Raise the issue with school or college administration in writing.",
      "Approach the education department, child rights commission, or university authority.",
      "For discrimination, harassment, or safety threats, seek urgent help from authorities.",
      "Use legal aid if the institution refuses lawful records or services."
    ],
    requiredDocuments: [
      "Student identity proof",
      "Admission records",
      "Fee receipts",
      "School or college notices",
      "Messages and emails",
      "Scholarship or category certificates, if relevant"
    ],
    emergencyContacts: [{ name: "Child Helpline", phone: "1098" }],
    disclaimer
  }
];

module.exports = { legalCategories, disclaimer };
