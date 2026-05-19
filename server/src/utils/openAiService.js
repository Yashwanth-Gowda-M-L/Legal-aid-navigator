const {
  generateLlmCompletion,
  getConfiguredApiKey,
  testLlmConnection
} = require("./llmService");

const FALLBACK_DISCLAIMER =
  "This platform provides basic legal information, not professional legal advice. Please consult a qualified lawyer for serious cases.";
const ALLOWED_CATEGORY_ICONS = [
  "AlertTriangle",
  "Ambulance",
  "BadgeHelp",
  "BookOpenCheck",
  "BriefcaseBusiness",
  "Building2",
  "ClipboardList",
  "FileCheck2",
  "FileSearch",
  "GraduationCap",
  "HeartHandshake",
  "Home",
  "Landmark",
  "LifeBuoy",
  "LockKeyhole",
  "MessageCircle",
  "Phone",
  "Scale",
  "ShieldCheck",
  "ShoppingBag",
  "UserRound",
  "Users"
];

const normalizeText = (value, fallback = "") => {
  if (typeof value === "string") {
    return value.trim();
  }

  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }

  return fallback;
};

const toSlug = (value, fallback = "legal-issue") => {
  const source = normalizeText(value, fallback)
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return source || fallback;
};

const normalizeList = (value) => {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item) => normalizeText(item))
    .filter(Boolean)
    .slice(0, 8);
};

const normalizeEmergencyContacts = (value) => {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item) => {
      if (typeof item === "string") {
        const [name, ...phoneParts] = item.split(":");
        return {
          name: normalizeText(name, "Emergency contact"),
          phone: normalizeText(phoneParts.join(":"))
        };
      }

      if (!item || typeof item !== "object") {
        return null;
      }

      return {
        name: normalizeText(item.name, "Emergency contact"),
        phone: normalizeText(item.phone || item.number || item.contact)
      };
    })
    .filter((item) => item && item.name)
    .slice(0, 5);
};

const buildResponseText = ({ answer, steps, relatedLaw, rights, documents, contacts, disclaimer }) =>
  [
    answer,
    "",
    steps.length ? "Steps to follow:" : "",
    ...steps.map((step, index) => `${index + 1}. ${step}`),
    "",
    relatedLaw ? `Law involved: ${relatedLaw}` : "",
    rights ? `Constitutional rights: ${rights}` : "",
    documents.length ? `Helpful documents: ${documents.join(", ")}` : "",
    contacts.length ? `Useful contacts: ${contacts.join(", ")}` : "",
    "",
    disclaimer
  ]
    .filter(Boolean)
    .join("\n");

const normalizeGuidance = (payload = {}, metadata = {}) => {
  const category = normalizeText(payload.category, "General legal information");
  const answer = normalizeText(
    payload.answer,
    "I can provide basic legal information for common citizen issues in India. Please share the facts, timeline, place, documents, and whether there is any emergency."
  );
  const steps = normalizeList(payload.steps);
  const relatedLaw = normalizeText(
    payload.relatedLaw,
    "Indian constitutional, criminal, civil, consumer, labour, family, property, cyber, and state-specific laws may apply depending on the facts."
  );
  const rights = normalizeText(payload.rights);
  const documents = normalizeList(payload.documents);
  const contacts = normalizeList(payload.contacts);
  const disclaimer = FALLBACK_DISCLAIMER;

  return {
    category,
    answer,
    steps,
    relatedLaw,
    rights,
    documents,
    contacts,
    disclaimer,
    source: metadata.provider || "llm",
    model: metadata.model || "",
    temperature: metadata.temperature,
    responseText: buildResponseText({
      answer,
      steps,
      relatedLaw,
      rights,
      documents,
      contacts,
      disclaimer
    })
  };
};

const buildAnalystContextText = (analystContext) => {
  if (!analystContext || typeof analystContext !== "object") {
    return "";
  }

  const labels = Array.isArray(analystContext.labels)
    ? analystContext.labels
        .slice(0, 5)
        .map((item) => `${item.label}${typeof item.score === "number" ? ` (${item.score.toFixed(2)})` : ""}`)
        .join(", ")
    : "";
  const hints = Array.isArray(analystContext.promptHints) ? analystContext.promptHints.slice(0, 6).join("; ") : "";

  return [
    analystContext.engine ? `Analyst engine: ${analystContext.engine}` : "",
    typeof analystContext.tokenCount === "number" ? `Token count: ${analystContext.tokenCount}` : "",
    labels ? `Likely legal labels: ${labels}` : "",
    hints ? `Analyst hints: ${hints}` : ""
  ]
    .filter(Boolean)
    .join("\n");
};

