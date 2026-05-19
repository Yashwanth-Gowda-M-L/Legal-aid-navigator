const { disclaimer } = require("../data/legalCategories");

const guidanceRules = [
  {
    category: "FIR",
    keywords: ["fir", "police complaint", "theft", "assault", "crime", "missing", "threat"],
    relatedLaw: "Bharatiya Nagarik Suraksha Sanhita, 2023 and Bharatiya Nyaya Sanhita, 2023.",
    response:
      "For an FIR, prepare a clear written complaint with date, time, place, facts, accused details if known, and evidence. Submit it to the police station and ask for an acknowledgement or FIR copy.",
    steps: [
      "Write facts in chronological order.",
      "Attach evidence such as photos, videos, receipts, screenshots, or witness details.",
      "Submit at the police station and request acknowledgement.",
      "If refused, approach senior police officers or the magistrate."
    ],
    contacts: ["Police: 100", "National Emergency: 112"]
  },
  {
    category: "Property dispute",
    keywords: ["property", "land", "site", "house", "ownership", "khata", "mutation", "encroachment"],
    relatedLaw: "Transfer of Property Act, 1882; Registration Act, 1908; state land revenue laws.",
    response:
      "Property disputes usually depend on title documents, possession proof, survey records, and revenue entries. Avoid force and preserve all papers before sending notice or approaching authorities.",
    steps: [
      "Collect sale deed, tax receipts, encumbrance certificate, mutation records, and survey sketch.",
      "Check whether the issue is a revenue record issue, possession issue, or title dispute.",
      "Send a written notice where appropriate.",
      "Approach revenue authorities or civil court depending on the problem."
    ],
    contacts: ["Police: 100 for threats or forceful dispossession"]
  },
  {
    category: "Domestic violence",
    keywords: ["domestic violence", "husband beating", "dowry", "harassment", "abuse", "violence", "women safety"],
    relatedLaw: "Protection of Women from Domestic Violence Act, 2005; Bharatiya Nyaya Sanhita, 2023.",
    response:
      "Your immediate safety is most important. You can seek police help, protection orders, residence support, maintenance, medical support, and legal aid.",
    steps: [
      "Move to a safe place if there is immediate danger.",
      "Call 112 or 1091 for urgent support.",
      "Save medical records, photos, messages, and witness details.",
      "Approach police, a protection officer, magistrate, or legal services authority."
    ],
    contacts: ["National Emergency: 112", "Women Helpline: 1091"]
  },
  {
    category: "Consumer complaint",
    keywords: ["consumer", "refund", "faulty", "defective", "warranty", "ecommerce", "online order", "service problem"],
    relatedLaw: "Consumer Protection Act, 2019.",
    response:
      "For consumer complaints, first keep proof of purchase and communication. Ask the seller for a written remedy, then use the consumer helpline or consumer commission if unresolved.",
    steps: [
      "Keep invoice, payment proof, warranty, screenshots, and complaint records.",
      "Send a written complaint to the seller or service provider.",
      "Use the National Consumer Helpline or file before the consumer commission.",
      "Ask for refund, replacement, repair, or compensation."
    ],
    contacts: ["National Consumer Helpline: 1915"]
  },
  {
    category: "Rent issue",
    keywords: ["rent", "tenant", "landlord", "eviction", "deposit", "rental", "lease"],
    relatedLaw: "State Rent Control Acts; Transfer of Property Act, 1882; Indian Contract Act, 1872.",
    response:
      "For rent issues, check the agreement, notice period, rent proof, and deposit terms. Illegal lockouts or threats should be reported immediately.",
    steps: [
      "Review your rent agreement and notice clause.",
      "Collect rent receipts, bank proof, deposit proof, and messages.",
      "Respond to notices in writing.",
      "Contact police for illegal lockout or threats and approach the rent authority or court for civil relief."
    ],
    contacts: ["Police: 100 for threats or illegal lockout"]
  },
  {
    category: "Accident case",
    keywords: ["accident", "vehicle accident", "insurance", "injury", "compensation", "hit and run"],
    relatedLaw: "Motor Vehicles Act, 1988.",
    response:
      "In an accident case, medical treatment and police reporting are urgent. Preserve medical bills and insurance documents for claim or tribunal proceedings.",
    steps: [
      "Call ambulance and police.",
      "Get medical records and preserve bills.",
      "Collect FIR or accident report.",
      "Inform insurer quickly.",
      "Consider a Motor Accident Claims Tribunal claim for compensation."
    ],
    contacts: ["Ambulance: 108", "Police: 100"]
  },
  {
    category: "Cyber crime",
    keywords: ["cyber", "upi", "online fraud", "bank fraud", "otp", "hacked", "social media abuse", "scam"],
    relatedLaw: "Information Technology Act, 2000; Bharatiya Nyaya Sanhita, 2023.",
    response:
      "For cyber fraud, act quickly. Report financial fraud to 1930, preserve screenshots and transaction IDs, and file a complaint on the cyber crime portal or at a police station.",
    steps: [
      "Call 1930 immediately for financial fraud.",
      "Contact your bank or UPI app to block or freeze transactions.",
      "Save screenshots, transaction IDs, URLs, numbers, and profile links.",
      "File a cyber crime complaint."
    ],
    contacts: ["Cyber Crime Helpline: 1930"]
  },
  {
    category: "RTI",
    keywords: ["rti", "information", "public authority", "government records", "pio"],
    relatedLaw: "Right to Information Act, 2005.",
    response:
      "RTI applications should ask for specific records or information from a public authority. Avoid asking for explanations, opinions, or questions beginning with why.",
    steps: [
      "Identify the correct public authority.",
      "Ask precise questions seeking records or information.",
      "Pay the required fee or attach BPL proof if exempt.",
      "Track the 30-day timeline and file first appeal if needed."
    ],
    contacts: []
  },
  {
    category: "Employment issue",
    keywords: ["salary", "termination", "job", "employer", "employee", "pf", "labour", "workplace"],
    relatedLaw: "Industrial Disputes Act, 1947; Code on Wages, 2019; labour and shops establishment laws.",
    response:
      "Employment disputes need proof of work, salary, and communication. Try written escalation first, then approach the labour department or appropriate authority.",
    steps: [
      "Collect appointment letter, salary slips, bank statements, emails, and attendance proof.",
      "Send a written request to HR or employer.",
      "Approach labour department or labour commissioner if unresolved.",
      "Do not sign settlement papers under pressure without advice."
    ],
    contacts: []
  },
  {
    category: "Police arrest",
    keywords: ["arrest", "detained", "custody", "bail", "police took", "remand"],
    relatedLaw: "Article 22 of the Constitution; Bharatiya Nagarik Suraksha Sanhita, 2023.",
    response:
      "A person arrested has rights, including knowing the grounds of arrest, informing a relative or friend, medical examination where needed, and consulting a lawyer.",
    steps: [
      "Ask for the grounds of arrest.",
      "Request that a family member or friend be informed.",
      "Ask to speak with a lawyer.",
      "Note the time and place of arrest.",
      "Seek legal aid if you cannot afford a lawyer."
    ],
    contacts: ["Police: 100", "National Emergency: 112", "Legal aid: District Legal Services Authority"]
  },
  {
    category: "Family, divorce, maintenance, and custody",
    keywords: ["divorce", "maintenance", "alimony", "custody", "child custody", "marriage", "separation", "family court"],
    relatedLaw:
      "Hindu Marriage Act, 1955; Special Marriage Act, 1954; Family Courts Act, 1984; Bharatiya Nagarik Suraksha Sanhita, 2023 maintenance provisions where applicable.",
    rights: "Articles 14 and 21 protect equality, dignity, and personal liberty.",
    response:
      "For family disputes, document the marriage, income, children, residence, and incidents. Mediation may help when safe, but urgent violence or coercion should be reported immediately.",
    steps: [
      "Collect marriage proof, identity proof, address proof, income records, child documents, and previous notices.",
      "Write a clear timeline of separation, violence, financial neglect, or custody issues.",
      "Consider mediation only where there is no safety risk.",
      "Approach the family court, legal services authority, or a qualified family lawyer.",
      "For violence or threats, contact police or women helpline first."
    ],
    documents: ["Marriage proof", "Income proof", "Child birth certificate", "Address proof", "Messages or notices"],
    contacts: ["Women Helpline: 1091", "National Emergency: 112", "District Legal Services Authority"]
  },
  {
    category: "Workplace sexual harassment",
    keywords: ["sexual harassment", "workplace harassment", "posh", "boss harassment", "office harassment", "icc"],
    relatedLaw: "Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013.",
    rights: "Articles 14, 15, 19, and 21 protect equality, dignity, safe work, and personal liberty.",
    response:
      "Workplace sexual harassment can be reported to the Internal Committee. If there is assault, stalking, or threats, police remedies may also apply.",
    steps: [
      "Preserve emails, chats, call logs, CCTV references, witness names, and dates.",
      "File a written complaint to the Internal Committee within the legal timeline where possible.",
      "Ask for interim protection such as transfer, leave, or no-contact directions.",
      "If the act is criminal, file a police complaint or FIR.",
      "Seek legal aid or women commission support if the employer ignores the complaint."
    ],
    documents: ["Written complaint", "Screenshots", "Emails", "Witness details", "Employment proof"],
    contacts: ["Women Helpline: 1091", "Police: 100"]
  },
  {
    category: "Education and student rights",
    keywords: ["school", "college", "admission", "student", "education", "fees", "scholarship", "tc", "transfer certificate"],
    relatedLaw: "Right of Children to Free and Compulsory Education Act, 2009; UGC regulations; state education rules.",
    rights: "Article 21A protects free and compulsory education for children aged 6 to 14. Articles 14 and 15 protect equality.",
    response:
      "Education disputes usually need admission records, fee receipts, notices, and written communication with the institution.",
    steps: [
      "Ask the school or college for reasons in writing.",
      "Collect admission proof, fee receipts, notices, and messages.",
      "Approach the education department, university authority, child rights commission, or scholarship authority.",
      "For discrimination, violence, or child safety concerns, contact police or child helpline.",
      "Use legal aid if records or lawful services are refused."
    ],
    documents: ["Admission records", "Fee receipts", "Student ID", "Notices", "Scholarship documents"],
    contacts: ["Child Helpline: 1098", "District Education Officer"]
  },
  {
    category: "Senior citizen protection",
    keywords: ["senior citizen", "old parents", "maintenance parents", "elder abuse", "parent maintenance", "14567"],
    relatedLaw: "Maintenance and Welfare of Parents and Senior Citizens Act, 2007.",
    rights: "Article 21 protects dignity and life. Directive principles support care in old age.",
    response:
      "Senior citizens can seek maintenance, protection from abuse, and relief against neglect or pressure over property.",
    steps: [
      "Document neglect, abuse, property pressure, or financial exploitation.",
      "Call the senior citizen helpline for support.",
      "Approach the maintenance tribunal for maintenance and protection.",
      "Contact police for threats, assault, or cheating.",
      "Seek legal aid for property or maintenance proceedings."
    ],
    documents: ["Age proof", "Identity proof", "Medical records", "Property documents", "Evidence of neglect"],
    contacts: ["Senior Citizen Helpline: 14567", "National Emergency: 112"]
  },
  {
    category: "Cheque bounce and money recovery",
    keywords: ["cheque bounce", "dishonour", "money recovery", "loan not returned", "promissory note", "debt"],
    relatedLaw: "Negotiable Instruments Act, 1881; Indian Contract Act, 1872; civil recovery laws.",
    rights: "Article 300A protects property interests subject to law.",
    response:
      "Cheque bounce cases are time-sensitive. Keep the cheque return memo and act quickly with a legal notice.",
    steps: [
      "Collect the bounced cheque, bank return memo, loan proof, messages, and account statements.",
      "Send a statutory legal notice within the prescribed timeline.",
      "If payment is not made, file a complaint before the appropriate court within limitation.",
      "For non-cheque money recovery, consider civil suit, summary suit, arbitration, or settlement notice.",
      "Do not use threats or force for recovery."
    ],
    documents: ["Cheque", "Return memo", "Loan agreement", "Bank statement", "Legal notice copy"],
    contacts: ["District Legal Services Authority"]
  },
  {
    category: "Banking, insurance, and financial service dispute",
    keywords: ["bank", "insurance", "claim rejected", "loan", "credit card", "emi", "nbfc", "deducted", "banking ombudsman"],
    relatedLaw: "Consumer Protection Act, 2019; RBI ombudsman framework; Insurance Act and IRDAI grievance mechanisms.",
    rights: "Article 14 supports fair treatment by public authorities and regulated institutions.",
    response:
      "For banking or insurance disputes, first raise a written complaint with the institution and keep complaint numbers. Escalate to the regulator or consumer forum if unresolved.",
    steps: [
      "Collect policy, account statement, transaction IDs, claim forms, emails, and complaint numbers.",
      "Send a written complaint to the bank, NBFC, or insurer.",
      "Escalate to RBI Integrated Ombudsman or IRDAI grievance route where applicable.",
      "For loss or unfair service, consider a consumer complaint.",
      "For fraud, report immediately to bank and cyber helpline."
    ],
    documents: ["Policy or account records", "Transaction proof", "Complaint number", "Emails", "Identity proof"],
    contacts: ["Cyber Crime Helpline: 1930"]
  },
  {
    category: "Caste discrimination and atrocities",
    keywords: ["caste", "atrocity", "sc st", "discrimination", "untouchability", "caste abuse"],
    relatedLaw: "Scheduled Castes and Scheduled Tribes (Prevention of Atrocities) Act, 1989; Protection of Civil Rights Act, 1955; Bharatiya Nyaya Sanhita, 2023.",
    rights: "Articles 14, 15, 17, and 21 protect equality, non-discrimination, abolition of untouchability, and dignity.",
    response:
      "Caste-based abuse, violence, social boycott, or humiliation may require urgent police action and special protections under SC/ST law.",
    steps: [
      "Move to safety and call emergency services if there is danger.",
      "Preserve witness names, audio/video, messages, medical records, and location details.",
      "File a police complaint or FIR clearly mentioning caste-based words/actions and facts.",
      "Ask for protection, medical help, and victim compensation support where applicable.",
      "Contact legal services authority or SC/ST protection cell."
    ],
    documents: ["Identity proof", "Caste certificate if available", "Evidence", "Medical records", "Witness details"],
    contacts: ["Police: 100", "National Emergency: 112"]
  },
  {
    category: "Child labour, trafficking, and forced labour",
    keywords: ["child labour", "forced labour", "bonded labour", "trafficking", "minor working", "child abuse"],
    relatedLaw: "Child and Adolescent Labour law; Bonded Labour System (Abolition) Act, 1976; Bharatiya Nyaya Sanhita, 2023; Juvenile Justice Act.",
    rights: "Articles 23 and 24 prohibit forced labour and hazardous child labour. Article 21 protects dignity and life.",
    response:
      "Child labour, trafficking, and forced labour are serious issues. Immediate rescue and protection should be prioritised.",
    steps: [
      "Do not confront traffickers alone if it may endanger the person.",
      "Call child helpline or police and share exact location and facts.",
      "Preserve photos, address, employer details, vehicle details, and witness information.",
      "Ask authorities for rescue, medical care, shelter, and compensation procedures.",
      "Follow up with child welfare committee or labour department."
    ],
    documents: ["Location details", "Photos if safe", "Employer details", "Witness details", "Age proof if available"],
    contacts: ["Child Helpline: 1098", "Police: 100", "National Emergency: 112"]
  },
  {
    category: "Medical negligence and patient rights",
    keywords: ["medical negligence", "doctor negligence", "hospital", "wrong treatment", "patient rights", "medical records"],
    relatedLaw: "Consumer Protection Act, 2019; National Medical Commission rules; clinical establishment rules where applicable.",
    rights: "Article 21 protects life, dignity, and emergency medical care.",
    response:
      "Medical negligence needs records and expert review. Ask for complete medical records and avoid relying only on verbal assurances.",
    steps: [
      "Request discharge summary, test reports, prescriptions, consent forms, bills, and case sheet copies.",
      "Write down dates, doctors, treatment steps, and harm suffered.",
      "Seek a second medical opinion.",
      "Complain to hospital grievance cell, medical council, or consumer commission as appropriate.",
      "For immediate danger or refusal of emergency treatment, contact emergency services."
    ],
    documents: ["Medical records", "Bills", "Consent forms", "Reports", "Second opinion"],
    contacts: ["Ambulance: 108", "National Emergency: 112"]
  },
  {
    category: "Public services, certificates, and government delay",
    keywords: ["certificate", "ration card", "aadhaar", "pension", "government delay", "municipal", "bbmp", "revenue office", "khata delay"],
    relatedLaw: "Right to Information Act, 2005; state public service guarantee laws; administrative law principles.",
    rights: "Articles 14 and 21 support non-arbitrary public administration and dignity.",
    response:
      "For government delay, keep acknowledgements and use written escalation. RTI can help find file status and responsible officer.",
    steps: [
      "Collect application receipt, acknowledgement number, and all submitted documents.",
      "File a written reminder to the office and ask for status.",
      "Use RTI to ask file movement, officer name, reason for delay, and timeline.",
      "Escalate to senior officer, grievance portal, ombudsman, or court remedy if needed.",
      "Keep every acknowledgement safely."
    ],
    documents: ["Application copy", "Acknowledgement", "Identity proof", "Address proof", "Previous replies"],
    contacts: ["District Legal Services Authority"]
  },
  {
    category: "Defamation, privacy, and social media abuse",
    keywords: ["defamation", "privacy", "fake post", "morphed photo", "social media", "reputation", "blackmail"],
    relatedLaw: "Bharatiya Nyaya Sanhita, 2023; Information Technology Act, 2000; civil defamation principles.",
    rights: "Article 21 protects dignity and privacy. Article 19 speech rights are subject to reasonable restrictions.",
    response:
      "Online abuse can involve both cyber complaint and civil/criminal remedies. Preserve evidence before requesting takedown.",
    steps: [
      "Take screenshots with URL, date, time, profile link, and platform details.",
      "Do not delete original messages or posts if they are evidence.",
      "Report on the platform and file cyber complaint or police complaint where needed.",
      "For reputation harm, consider legal notice or defamation remedy.",
      "For blackmail or intimate image threats, seek urgent police help."
    ],
    documents: ["Screenshots", "URLs", "Profile links", "Chat records", "Witness details"],
    contacts: ["Cyber Crime Helpline: 1930", "Police: 100"]
  }
];

