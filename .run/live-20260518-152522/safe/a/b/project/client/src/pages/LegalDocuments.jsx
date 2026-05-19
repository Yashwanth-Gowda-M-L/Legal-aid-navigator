import { useEffect, useState } from "react";
import { Download, FileText } from "lucide-react";
import api from "../api/http";
import PageHeader from "../components/PageHeader";
import { disclaimer } from "../data/staticContent";
import { useLanguage } from "../context/LanguageContext";

const LegalDocuments = () => {
  const { t } = useLanguage();
  const [documents, setDocuments] = useState([]);
  const [active, setActive] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/documents")
      .then(({ data }) => {
        setDocuments(data.documents || []);
        setActive(data.documents?.[0] || null);
      })
      .catch(() => setError("Unable to load documents."));
  }, []);

  const download = async (document) => {
    try {
      const { data } = await api.post(`/documents/${document.slug}/download`);
      const selected = data.document;
      const content = `${selected.title}\n\n${selected.template.join("\n")}\n\nDisclaimer: ${disclaimer}`;
      const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = window.document.createElement("a");
      link.href = url;
      link.download = `${selected.slug}.txt`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to download document.");
    }
  };

  return (
    <>
      <PageHeader
        title={t("pages.documentsTitle")}
        description="Use simple legal formats and checklists for common citizen needs."
      />
      <section className="container-shell grid gap-6 py-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="grid gap-4">
          {error ? <div className="rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-700">{error}</div> : null}
          {documents.map((document) => (
            <button
              key={document.slug}
              onClick={() => setActive(document)}
              className={`rounded-3xl border p-5 text-left shadow-soft transition ${
                active?.slug === document.slug ? "border-teal bg-aqua" : "border-slate-200 bg-white hover:border-teal"
              }`}
            >
              <FileText className="text-teal" size={24} />
              <h2 className="mt-3 text-lg font-black text-ink">{document.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{document.description}</p>
            </button>
          ))}
        </div>

        <aside className="h-fit rounded-3xl bg-white p-6 shadow-soft">
          {active ? (
            <>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-bold uppercase tracking-wide text-teal">{active.category}</p>
                  <h2 className="mt-2 text-2xl font-black text-ink">{active.title}</h2>
                </div>
                <button
                  onClick={() => download(active)}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 font-bold text-white hover:bg-navy"
                >
                  <Download size={18} />
                  {t("buttons.downloadTemplate")}
                </button>
              </div>
              <div className="mt-6 rounded-2xl bg-slate-50 p-5">
                <pre className="whitespace-pre-wrap font-sans text-sm leading-7 text-slate-700">
                  {active.template.join("\n")}
                </pre>
              </div>
              <p className="mt-5 rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-900">{disclaimer}</p>
            </>
          ) : (
            <p className="text-slate-600">Select a document to preview.</p>
          )}
        </aside>
      </section>
    </>
  );
};

export default LegalDocuments;
