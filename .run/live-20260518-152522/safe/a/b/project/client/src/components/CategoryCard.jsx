import { Link } from "react-router-dom";
import { getIcon } from "./icons";
import { useLanguage } from "../context/LanguageContext";

const CategoryCard = ({ category }) => {
  const { t } = useLanguage();
  const Icon = getIcon(category.icon);
  const title = category.translationKey ? t(`categories.${category.translationKey}`) : category.title;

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
          Help
        </span>
      </div>
      <h3 className="text-lg font-bold text-ink">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{category.description}</p>
      <span className="mt-5 text-sm font-semibold text-teal group-hover:text-ink">
        {t("buttons.viewDetails")}
      </span>
    </Link>
  );
};

export default CategoryCard;
