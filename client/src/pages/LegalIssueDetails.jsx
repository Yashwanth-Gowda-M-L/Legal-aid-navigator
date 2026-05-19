import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AlertTriangle, CheckCircle2, FileText, Gavel, Shield, UserCheck } from "lucide-react";
import api from "../api/http";
import PageHeader from "../components/PageHeader";
import { getIcon } from "../components/icons";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { localizeCategory } from "../utils/legalLocalization";

const LegalIssueDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { language, t } = useLanguage();
  const [category, setCategory] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get(`/legal/categories/${slug}`)
      .then(({ data }) => setCategory(data.category))
      .catch(() => setError(t("issue.notFound", "Legal category not found.")));
  }, [slug, t]);

  const saveIssue = async () => {
    if (!isAuthenticated) {
      navigate("/login", { state: { from: { pathname: `/legal-help/${slug}` } } });
      return;
    }

    try {
      await api.post("/saved-issues", {
        categorySlug: category.slug,
        categoryTitle: category.title,
        guidance: category.explanation
      });
      setMessage(t("issue.saved", "Issue saved to your dashboard."));
    } catch (err) {
      setError(err.response?.data?.message || t("issue.saveError", "Unable to save issue."));
    }
  };

  if (error && !category) {
    return (
      <section className="container-shell py-20">
        <div className="rounded-3xl bg-white p-8 text-center shadow-soft">{error}</div>
      </section>
    );
  }

  if (!category) {
    return <div className="container-shell py-20 text-center text-slate-600">{t("issue.loading", "Loading legal guidance...")}</div>;
  }

  const localized = localizeCategory(category, t, language);
  const Icon = getIcon(category.icon);
  const title = localized.localizedTitle;

  return (
    <>
      <PageHeader
        eyebrow={t("issue.eyebrow", "Legal issue details")}
        title={title}
        description={localized.localizedDescription}
      />
      <section className="container-shell py-12">
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <button onClick={saveIssue} className="rounded-full bg-teal px-5 py-3 font-bold text-white hover:bg-cyan-600">
            {t("buttons.saveIssue")}
          </button>
          <Link to="/ai-assistant" className="rounded-full border border-slate-200 bg-white px-5 py-3 font-bold text-ink hover:border-teal">
            {t("buttons.askAI")}
          </Link>
          {message ? <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">{message}</span> : null}
          {error ? <span className="rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-700">{error}</span> : null}
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="h-fit rounded-3xl bg-white p-6 shadow-soft">
            <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-aqua text-teal">
              <Icon size={32} />
            </span>
            <h2 className="mt-5 text-2xl font-black text-ink">{title}</h2>
            <p className="mt-3 leading-7 text-slate-600">{localized.localizedExplanation}</p>
          </aside>

          <div className="grid gap-6">
            <InfoPanel icon={Gavel} title={t("issue.lawInvolved", "Indian law involved")} text={localized.localizedLaw} />
            <InfoPanel icon={Shield} title={t("issue.constitutionalRight", "Constitutional right involved")} text={localized.localizedConstitutionalRight} />
            <ListPanel icon={CheckCircle2} title={t("issue.stepsToFollow", "Steps to follow")} items={localized.localizedSteps} />
            <ListPanel icon={FileText} title={t("issue.requiredDocuments", "Required documents")} items={localized.localizedRequiredDocuments} />
            <ListPanel
              icon={UserCheck}
              title={t("issue.emergencyContacts", "Emergency contacts if needed")}
              items={
                category.emergencyContacts?.length
                  ? category.emergencyContacts.map((item) => `${item.name}: ${item.phone}`)
                  : [t("issue.noEmergency", "No specific emergency contact. Use 112 if there is immediate danger.")]
              }
            />
            <InfoPanel icon={AlertTriangle} title={t("issue.disclaimer", "Disclaimer")} text={t("common.disclaimer", category.disclaimer)} warning />
          </div>
        </div>
      </section>
    </>
  );
};

const InfoPanel = ({ icon: Icon, title, text, warning }) => (
  <section className={`rounded-3xl p-6 shadow-soft ${warning ? "bg-amber-50 text-amber-950" : "bg-white text-ink"}`}>
    <div className="flex items-start gap-4">
      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${warning ? "bg-amber-100 text-amber-700" : "bg-aqua text-teal"}`}>
        <Icon size={22} />
      </span>
      <div>
        <h3 className="text-xl font-black">{title}</h3>
        <p className="mt-2 leading-7 text-slate-700">{text}</p>
      </div>
    </div>
  </section>
);

const ListPanel = ({ icon: Icon, title, items }) => (
  <section className="rounded-3xl bg-white p-6 shadow-soft">
    <div className="flex items-start gap-4">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-aqua text-teal">
        <Icon size={22} />
      </span>
      <div>
        <h3 className="text-xl font-black text-ink">{title}</h3>
        <ul className="mt-3 grid gap-2 text-slate-700">
          {items.map((item) => (
            <li key={item} className="flex gap-2 leading-7">
              <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default LegalIssueDetails;
