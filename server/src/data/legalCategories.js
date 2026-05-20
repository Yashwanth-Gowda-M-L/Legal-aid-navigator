const disclaimer =
  "This platform provides basic legal information, not professional legal advice. Please consult a qualified lawyer for serious cases.";

const categories = [
  {
    slug: "family-issues",
    translationKey: "familyIssues",
    title: "Family Issues",
    description: "Divorce, custody, marriage",
    icon: "Users",
    explanation:
      "Family matters can include marriage registration, divorce, maintenance, child custody, adoption concerns, and domestic relationship disputes. Start by collecting documents and understanding whether mediation, family court, police help, or protection services are needed.",
    law:
      "Hindu Marriage Act, 1955; Special Marriage Act, 1954; Family Courts Act, 1984; Bharatiya Nagarik Suraksha Sanhita, 2023 where maintenance or complaint support is needed.",
    constitutionalRight: "Article 14 protects equality before law and Article 21 protects dignity, life, and personal liberty.",
    steps: [
      "Write a timeline of marriage, separation, incidents, money issues, and child-related facts.",
      "Collect marriage proof, identity proof, address proof, income records, and child documents.",
      "Try mediation only when it is safe and voluntary.",
      "Approach family court, a protection officer, police, or legal services authority depending on the issue.",
      "Consult a qualified family lawyer for court filings or urgent orders."
    ],
    requiredDocuments: ["Identity proof", "Marriage proof", "Address proof", "Income proof", "Child documents", "Messages or notices"],
    emergencyContacts: [
      { name: "Women Helpline", phone: "1091" },
      { name: "National Emergency", phone: "112" }
    ]
  },
  {
    slug: "property-disputes",
    translationKey: "propertyDisputes",
    title: "Property Disputes",
    description: "Land issues, ownership",
    icon: "Landmark",
    explanation:
      "Property disputes may involve ownership, boundaries, inheritance, illegal occupation, sale agreements, or mutation records. Most cases depend heavily on documents, possession proof, and local land records.",
    law: "Transfer of Property Act, 1882; Registration Act, 1908; Specific Relief Act, 1963; state land revenue laws.",
    constitutionalRight: "Article 300A says no person shall be deprived of property except by authority of law.",
    steps: [
      "Collect sale deed, gift deed, partition deed, tax receipts, khata or mutation records, and encumbrance certificate.",
      "Check whether the issue is about title, possession, boundary, revenue entry, or inheritance.",
      "Avoid forceful action and preserve proof of possession.",
      "Send a written notice where appropriate.",
      "Approach revenue authorities, police for threats, or civil court depending on the facts."
    ],
    requiredDocuments: ["Sale deed", "Encumbrance certificate", "Tax paid receipts", "Khata or mutation records", "Survey sketch", "Photos or notices"],
    emergencyContacts: [{ name: "Police", phone: "100" }]
  },
  {
    slug: "consumer-complaints",
    translationKey: "consumerComplaints",
    title: "Consumer Complaints",
    description: "Refunds, faulty products",
    icon: "ShoppingBag",
    explanation:
      "Consumer complaints cover defective goods, deficient services, delayed refunds, misleading advertisements, unfair charges, warranty refusal, and e-commerce disputes.",
    law: "Consumer Protection Act, 2019; Consumer Protection (E-Commerce) Rules, 2020 where online purchases are involved.",
    constitutionalRight: "Article 14 supports fair treatment, and consumer law protects the right to be informed and seek redressal.",
    steps: [
      "Keep invoice, payment proof, delivery details, warranty card, photos, and complaint records.",
      "Raise a written complaint with the seller or service provider.",
      "Use the National Consumer Helpline if the seller does not resolve it.",
      "File a consumer complaint before the appropriate consumer commission if needed.",
      "Ask for refund, repair, replacement, compensation, or removal of unfair charges."
    ],
    requiredDocuments: ["Invoice", "Payment proof", "Warranty card", "Screenshots", "Complaint number", "Product photos"],
    emergencyContacts: [{ name: "National Consumer Helpline", phone: "1915" }]
  },
  {
    slug: "women-safety",
    translationKey: "womenSafety",
    title: "Women Safety",
    description: "Harassment, violence",
    icon: "ShieldCheck",
    explanation:
      "Women safety cases may include domestic violence, stalking, workplace harassment, dowry harassment, sexual assault, threats, or online abuse. Immediate safety and evidence preservation come first.",
    law:
      "Protection of Women from Domestic Violence Act, 2005; Sexual Harassment of Women at Workplace Act, 2013; Bharatiya Nyaya Sanhita, 2023.",
    constitutionalRight: "Articles 14, 15, 19, and 21 protect equality, dignity, freedom, safety, and personal liberty.",
    steps: [
      "Move to a safe place if there is immediate danger.",
      "Call emergency services or women helpline for urgent support.",
      "Preserve medical records, photos, messages, call logs, and witness details.",
      "File a police complaint or approach a protection officer where needed.",
      "Seek legal aid for protection orders, residence orders, maintenance, or workplace remedies."
    ],
    requiredDocuments: ["Identity proof", "Medical records", "Photos", "Messages", "Call logs", "Witness details"],
    emergencyContacts: [
      { name: "Women Helpline", phone: "1091" },
      { name: "National Emergency", phone: "112" },
      { name: "Police", phone: "100" }
    ]
  },
  {
    slug: "police-fir-help",
    translationKey: "policeFirHelp",
    title: "Police & FIR Help",
    description: "FIR, complaints, arrests",
    icon: "FileSearch",
    explanation:
      "Police help may be needed for FIR registration, written complaints, threats, arrest concerns, missing persons, or refusal to accept a complaint. Keep acknowledgement copies and facts in date order.",
    law: "Bharatiya Nagarik Suraksha Sanhita, 2023; Bharatiya Nyaya Sanhita, 2023; Bharatiya Sakshya Adhiniyam, 2023.",
    constitutionalRight: "Article 21 protects fair procedure and Article 22 protects safeguards against arrest and detention.",
    steps: [
      "Write the complaint with date, time, place, facts, accused details if known, and evidence.",
      "Submit it to the police station and ask for acknowledgement or FIR copy.",
      "If refused, approach senior police officers in writing.",
      "For serious refusal, approach the magistrate or legal services authority.",
      "If arrested, ask for grounds of arrest and to contact a lawyer or family member."
    ],
    requiredDocuments: ["Written complaint", "Identity proof", "Photos or videos", "Screenshots", "Witness details", "Medical records if any"],
    emergencyContacts: [
      { name: "Police", phone: "100" },
      { name: "National Emergency", phone: "112" }
    ]
  },
  {
    slug: "employment-issues",
    translationKey: "employmentIssues",
    title: "Employment Issues",
    description: "Salary, termination, rights",
    icon: "BriefcaseBusiness",
    explanation:
      "Employment issues include unpaid salary, illegal termination, contract disputes, PF or ESI problems, unsafe workplace, harassment, and pressure to resign. Written records are important.",
    law: "Code on Wages, 2019; Industrial Disputes Act, 1947; state Shops and Establishments laws; labour welfare laws.",
    constitutionalRight: "Articles 14, 19, 21, and 23 support equality, livelihood, dignity, and protection from forced labour.",
    steps: [
      "Collect appointment letter, salary slips, bank statements, attendance proof, and emails.",
      "Send a written request to HR or employer.",
      "Do not sign settlement or resignation papers under pressure.",
      "Approach the labour department or labour commissioner if unresolved.",
      "Consult a labour lawyer or legal services authority for termination or dues claims."
    ],
    requiredDocuments: ["Appointment letter", "Salary slips", "Bank statements", "Attendance proof", "Emails", "Termination letter"],
    emergencyContacts: []
  },
  {
    slug: "tenant-rent-issues",
    translationKey: "tenantRentIssues",
    title: "Tenant / Rent Issues",
    description: "Eviction, rent agreements",
    icon: "Home",
    explanation:
      "Tenant and rent issues may include eviction notice, deposit refund, lockout threats, repairs, rent increase, or unclear agreement terms. Keep rent proof and communicate in writing.",
    law: "State Rent Control Acts; Transfer of Property Act, 1882; Indian Contract Act, 1872.",
    constitutionalRight: "Article 21 protects dignity and shelter-related interests under fair legal procedure.",
    steps: [
      "Review the rent agreement, notice period, deposit clause, and repair obligations.",
      "Collect rent receipts, bank transfers, deposit proof, messages, and notices.",
      "Reply to notices in writing and keep acknowledgement.",
      "Do not use force or illegal lockout.",
      "Approach police for threats or lockout, and rent authority or court for civil relief."
    ],
    requiredDocuments: ["Rent agreement", "Rent receipts", "Deposit proof", "Bank records", "Messages", "Eviction notice"],
    emergencyContacts: [{ name: "Police", phone: "100" }]
  },
  {
    slug: "accident-compensation",
    translationKey: "accidentCompensation",
    title: "Accident Compensation",
    description: "Claims, insurance help",
    icon: "Ambulance",
    explanation:
      "Accident compensation may cover medical expenses, disability, lost income, vehicle damage, insurance claims, and Motor Accident Claims Tribunal cases.",
    law: "Motor Vehicles Act, 1988; insurance law and tribunal procedure.",
    constitutionalRight: "Article 21 protects life, emergency care, dignity, and fair compensation-related procedure.",
    steps: [
      "Call ambulance and police immediately after the accident.",
      "Get medical treatment and preserve all records and bills.",
      "Collect FIR, accident report, vehicle details, insurance policy, and witness details.",
      "Inform the insurer quickly.",
      "Consider a Motor Accident Claims Tribunal claim for injury, death, disability, or loss."
    ],
    requiredDocuments: ["FIR or accident report", "Medical bills", "Discharge summary", "Insurance policy", "Vehicle documents", "Income proof"],
    emergencyContacts: [
      { name: "Ambulance", phone: "108" },
      { name: "Police", phone: "100" }
    ]
  },
  {
    slug: "cyber-crime",
    translationKey: "cyberCrime",
    title: "Cyber Crime",
    description: "Online fraud, UPI fraud, social media abuse",
    icon: "LockKeyhole",
    explanation:
      "Cyber crime includes online financial fraud, UPI scams, bank fraud, hacking, fake profiles, blackmail, and social media abuse. Fast reporting can help freeze money trails.",
    law: "Information Technology Act, 2000; Bharatiya Nyaya Sanhita, 2023; Bharatiya Sakshya Adhiniyam, 2023.",
    constitutionalRight: "Article 21 protects dignity and privacy. Article 19 rights are subject to lawful restrictions for abuse or harm.",
    steps: [
      "Call 1930 immediately for online financial fraud.",
      "Contact your bank or UPI app to block or freeze transactions.",
      "Save screenshots, transaction IDs, URLs, numbers, and profile links.",
      "File a complaint on the cyber crime portal or at a police station.",
      "Do not share OTPs, passwords, or remote access apps."
    ],
    requiredDocuments: ["Screenshots", "Transaction IDs", "Bank statement", "Phone numbers", "Profile links", "Complaint acknowledgement"],
    emergencyContacts: [{ name: "Cyber Crime Helpline", phone: "1930" }]
  },
  {
    slug: "senior-citizen-rights",
    translationKey: "seniorCitizenRights",
    title: "Senior Citizen Rights",
    description: "Maintenance, protection",
    icon: "HeartHandshake",
    explanation:
      "Senior citizens can seek maintenance, protection from abuse, medical support, and relief against neglect, harassment, or property pressure.",
    law: "Maintenance and Welfare of Parents and Senior Citizens Act, 2007; Bharatiya Nyaya Sanhita, 2023 where threats or abuse are involved.",
    constitutionalRight: "Article 21 protects dignity and life. Directive principles support care and protection in old age.",
    steps: [
      "Document neglect, abuse, threats, or property pressure.",
      "Call senior citizen helpline for support.",
      "Approach the maintenance tribunal for maintenance and protection.",
      "Contact police for threats, assault, cheating, or illegal confinement.",
      "Use legal aid for maintenance, property, or protection proceedings."
    ],
    requiredDocuments: ["Age proof", "Identity proof", "Medical records", "Property documents", "Evidence of neglect", "Bank details"],
    emergencyContacts: [
      { name: "Senior Citizen Helpline", phone: "14567" },
      { name: "National Emergency", phone: "112" }
    ]
  },
  {
    slug: "rti-help",
    translationKey: "rtiHelp",
    title: "RTI Help",
    description: "Right to Information application",
    icon: "BookOpenCheck",
    explanation:
      "RTI helps citizens request government records, public decisions, scheme details, spending information, file status, and public service records. Ask for specific records rather than opinions.",
    law: "Right to Information Act, 2005.",
    constitutionalRight: "Article 19 supports access to information connected with democratic participation and accountability.",
    steps: [
      "Identify the correct public authority and Public Information Officer.",
      "Ask for specific records, dates, file status, copies, or certified information.",
      "Pay the required fee or attach BPL proof if exempt.",
      "Track the 30-day timeline.",
      "File first appeal if information is refused, delayed, or incomplete."
    ],
    requiredDocuments: ["RTI application", "Identity details", "Fee proof", "BPL proof if applicable", "Previous application number", "Appeal papers"],
    emergencyContacts: []
  },
  {
    slug: "education-rights",
    translationKey: "educationRights",
    title: "Education Rights",
    description: "Student rights, admission issues",
    icon: "GraduationCap",
    explanation:
      "Education issues include admission denial, fee disputes, discrimination, unsafe school conditions, scholarship problems, transfer certificate refusal, and child education rights.",
    law: "Right of Children to Free and Compulsory Education Act, 2009; UGC regulations; state education rules.",
    constitutionalRight: "Article 21A protects free and compulsory education for children aged 6 to 14. Articles 14 and 15 protect equality.",
    steps: [
      "Ask the school, college, or authority for reasons in writing.",
      "Collect admission records, fee receipts, notices, ID card, and messages.",
      "Approach the education department, university authority, child rights commission, or scholarship authority.",
      "For child safety or discrimination, contact police or child helpline where needed.",
      "Use legal aid if lawful education services or records are refused."
    ],
    requiredDocuments: ["Admission records", "Fee receipts", "Student ID", "Notices", "Scholarship papers", "Transfer certificate request"],
    emergencyContacts: [{ name: "Child Helpline", phone: "1098" }]
  }
].map((category) => ({
  ...category,
  disclaimer
}));

module.exports = {
  categories,
  disclaimer
};
