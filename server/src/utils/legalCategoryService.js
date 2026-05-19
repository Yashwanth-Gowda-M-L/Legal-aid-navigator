const { generateLegalCategories, generateLegalCategory } = require("./openAiService");
const { getAnalystContext } = require("./pythonAnalystService");

const CATEGORY_CACHE_TTL_MS = Number(process.env.AI_CATEGORY_CACHE_TTL_MS || 30 * 60 * 1000);

let categoryCache = {
  categories: [],
  createdAt: 0
};

const isCacheFresh = () =>
  categoryCache.categories.length > 0 && Date.now() - categoryCache.createdAt < CATEGORY_CACHE_TTL_MS;

const serviceUnavailable = () => {
  const error = new Error("AI legal category service is unavailable. Check AI_PROVIDER, model, and provider configuration.");
  error.statusCode = 503;
  return error;
};

async function getLegalCategories({ refresh = false } = {}) {
  if (!refresh && isCacheFresh()) {
    return {
      categories: categoryCache.categories,
      source: "cache",
      generatedAt: new Date(categoryCache.createdAt).toISOString()
    };
  }

  const analystContext = await getAnalystContext(
    "legal_category_generation",
    "Generate common citizen legal-aid categories for India."
  );
  const categories = await generateLegalCategories(analystContext);

  if (!categories || !categories.length) {
    throw serviceUnavailable();
  }

  categoryCache = {
    categories,
    createdAt: Date.now()
  };

  return {
    categories,
    source: "openai",
    analyst: analystContext?.engine || null,
    generatedAt: new Date(categoryCache.createdAt).toISOString()
  };
}

async function getLegalCategory(slug) {
  if (isCacheFresh()) {
    const cached = categoryCache.categories.find((item) => item.slug === slug);

    if (cached) {
      return {
        category: cached,
        source: "cache",
        generatedAt: new Date(categoryCache.createdAt).toISOString()
      };
    }
  }

  const analystContext = await getAnalystContext("legal_category_detail", slug);
  const category = await generateLegalCategory(slug, analystContext);

  if (!category) {
    throw serviceUnavailable();
  }

  return {
    category,
    source: "openai",
    analyst: analystContext?.engine || null,
    generatedAt: new Date().toISOString()
  };
}

module.exports = { getLegalCategories, getLegalCategory };