const getLegalAssistantSystemPrompt = (analystContext) => {
  const analystContextText = buildAnalystContextText(analystContext);

  return `You are "Legal Assistant" for Legal Aid Navigator for Common Citizens.
You help common citizens in India understand basic legal information, rights, authorities, documents, and next steps.
Use simple language. Be empathetic, practical, and safety-first.
Cover Indian constitutional rights and Indian laws where relevant, including the Constitution of India, Consumer Protection Act 2019, Protection of Women from Domestic Violence Act 2005, Right to Information Act 2005, Motor Vehicles Act 1988, Information Technology Act 2000, Bharatiya Nyaya Sanhita 2023, Bharatiya Nagarik Suraksha Sanhita 2023, and Bharatiya Sakshya Adhiniyam 2023.
Do not invent exact section numbers if unsure. Say "may apply" where facts are incomplete.
For emergencies, mention appropriate helplines. For serious cases, recommend a qualified lawyer or legal services authority.
${analystContextText ? `Use this optional local open-source analyst context as weak signal, not as law:\n${analystContextText}\n` : ""}
Return only valid JSON with this exact shape:
{
  "category": "short category",
  "answer": "clear explanation",
  "steps": ["actionable step"],
  "relatedLaw": "laws or acts involved",
  "rights": "constitutional rights involved",
  "documents": ["required or helpful document"],
  "contacts": ["contact label: phone or authority"]
}`;
};

const parseJsonContent = (content) => {
  if (!content) {
    return null;
  }

  try {
    return JSON.parse(content);
  } catch (error) {
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw error;
    }
    return JSON.parse(jsonMatch[0]);
  }
};

const normalizeCategory = (payload = {}, index = 0, requestedSlug = "", metadata = {}) => {
  const title = normalizeText(payload.title, normalizeText(requestedSlug).replace(/-/g, " ") || "Legal issue");
  const slug = toSlug(payload.slug || requestedSlug || title, `legal-issue-${index + 1}`);
  const icon = ALLOWED_CATEGORY_ICONS.includes(payload.icon) ? payload.icon : "Scale";
  const steps = normalizeList(payload.steps);
  const requiredDocuments = normalizeList(payload.requiredDocuments || payload.documents);

  return {
    slug,
    title,
    translationKey: normalizeText(payload.translationKey),
    icon,
    description: normalizeText(payload.description, "AI-generated legal guidance for common citizen issues."),
    explanation: normalizeText(
      payload.explanation,
      "Describe the facts clearly, preserve documents and evidence, and contact the right authority or a qualified lawyer for case-specific advice."
    ),
    law: normalizeText(
      payload.law || payload.relatedLaw,
      "Indian constitutional, criminal, civil, consumer, labour, family, property, cyber, and state-specific laws may apply depending on the facts."
    ),
    constitutionalRight: normalizeText(
      payload.constitutionalRight || payload.rights,
      "Relevant constitutional protections may include equality before law, dignity, life, personal liberty, legal aid, information rights, and other protections depending on the facts."
    ),
    steps: steps.length
      ? steps
      : [
          "Write a clear timeline with dates, place, people involved, and what happened.",
          "Collect identity proof, notices, receipts, screenshots, photos, messages, and witness details.",
          "Use emergency services immediately if safety, health, liberty, violence, or fraud is urgent.",
          "Contact the correct authority, legal services authority, helpline, or a qualified lawyer."
        ],
    requiredDocuments: requiredDocuments.length
      ? requiredDocuments
      : ["Identity proof", "Address proof", "Written complaint or application", "Receipts, notices, screenshots, photos, or messages"],
    emergencyContacts: normalizeEmergencyContacts(payload.emergencyContacts || payload.contacts),
    disclaimer: FALLBACK_DISCLAIMER,
    source: metadata.provider || "llm",
    model: metadata.model || "",
    temperature: metadata.temperature
  };
};

const normalizeCategories = (payload = {}, metadata = {}) => {
  const items = Array.isArray(payload) ? payload : payload.categories;

  if (!Array.isArray(items)) {
    return [];
  }

  const seenSlugs = new Set();

  return items
    .map((item, index) => normalizeCategory(item, index, "", metadata))
    .filter((item) => {
      if (seenSlugs.has(item.slug)) {
        return false;
      }

      seenSlugs.add(item.slug);
      return item.title && item.slug;
    })
    .slice(0, 16);
};

