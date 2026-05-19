import { useEffect, useState } from "react";
import { Building2, FileSearch, LifeBuoy, MapPin, Search } from "lucide-react";
import api from "../api/http";
import CategoryCard from "../components/CategoryCard";
import PageHeader from "../components/PageHeader";
import { useLanguage } from "../context/LanguageContext";
import { getSearchText, localizeCategories } from "../utils/legalLocalization";

const FindHelp = () => {
  const { language, t } = useLanguage();
  const [categories, setCategories] = useState([]);
  const [categoryError, setCategoryError] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    api
      .get("/legal/categories")
      .then(({ data }) => {
        setCategories(data.categories || []);
        setCategoryError("");
      })
      .catch((error) => {
        setCategories([]);
        setCategoryError(error.response?.data?.message || "AI legal categories are unavailable right now.");
      });
  }, []);

  const localizedCategories = localizeCategories(categories, t, language);
  const filtered = localizedCategories.filter((category) => getSearchText(category).includes(query.toLowerCase()));

  return (
    <>
      <PageHeader
        title={t("pages.findHelpTitle")}
        description={t("findHelp.description", "Search common legal problems, understand first steps, and find where to ask for local support.")}
      />
      <section className="container-shell py-12">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.4fr]">
          <aside className="h-fit rounded-3xl bg-white p-6 shadow-soft">
            <label className="relative block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t("search.placeholder")}
                className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-12 pr-4 outline-none focus:border-teal"
              />
            </label>
            <div className="mt-6 grid gap-4">
              {[
                {
                  icon: Building2,
                  title: t("findHelp.dlsaTitle", "District Legal Services Authority"),
                  text: t("findHelp.dlsaText", "Visit your district court complex or DLSA office for free legal aid eligibility and lawyer assistance.")
                },
                {
                  icon: LifeBuoy,
                  title: t("findHelp.clinicsTitle", "Legal aid clinics"),
                  text: t("findHelp.clinicsText", "Many colleges, courts, and NGOs run legal aid clinics for basic drafting and referral support.")
                },
                {
                  icon: FileSearch,
                  title: t("findHelp.prepareTitle", "Prepare before visiting"),
                  text: t("findHelp.prepareText", "Carry ID proof, notices, receipts, screenshots, police papers, and a one-page timeline.")
                },
                {
                  icon: MapPin,
                  title: t("findHelp.localTitle", "Local authority"),
                  text: t("findHelp.localText", "For property, rent, labour, and education issues, the first authority may be local or state-specific.")
                }
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-slate-200 p-4">
                  <item.icon className="text-teal" size={22} />
                  <h3 className="mt-3 font-black text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                </div>
              ))}
            </div>
          </aside>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((category) => (
              <CategoryCard key={category.slug} category={category} />
            ))}
            {categoryError ? (
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-semibold text-amber-900 sm:col-span-2 xl:col-span-3">
                {categoryError}
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
};

export default FindHelp;
