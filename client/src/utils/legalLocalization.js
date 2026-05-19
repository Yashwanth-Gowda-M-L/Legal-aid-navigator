const categoryPath = (category, suffix = "") =>
  category?.translationKey ? `categories.${category.translationKey}${suffix}` : "";

const translatedArray = (path, items, t, language, genericPath) => {
  const useGeneric = language && language !== "en";

  return (items || []).map((item, index) => {
    const specific = t(`${path}.${index}`, "");
    const generic = useGeneric ? t(`${genericPath}.${index}`, "") : "";
    return specific || generic || item;
  });
};

export const localizeCategory = (category, t, language = "en") => {
  if (!category) return category;
  const basePath = categoryPath(category);
  const translatedConstitutionalRight = t(`${basePath}ConstitutionalRight`, "");

  return {
    ...category,
    localizedTitle: t(basePath, category.title),
    localizedDescription: t(`${basePath}Description`, category.description),
    localizedExplanation: t(`${basePath}Explanation`, category.explanation),
    localizedLaw: t(`${basePath}Law`, category.law),
    localizedConstitutionalRight:
      translatedConstitutionalRight ||
      (language !== "en" ? t("issue.genericConstitutionalRight", category.constitutionalRight) : category.constitutionalRight),
    localizedSteps: translatedArray(`${basePath}Steps`, category.steps, t, language, "issue.genericSteps"),
    localizedRequiredDocuments: translatedArray(
      `${basePath}Documents`,
      category.requiredDocuments,
      t,
      language,
      "issue.genericDocuments"
    )
  };
};

export const localizeCategories = (categories, t, language = "en") =>
  categories.map((category) => localizeCategory(category, t, language));

export const getSearchText = (category) =>
  [
    category.title,
    category.description,
    category.explanation,
    category.localizedTitle,
    category.localizedDescription,
    category.localizedExplanation,
    category.law,
    category.constitutionalRight
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