const generalGuidance = {
  category: "General legal information",
  relatedLaw:
    "Indian Constitution, Bharatiya Nyaya Sanhita, Bharatiya Nagarik Suraksha Sanhita, Bharatiya Sakshya Adhiniyam, civil laws, consumer law, labour law, family law, property law, cyber law, and state-specific rules may apply depending on the facts.",
  rights:
    "Relevant constitutional protections may include Articles 14, 19, 21, 22, 23, 24, 32, 39A, 21A, 17, and 300A depending on the issue.",
  response:
    "Please describe the real-world issue with place, date, people involved, what happened, what evidence exists, and whether there is any emergency. I can map it to common Indian constitutional rights, acts, authorities, documents, and practical next steps.",
  steps: [
    "Write the facts in date order.",
    "Collect identity proof, notices, receipts, screenshots, photos, and witness details.",
    "Use emergency services if there is danger to life or safety.",
    "Identify whether the issue is criminal, civil, family, consumer, labour, property, cyber, education, RTI, or government-service related.",
    "Consult a qualified lawyer or legal services authority for serious cases."
  ],
  documents: ["Identity proof", "Address proof", "Timeline", "Evidence", "Notices or acknowledgements"],
  contacts: ["National Emergency: 112"]
};

const getLegalGuidance = (question = "") => {
  const normalized = question.toLowerCase();
  const scoredRules = guidanceRules
    .map((item) => ({
      item,
      score: item.keywords.reduce((total, keyword) => total + (normalized.includes(keyword) ? keyword.length : 0), 0)
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score);
  const rule = scoredRules[0]?.item || generalGuidance;

  const responseText = [
    rule.response,
    "",
    "Steps to follow:",
    ...rule.steps.map((step, index) => `${index + 1}. ${step}`),
    "",
    `Law involved: ${rule.relatedLaw}`,
    rule.rights ? `Constitutional rights: ${rule.rights}` : "",
    rule.documents?.length ? `Helpful documents: ${rule.documents.join(", ")}` : "",
    rule.contacts.length ? `Useful contacts: ${rule.contacts.join(", ")}` : "",
    "",
    disclaimer
  ]
    .filter(Boolean)
    .join("\n");

  return {
    category: rule.category,
    answer: rule.response,
    steps: rule.steps,
    relatedLaw: rule.relatedLaw,
    rights: rule.rights || "",
    documents: rule.documents || [],
    contacts: rule.contacts,
    disclaimer,
    responseText
  };
};

module.exports = { getLegalGuidance };