const categorySchemaInstruction = `Return only valid JSON. Use this exact shape:
{
  "categories": [
    {
      "slug": "url-friendly-slug",
      "title": "short citizen-facing title",
      "translationKey": "",
      "icon": "one of: ${ALLOWED_CATEGORY_ICONS.join(", ")}",
      "description": "one short card description",
      "explanation": "plain-language overview",
      "law": "Indian laws or acts involved",
      "constitutionalRight": "constitutional rights involved",
      "steps": ["practical step"],
      "requiredDocuments": ["document name"],
      "emergencyContacts": [{ "name": "contact name", "phone": "phone or authority" }]
    }
  ]
}`;

async function generateLegalGuidance(message, analystContext = null) {
  const result = await generateLlmCompletion({
    task: "legal_guidance",
    expectsJson: true,
    maxTokens: 1100,
      messages: [
        { role: "system", content: getLegalAssistantSystemPrompt(analystContext) },
        { role: "user", content: normalizeText(message) }
      ]
  });

  if (!result.ok) {
    console.warn("LLM guidance unavailable.", result.message);
    return null;
  }

  try {
    return normalizeGuidance(parseJsonContent(result.content), result);
  } catch (error) {
    console.warn("LLM guidance JSON parsing failed.", error.message);
    return null;
  }
}

async function testOpenAiConnection() {
  return testLlmConnection();
}

async function generateLegalCategories(analystContext = null) {
  const analystContextText = buildAnalystContextText(analystContext);
  const result = await generateLlmCompletion({
    task: "legal_categories",
    expectsJson: true,
    maxTokens: 2200,
      messages: [
        {
          role: "system",
          content: `You generate dynamic legal-aid category data for a MERN app used by common citizens in India.
Do not copy or depend on any server-side static category list.
Generate practical, safety-first categories that help users choose an issue and get first-step guidance.
Use current Indian legal terminology where you are confident, but avoid exact section numbers unless certain.
For serious or urgent matters, include emergency or legal-services contacts.
${analystContextText ? `Optional open-source analyst signal:\n${analystContextText}\n` : ""}
${categorySchemaInstruction}`
        },
        {
          role: "user",
          content:
            "Create 12 useful legal-aid categories for common citizens in India. Cover criminal help, family, property, consumer, employment, rent, cyber, accident, senior citizen, education, RTI/government service, and safety issues where appropriate."
        }
      ]
  });

  if (!result.ok) {
    console.warn("LLM category generation unavailable.", result.message);
    return null;
  }

  try {
    return normalizeCategories(parseJsonContent(result.content), result);
  } catch (error) {
    console.warn("LLM category JSON parsing failed.", error.message);
    return null;
  }
}

async function generateLegalCategory(slug, analystContext = null) {
  const requestedSlug = toSlug(slug);
  const analystContextText = buildAnalystContextText(analystContext);
  const result = await generateLlmCompletion({
    task: "legal_category_detail",
    expectsJson: true,
    maxTokens: 1200,
      messages: [
        {
          role: "system",
          content: `You generate one dynamic legal-aid category detail page for a MERN app used by common citizens in India.
Do not copy or depend on any server-side static category list.
Use practical, safety-first language and include laws, rights, first steps, documents, and emergency contacts where useful.
${analystContextText ? `Optional open-source analyst signal:\n${analystContextText}\n` : ""}
Return only valid JSON for one category object with this exact shape:
{
  "slug": "url-friendly-slug",
  "title": "short citizen-facing title",
  "translationKey": "",
  "icon": "one of: ${ALLOWED_CATEGORY_ICONS.join(", ")}",
  "description": "one short card description",
  "explanation": "plain-language overview",
  "law": "Indian laws or acts involved",
  "constitutionalRight": "constitutional rights involved",
  "steps": ["practical step"],
  "requiredDocuments": ["document name"],
  "emergencyContacts": [{ "name": "contact name", "phone": "phone or authority" }]
}`
        },
        {
          role: "user",
          content: `Generate a legal-aid detail category for this slug: ${requestedSlug}`
        }
      ]
  });

  if (!result.ok) {
    console.warn("LLM category detail generation unavailable.", result.message);
    return null;
  }

  try {
    return normalizeCategory(parseJsonContent(result.content), 0, requestedSlug, result);
  } catch (error) {
    console.warn("LLM category detail JSON parsing failed.", error.message);
    return null;
  }
}

module.exports = {
  FALLBACK_DISCLAIMER,
  generateLegalCategories,
  generateLegalCategory,
  generateLegalGuidance,
  getConfiguredApiKey,
  testOpenAiConnection
};
