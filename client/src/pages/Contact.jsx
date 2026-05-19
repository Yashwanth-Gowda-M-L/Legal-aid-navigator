import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import api from "../api/http";
import PageHeader from "../components/PageHeader";
import { useLanguage } from "../context/LanguageContext";

const Contact = () => {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("");
    setError("");
    try {
      const { data } = await api.post("/contact", form);
      setStatus(data.message);
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Unable to send your message.");
    }
  };

  return (
    <>
      <PageHeader
        title={t("pages.contactTitle")}
        description="Send a message for platform support, feedback, or legal aid navigation help."
      />
      <section className="container-shell grid gap-6 py-12 lg:grid-cols-[0.85fr_1.15fr]">
        <aside className="grid h-fit gap-4 rounded-3xl bg-ink p-6 text-white shadow-soft">
          {[
            { icon: Mail, title: "Email", text: "support@legalaidnavigator.local" },
            { icon: Phone, title: "Legal aid route", text: "Contact District Legal Services Authority for case-specific help" },
            { icon: MapPin, title: "Coverage", text: "India-focused citizen legal information with Karnataka sample sections" }
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-white/15 bg-white/10 p-4">
              <item.icon className="text-teal" size={24} />
              <h2 className="mt-3 font-black">{item.title}</h2>
              <p className="mt-1 text-sm leading-6 text-slate-200">{item.text}</p>
            </div>
          ))}
        </aside>

        <form onSubmit={handleSubmit} className="grid gap-4 rounded-3xl bg-white p-6 shadow-soft">
          {status ? <div className="rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-700">{status}</div> : null}
          {error ? <div className="rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-700">{error}</div> : null}
          <div className="grid gap-4 md:grid-cols-2">
            <Field label={t("forms.name")} name="name" value={form.name} onChange={handleChange} />
            <Field label={t("forms.email")} name="email" type="email" value={form.email} onChange={handleChange} />
          </div>
          <Field label={t("forms.subject")} name="subject" value={form.subject} onChange={handleChange} />
          <label className="grid gap-2">
            <span className="text-sm font-bold text-slate-700">{t("forms.message")}</span>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows={7}
              className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-teal"
            />
          </label>
          <button className="h-12 rounded-2xl bg-ink font-bold text-white hover:bg-navy">{t("buttons.send")}</button>
        </form>
      </section>
    </>
  );
};

const Field = ({ label, name, value, onChange, type = "text" }) => (
  <label className="grid gap-2">
    <span className="text-sm font-bold text-slate-700">{label}</span>
    <input
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      required
      className="h-12 rounded-2xl border border-slate-200 px-4 outline-none focus:border-teal"
    />
  </label>
);

export default Contact;
