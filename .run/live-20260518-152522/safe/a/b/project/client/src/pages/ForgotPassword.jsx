import { useState } from "react";
import api from "../api/http";
import PageHeader from "../components/PageHeader";
import { useLanguage } from "../context/LanguageContext";

const ForgotPassword = () => {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    try {
      const { data } = await api.post("/auth/forgot-password", { email });
      setMessage(data.message);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to process request.");
    }
  };

  return (
    <>
      <PageHeader title={t("pages.forgotTitle")} description="Enter your registered email to request password reset support." />
      <section className="container-shell py-12">
        <form onSubmit={handleSubmit} className="mx-auto grid max-w-xl gap-5 rounded-3xl bg-white p-8 shadow-soft">
          {message ? <div className="rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-700">{message}</div> : null}
          {error ? <div className="rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-700">{error}</div> : null}
          <label className="grid gap-2">
            <span className="text-sm font-bold text-slate-700">{t("forms.email")}</span>
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required className="h-12 rounded-2xl border border-slate-200 px-4 outline-none focus:border-teal" />
          </label>
          <button className="h-12 rounded-2xl bg-ink font-bold text-white hover:bg-navy">{t("buttons.submit")}</button>
        </form>
      </section>
    </>
  );
};

export default ForgotPassword;
