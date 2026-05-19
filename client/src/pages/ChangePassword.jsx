import { useState } from "react";
import api from "../api/http";
import PageHeader from "../components/PageHeader";
import { useLanguage } from "../context/LanguageContext";

const ChangePassword = () => {
  const { t } = useLanguage();
  const [form, setForm] = useState({ currentPassword: "", newPassword: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    try {
      const { data } = await api.post("/auth/change-password", form);
      setMessage(data.message);
      setForm({ currentPassword: "", newPassword: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Unable to change password.");
    }
  };

  return (
    <>
      <PageHeader title={t("pages.changePasswordTitle")} description="Update your account password securely." />
      <section className="container-shell py-12">
        <form onSubmit={handleSubmit} className="mx-auto grid max-w-xl gap-5 rounded-3xl bg-white p-8 shadow-soft">
          {message ? <div className="rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-700">{message}</div> : null}
          {error ? <div className="rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-700">{error}</div> : null}
          <label className="grid gap-2">
            <span className="text-sm font-bold text-slate-700">{t("forms.currentPassword")}</span>
            <input type="password" value={form.currentPassword} onChange={(event) => setForm((current) => ({ ...current, currentPassword: event.target.value }))} required className="h-12 rounded-2xl border border-slate-200 px-4 outline-none focus:border-teal" />
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-bold text-slate-700">{t("forms.newPassword")}</span>
            <input type="password" minLength={6} value={form.newPassword} onChange={(event) => setForm((current) => ({ ...current, newPassword: event.target.value }))} required className="h-12 rounded-2xl border border-slate-200 px-4 outline-none focus:border-teal" />
          </label>
          <button className="h-12 rounded-2xl bg-ink font-bold text-white hover:bg-navy">{t("buttons.changePassword")}</button>
        </form>
      </section>
    </>
  );
};

export default ChangePassword;
