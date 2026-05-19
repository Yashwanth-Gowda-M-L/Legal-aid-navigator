import { BookOpenCheck, Scale } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { laws, rights } from "../data/staticContent";
import { useLanguage } from "../context/LanguageContext";

const KnowYourRights = () => {
  const { t } = useLanguage();

  return (
    <>
      <PageHeader
        title={t("pages.rightsTitle")}
        description="A citizen-friendly overview of important constitutional protections and common Indian laws."
      />
      <section className="container-shell py-12">
        <div className="grid gap-5 md:grid-cols-2">
          {rights.map((right) => (
            <article key={right.title} className="rounded-3xl bg-white p-6 shadow-soft">
              <BookOpenCheck className="text-teal" size={28} />
              <h2 className="mt-4 text-xl font-black text-ink">{right.title}</h2>
              <p className="mt-2 leading-7 text-slate-600">{right.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-3xl bg-ink p-8 text-white shadow-soft">
          <Scale className="text-teal" size={34} />
          <h2 className="mt-4 text-3xl font-black">Important Indian laws</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {laws.map((law) => (
              <div key={law} className="rounded-2xl border border-white/15 bg-white/10 p-4 font-semibold">
                {law}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default KnowYourRights;
