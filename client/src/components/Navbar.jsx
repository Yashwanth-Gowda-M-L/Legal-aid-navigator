import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, Scale, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import LanguageDropdown from "./LanguageDropdown";
import ProfileDropdown from "./ProfileDropdown";

const navItems = [
  { to: "/", key: "nav.home" },
  { to: "/find-help", key: "nav.findHelp" },
  { to: "/know-your-rights", key: "nav.rights" },
  { to: "/documents", key: "nav.documents" },
  { to: "/emergency", key: "nav.emergency" },
  { to: "/contact", key: "nav.contact" }
];

const linkClass = ({ isActive }) =>
  `whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold transition ${
    isActive ? "bg-white text-ink" : "text-slate-200 hover:bg-white/10 hover:text-white"
  }`;

const actionLinkClass = ({ isActive }) =>
  `whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition ${
    isActive
      ? "border-white bg-white text-ink"
      : "border-white/25 text-white hover:bg-white/10"
  }`;

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();
  const { isAuthenticated } = useAuth();

  const dashboardLink = isAuthenticated ? (
    <NavLink to="/dashboard" onClick={() => setOpen(false)} className={actionLinkClass}>
      {t("nav.dashboard")}
    </NavLink>
  ) : null;

  const authLinks = !isAuthenticated ? (
    <div className="flex flex-wrap items-center gap-2 xl:flex-nowrap">
      <Link
        to="/login"
        onClick={() => setOpen(false)}
        className="whitespace-nowrap rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
      >
        {t("nav.login")}
      </Link>
      <Link
        to="/signup"
        onClick={() => setOpen(false)}
        className="whitespace-nowrap rounded-full bg-teal px-4 py-2 text-sm font-bold text-white shadow-glow hover:bg-cyan-600"
      >
        {t("nav.signup")}
      </Link>
    </div>
  ) : null;

  const profileControl = isAuthenticated ? <ProfileDropdown onNavigate={() => setOpen(false)} /> : null;

  return (
    <header className="sticky top-0 z-40 bg-ink/95 text-white shadow-lg shadow-slate-950/10 backdrop-blur">
      <div className="mx-auto flex min-h-20 w-[min(1840px,calc(100%_-_32px))] items-center gap-3 py-3 2xl:gap-5">
        <Link to="/" className="flex min-w-0 flex-1 items-center gap-3 xl:w-[380px] xl:flex-none 2xl:w-[500px]">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-ink">
            <Scale size={24} />
          </span>
          <span className="line-clamp-2 max-w-[300px] text-sm font-bold leading-tight md:text-base xl:max-w-[320px] xl:text-base 2xl:max-w-[410px]">
            {t("nav.logo")}
          </span>
        </Link>

        <nav className="hidden min-w-0 flex-1 items-center justify-end gap-1 xl:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {t(item.key)}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          {dashboardLink}
          {authLinks}
          <LanguageDropdown />
          {profileControl}
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <LanguageDropdown />
          {profileControl}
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
          {dashboardLink}
          {authLinks}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
