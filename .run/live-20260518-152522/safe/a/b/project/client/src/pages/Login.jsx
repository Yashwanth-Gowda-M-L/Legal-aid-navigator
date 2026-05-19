import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LogIn } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

const Login = () => {
  const { t } = useLanguage();
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form);
      navigate(location.state?.from?.pathname || "/dashboard", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please check your details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="container-shell flex min-h-[720px] items-center justify-center py-12">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-soft md:grid-cols-[1fr_1.05fr]">
        <div className="bg-ink p-8 text-white md:p-10">
          <LogIn size={38} className="text-teal" />
          <h1 className="mt-6 text-3xl font-black">{t("pages.loginTitle")}</h1>
          <p className="mt-3 text-slate-200">
            Continue to your saved legal issues, recent AI chats, and downloaded document history.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="grid gap-5 p-8 md:p-10">
          {error ? <div className="rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-700">{error}</div> : null}
          <label className="grid gap-2">
            <span className="text-sm font-bold text-slate-700">{t("forms.email")}</span>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              className="h-12 rounded-2xl border border-slate-200 px-4 outline-none focus:border-teal"
            />
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-bold text-slate-700">{t("forms.password")}</span>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
              className="h-12 rounded-2xl border border-slate-200 px-4 outline-none focus:border-teal"
            />
          </label>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link to="/forgot-password" className="text-sm font-bold text-teal">
              {t("forms.forgotPassword")}
            </Link>
            <Link to="/signup" className="text-sm font-bold text-slate-600">
              Create account
            </Link>
          </div>
          <button
            disabled={loading}
            className="h-12 rounded-2xl bg-ink font-bold text-white hover:bg-navy disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Logging in..." : t("nav.login")}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Login;
