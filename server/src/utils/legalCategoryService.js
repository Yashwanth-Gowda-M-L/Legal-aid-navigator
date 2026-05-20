const { categories: staticCategories } = require("../data/legalCategories");

let categoryCache = {
  categories: staticCategories,
  createdAt: Date.now()
};

const isCacheFresh = () =>
  categoryCache.categories.length > 0;

const notFound = (slug) => {
  const error = new Error(`Legal category not found: ${slug}`);
  error.statusCode = 404;
  return error;
};

const refreshStaticCache = () => {
  categoryCache = {
    categories: staticCategories,
    createdAt: Date.now()
  };
};

async function getLegalCategories({ refresh = false } = {}) {
  if (refresh || !isCacheFresh()) {
    refreshStaticCache();
  }

  return {
    categories: categoryCache.categories,
    source: "static",
    generatedAt: new Date(categoryCache.createdAt).toISOString()
  };
}

async function getLegalCategory(slug) {
  if (!isCacheFresh()) {
    refreshStaticCache();
  }

  const category = categoryCache.categories.find((item) => item.slug === slug);

  if (!category) {
    throw notFound(slug);
  }

  return {
    category,
    source: "static",
    generatedAt: new Date(categoryCache.createdAt).toISOString()
  };
}

module.exports = { getLegalCategories, getLegalCategory };
