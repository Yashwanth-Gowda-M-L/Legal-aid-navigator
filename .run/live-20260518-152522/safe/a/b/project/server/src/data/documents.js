const documents = [
  {
    slug: "fir-request-format",
    title: "FIR Request Format",
    description: "A simple format for requesting registration of an FIR at a police station.",
    category: "Police & FIR Help",
    template: [
      "To,",
      "The Station House Officer,",
      "[Police Station Name], [City]",
      "",
      "Subject: Request for registration of FIR",
      "",
      "I, [Your Name], request registration of an FIR regarding [brief incident]. The incident happened on [date] at [place]. The persons involved are [names if known]. Evidence available includes [documents/photos/videos/witnesses].",
      "",
      "Please register my FIR and provide an acknowledgement copy.",
      "",
      "Name: [Your Name]",
      "Address: [Your Address]",
      "Mobile: [Phone Number]",
      "Signature: [Signature]"
    ]
  },
  {
    slug: "police-complaint-format",
    title: "Police Complaint Format",
    description: "A general complaint format for threats, missing property, harassment, or local issues.",
    category: "Police & FIR Help",
    template: [
      "Subject: Police complaint regarding [issue]",
      "",
      "Respected Sir/Madam,",
      "I wish to submit this complaint regarding [facts in chronological order]. The incident took place at [place] on [date/time]. I request you to take necessary action and provide an acknowledgement.",
      "",
      "Attached documents: [list evidence]",
      "Complainant: [name, address, phone, email]"
    ]
  },
  {
    slug: "consumer-complaint-format",
    title: "Consumer Complaint Format",
    description: "A consumer complaint outline for refund, replacement, compensation, or service deficiency.",
    category: "Consumer Complaints",
    template: [
      "Before the District Consumer Disputes Redressal Commission",
      "",
      "Complainant: [Your Name and Address]",
      "Opposite Party: [Seller/Service Provider Name and Address]",
      "",
      "Facts: [purchase/service details, date, amount, defect or deficiency]",
      "Relief sought: [refund/replacement/compensation/costs]",
      "Documents: [invoice, warranty, payment proof, emails, photos]",
      "",
      "Verification: I state that the facts above are true to my knowledge."
    ]
  },
  {
    slug: "rti-application-format",
    title: "RTI Application Format",
    description: "A citizen-friendly Right to Information application format.",
    category: "RTI Help",
    template: [
      "To,",
      "The Public Information Officer,",
      "[Public Authority Name]",
      "",
      "Subject: Application under the Right to Information Act, 2005",
      "",
      "Please provide the following information:",
      "1. [Specific information requested]",
      "2. [Specific information requested]",
      "",
      "Application fee: [details]",
      "Applicant name and address: [details]"
    ]
  },
  {
    slug: "rental-agreement-checklist",
    title: "Rental Agreement Checklist",
    description: "A checklist of important terms to verify before signing a rental agreement.",
    category: "Tenant / Rent Issues",
    template: [
      "Parties: landlord and tenant names with ID proof",
      "Property address and permitted use",
      "Rent amount, due date, payment mode",
      "Security deposit and refund timeline",
      "Lock-in period and notice period",
      "Repairs and maintenance responsibility",
      "Utility payments",
      "Restrictions and house rules",
      "Registration and stamp duty where required"
    ]
  },
  {
    slug: "legal-notice-sample",
    title: "Legal Notice Sample",
    description: "A basic notice structure for civil disputes before formal action.",
    category: "General",
    template: [
      "Subject: Legal notice regarding [issue]",
      "",
      "Under instructions from my client [name], I call upon you to [specific demand] within [number] days from receipt of this notice.",
      "",
      "Facts: [brief facts and dates]",
      "Demand: [payment, performance, refund, stop action, handover documents]",
      "Consequence: My client reserves the right to take appropriate legal action.",
      "",
      "Sender details: [name, address, contact]"
    ]
  },
  {
    slug: "domestic-violence-complaint-format",
    title: "Domestic Violence Complaint Format",
    description: "A complaint outline for seeking protection and support in domestic violence matters.",
    category: "Women Safety",
    template: [
      "To,",
      "The Protection Officer / Police Station / Magistrate",
      "",
      "Subject: Complaint under the Protection of Women from Domestic Violence Act, 2005",
      "",
      "I, [name], submit that I have faced [physical/verbal/emotional/economic/sexual abuse] from [person]. Details of incidents are [dates, places, facts]. I request protection, residence, maintenance, medical help, and other lawful relief.",
      "",
      "Emergency contact: [trusted person]",
      "Attachments: [medical records, photos, messages, witnesses]"
    ]
  },
  {
    slug: "accident-insurance-claim-checklist",
    title: "Accident Insurance Claim Checklist",
    description: "A checklist for motor accident and insurance claim preparation.",
    category: "Accident Compensation",
    template: [
      "FIR or police accident report",
      "Medical records and bills",
      "Insurance policy copy",
      "Vehicle registration certificate",
      "Driving licence",
      "Photos of vehicle and accident spot",
      "Repair estimate or bills",
      "Income proof for compensation claim",
      "Disability certificate, if applicable"
    ]
  }
];

module.exports = documents;
