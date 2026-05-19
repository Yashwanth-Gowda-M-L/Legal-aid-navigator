import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { languages, useLanguage } from "../context/LanguageContext";

const Signup = () => {
  const { t, language } = useLanguage();
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    preferredLanguage: language
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      await signup(form);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Sign up failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="container-shell flex min-h-[760px] items-center justify-center py-12">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-soft md:grid-cols-[1fr_1.05fr]">
        <div className="bg-ink p-8 text-white md:p-10">
          <UserPlus size={38} className="text-teal" />
          <h1 className="mt-6 text-3xl font-black">{t("pages.signupTitle")}</h1>
          <p className="mt-3 text-slate-200">
            Create a citizen account to save issues, keep guidance history, and track documents.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="grid gap-4 p-8 md:p-10">
          {error ? <div className="rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-700">{error}</div> : null}
          <label className="grid gap-2">
            <span className="text-sm font-bold text-slate-700">{t("forms.name")}</span>
            <input name="name" value={form.name} onChange={handleChange} required className="h-12 rounded-2xl border border-slate-200 px-4 outline-none focus:border-teal" />
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-bold text-slate-700">{t("forms.email")}</span>
            <input name="email" type="email" value={form.email} onChange={handleChange} required className="h-12 rounded-2xl border border-slate-200 px-4 outline-none focus:border-teal" />
          </label>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2">
              <span className="text-sm font-bold text-slate-700">{t("forms.password")}</span>
              <input name="password" type="password" value={form.password} onChange={handleChange} minLength={6} required className="h-12 rounded-2xl border border-slate-200 px-4 outline-none focus:border-teal" />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-bold text-slate-700">{t("forms.confirmPassword")}</span>
              <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} minLength={6} required className="h-12 rounded-2xl border border-slate-200 px-4 outline-none focus:border-teal" />
            </label>
          </div>
          <label className="grid gap-2">
            <span className="text-sm font-bold text-slate-700">{t("nav.language")}</span>
            <select name="preferredLanguage" value={form.preferredLanguage} onChange={handleChange} className="h-12 rounded-2xl border border-slate-200 px-4 outline-none focus:border-teal">
              {languages.map((item) => (
                <option key={item.code} value={item.code}>{item.label}</option>
              ))}
            </select>
          </label>
          <button disabled={loading} className="h-12 rounded-2xl bg-ink font-bold text-white hover:bg-navy disabled:cursor-not-allowed disabled:opacity-70">
            {loading ? "Creating account..." : t("nav.signup")}
          </button>
          <p className="text-sm text-slate-600">
            Already have an account? <Link to="/login" className="font-bold text-teal">Login</Link>
          </p>
        </form>
      </div>
    </section>
  );
};

export default Signup;
