import { Link } from "react-router-dom";
import { getIcon } from "./icons";
import { useLanguage } from "../context/LanguageContext";
import { localizeCategory } from "../utils/legalLocalization";

const CategoryCard = ({ category }) => {
  const { language, t } = useLanguage();
  const localized = localizeCategory(category, t, language);
  const Icon = getIcon(category.icon);

  return (
    <Link
      to={`/legal-help/${category.slug}`}
      className="legal-card group flex h-full flex-col p-5 focus-ring"
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-aqua text-teal">
          <Icon size={24} />
        </span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          {t("buttons.help", "Help")}
        </span>
      </div>
      <h3 className="text-lg font-bold text-ink">{localized.localizedTitle}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{localized.localizedDescription}</p>
      <span className="mt-5 text-sm font-semibold text-teal group-hover:text-ink">
        {t("buttons.viewDetails")}
      </span>
    </Link>
  );
};

export default CategoryCard;
