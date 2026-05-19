import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, Scale, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import LanguageDropdown from "./LanguageDropdown";

const navItems = [
  { to: "/", key: "nav.home" },
  { to: "/find-help", key: "nav.findHelp" },
  { to: "/know-your-rights", key: "nav.rights" },
  { to: "/documents", key: "nav.documents" },
  { to: "/ai-assistant", key: "nav.ai" },
  { to: "/emergency", key: "nav.emergency" },
  { to: "/contact", key: "nav.contact" }
];

const linkClass = ({ isActive }) =>
  `rounded-full px-3 py-2 text-sm font-semibold transition ${
    isActive ? "bg-white text-ink" : "text-slate-200 hover:bg-white/10 hover:text-white"
  }`;

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();
  const { isAuthenticated, user, logout } = useAuth();

  const authBlock = (
    <div className="flex flex-wrap items-center gap-2">
      {isAuthenticated ? (
        <>
          <Link
            to="/dashboard"
            className="rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
          >
            {t("nav.dashboard")}
          </Link>
          <button
            onClick={logout}
            className="rounded-full bg-white px-4 py-2 text-sm font-bold text-ink hover:bg-aqua"
          >
            {t("nav.logout")}
          </button>
          <span className="hidden text-xs text-slate-300 xl:inline">{user?.name}</span>
        </>
      ) : (
        <>
          <Link
            to="/login"
            className="rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
          >
            {t("nav.login")}
          </Link>
          <Link
            to="/signup"
            className="rounded-full bg-teal px-4 py-2 text-sm font-bold text-white shadow-glow hover:bg-cyan-600"
          >
            {t("nav.signup")}
          </Link>
        </>
      )}
    </div>
  );

  return (
    <header className="sticky top-0 z-40 bg-ink/95 text-white shadow-lg shadow-slate-950/10 backdrop-blur">
      <div className="container-shell flex min-h-20 items-center gap-4 py-3">
        <Link to="/" className="flex min-w-0 flex-1 items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-ink">
            <Scale size={24} />
          </span>
          <span className="line-clamp-2 text-sm font-bold leading-tight md:text-base">{t("nav.logo")}</span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {t(item.key)}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          {authBlock}
          <LanguageDropdown />
        </div>

        <div className="xl:hidden">
          <LanguageDropdown />
        </div>

        <button
          className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 xl:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div
        className={`grid border-t border-white/10 bg-ink transition-all duration-300 ease-out xl:hidden ${
          open ? "max-h-[520px] opacity-100" : "max-h-0 overflow-hidden opacity-0"
        }`}
      >
        <div className="container-shell grid gap-3 py-4">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass} onClick={() => setOpen(false)}>
              {t(item.key)}
            </NavLink>
          ))}
          {authBlock}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
