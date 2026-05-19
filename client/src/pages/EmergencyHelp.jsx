import { Phone, ShieldAlert } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { emergencyContacts, legalAidContacts } from "../data/staticContent";
import { useLanguage } from "../context/LanguageContext";

const EmergencyHelp = () => {
  const { t } = useLanguage();

  return (
    <>
      <PageHeader
        title={t("pages.emergencyTitle")}
        description={t("emergency.heading")}
      />
      <section className="container-shell py-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {emergencyContacts.map((contact) => (
            <article key={contact.phone} className="rounded-3xl bg-white p-6 shadow-soft">
              <ShieldAlert className="text-rose-600" size={30} />
              <h2 className="mt-4 text-xl font-black text-ink">{contact.name}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{contact.description}</p>
              <a
                href={`tel:${contact.phone}`}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-rose-600 px-5 py-3 font-bold text-white hover:bg-rose-700"
              >
                <Phone size={18} />
                {contact.phone}
              </a>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {legalAidContacts.map((item) => (
            <article key={item.title} className="rounded-3xl bg-ink p-6 text-white shadow-soft">
              <h2 className="text-2xl font-black">{item.title}</h2>
              <p className="mt-3 leading-7 text-slate-200">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};

export default EmergencyHelp;
