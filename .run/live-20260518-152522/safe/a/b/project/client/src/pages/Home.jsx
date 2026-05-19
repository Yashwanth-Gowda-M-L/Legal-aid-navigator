import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Bot, CheckCircle2, MessageCircle, Phone, Search, ShieldCheck } from "lucide-react";
import api from "../api/http";
import CategoryCard from "../components/CategoryCard";
import { getIcon } from "../components/icons";
import { howSteps, quickIssues } from "../data/staticContent";
import { useLanguage } from "../context/LanguageContext";

const Home = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    api
      .get("/legal/categories")
      .then(({ data }) => setCategories(data.categories || []))
      .catch(() => setCategories([]));
  }, []);

  const filteredCategories = useMemo(() => {
    if (!searchTerm.trim()) {
      return categories;
    }

    const value = searchTerm.toLowerCase();
    return categories.filter((category) =>
      [category.title, category.description, category.explanation].join(" ").toLowerCase().includes(value)
    );
  }, [categories, searchTerm]);

  const submitSearch = (event) => {
    event.preventDefault();
    if (filteredCategories[0]) {
      navigate(`/legal-help/${filteredCategories[0].slug}`);
    } else {
      navigate("/find-help");
    }
  };

  return (
    <>
      <section className="overflow-hidden bg-ink text-white">
        <div className="container-shell grid min-h-[620px] gap-10 py-12 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-16">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal/40 bg-white/10 px-4 py-2 text-sm font-semibold text-aqua">
              <ShieldCheck size={18} />
              {t("hero.subtitle")}
            </p>
            <h1 className="max-w-3xl text-4xl font-black leading-tight md:text-6xl">{t("hero.title")}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">{t("hero.description")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/find-help"
                className="inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 font-bold text-white shadow-glow hover:bg-cyan-600"
              >
                {t("buttons.startLegalHelp")}
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/ai-assistant"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-bold text-white hover:bg-white/10"
              >
                <Bot size={18} />
                {t("buttons.askAI")}
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[2rem] border border-white/15 bg-white p-5 text-ink shadow-2xl shadow-slate-950/30">
              <div className="rounded-3xl bg-slate-50 p-5">
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-teal">Citizen guidance desk</p>
                    <h2 className="mt-1 text-2xl font-black text-ink">Legal support snapshot</h2>
                  </div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-white">
                    <ScaleIcon />
                  </span>
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {[
                    ["Rights matched", "Article 21", CheckCircle2],
                    ["Emergency ready", "112 / 100", Phone],
                    ["AI triage", "Rule-based", MessageCircle],
                    ["Documents", "8 formats", Search]
                  ].map(([label, value, Icon]) => (
                    <div key={label} className="rounded-2xl border border-slate-200 bg-white p-4">
                      <Icon className="text-teal" size={22} />
                      <p className="mt-4 text-sm text-slate-500">{label}</p>
                      <p className="text-lg font-black text-ink">{value}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 rounded-2xl bg-ink p-5 text-white">
                  <p className="text-sm text-slate-300">Suggested next step</p>
                  <p className="mt-2 text-xl font-bold">Select your issue and collect documents first.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell -mt-10 relative z-10">
        <form onSubmit={submitSearch} className="rounded-3xl bg-white p-4 shadow-soft md:p-6">
          <div className="flex flex-col gap-3 md:flex-row">
            <label className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={22} />
              <input
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder={t("search.placeholder")}
                className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-base font-semibold text-ink outline-none focus:border-teal"
              />
            </label>
            <button className="h-14 rounded-2xl bg-ink px-8 font-bold text-white hover:bg-navy">
              Search
            </button>
          </div>
          <div className="mt-5">
            <p className="text-sm font-bold text-slate-500">{t("search.popular")}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {quickIssues.map((issue) => (
                <button
                  key={issue}
                  type="button"
                  onClick={() => setSearchTerm(issue)}
                  className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-teal hover:text-teal"
                >
                  {issue}
                </button>
              ))}
            </div>
          </div>
        </form>
      </section>

      <section className="container-shell py-16">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-wide text-teal">Legal categories</p>
          <h2 className="mt-3 text-3xl font-black text-ink md:text-4xl">{t("home.helpTitle")}</h2>
          <p className="mt-3 text-slate-600">{t("home.helpSubtitle")}</p>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredCategories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-shell">
          <h2 className="text-3xl font-black text-ink md:text-4xl">{t("home.howTitle")}</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {howSteps.map((step, index) => {
              const Icon = getIcon(step.icon);
              return (
                <div key={step.key} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-white">
                    <Icon size={22} />
                  </span>
                  <p className="mt-5 text-sm font-bold text-teal">Step {index + 1}</p>
                  <h3 className="mt-2 text-xl font-black text-ink">{t(step.key)}</h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-shell grid gap-6 py-16 md:grid-cols-2">
        <div className="rounded-3xl bg-ink p-8 text-white shadow-soft">
          <Bot size={34} className="text-teal" />
          <h2 className="mt-5 text-3xl font-black">{t("home.aiTitle")}</h2>
          <p className="mt-3 text-slate-200">{t("home.aiText")}</p>
          <Link to="/ai-assistant" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-bold text-ink">
            {t("buttons.askAI")}
            <ArrowRight size={18} />
          </Link>
        </div>
        <div className="rounded-3xl border border-rose-100 bg-rose-50 p-8 text-rose-950 shadow-soft">
          <Phone size={34} className="text-rose-600" />
          <h2 className="mt-5 text-3xl font-black">{t("home.emergencyTitle")}</h2>
          <p className="mt-3 text-rose-800">{t("home.emergencyText")}</p>
          <Link to="/emergency" className="mt-6 inline-flex items-center gap-2 rounded-full bg-rose-600 px-5 py-3 font-bold text-white">
            {t("nav.emergency")}
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
};

const ScaleIcon = () => {
  const Icon = getIcon("Scale");
  return <Icon size={24} />;
};

export default Home;
