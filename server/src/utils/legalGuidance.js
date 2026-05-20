const FALLBACK_DISCLAIMER =
  "This platform provides basic legal information, not professional legal advice. Please consult a qualified lawyer for serious cases.";

const getLegalGuidance = () => ({
  category: "AI legal guidance",
  answer: "AI legal guidance is generated at request time. Configure AI_PROVIDER and use /api/ai/chat for dynamic results.",
  steps: [],
  relatedLaw: "",
  rights: "",
  documents: [],
  contacts: [],
  disclaimer: FALLBACK_DISCLAIMER,
  responseText:
    "AI legal guidance is generated at request time. Configure AI_PROVIDER and use /api/ai/chat for dynamic results.\n\n" +
    FALLBACK_DISCLAIMER
});

module.exports = { getLegalGuidance };
