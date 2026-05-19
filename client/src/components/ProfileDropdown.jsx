import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronRight, LogOut, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase() || "PR";

const ProfileDropdown = ({ align = "right", onNavigate }) => {
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);
  const buttonRef = useRef(null);

  const initials = useMemo(() => getInitials(user?.name), [user?.name]);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handlePointerDown = (event) => {
      if (wrapperRef.current?.contains(event.target)) {
        return;
      }
      setIsOpen(false);
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown, true);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown, true);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const close = () => {
    setIsOpen(false);
    onNavigate?.();
  };

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    onNavigate?.();
  };

  return (
    <div ref={wrapperRef} className="relative shrink-0">
      <button
        ref={buttonRef}
        type="button"
        onPointerDown={(event) => event.stopPropagation()}
        onClick={() => setIsOpen((current) => !current)}
        className="group flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-sm font-black text-white shadow-lg shadow-slate-950/10 transition duration-200 hover:border-teal hover:bg-teal/20 focus:outline-none focus:ring-2 focus:ring-teal focus:ring-offset-2 focus:ring-offset-ink"
        aria-label={t("nav.profile", "Profile")}
        aria-expanded={isOpen}
        aria-haspopup="menu"
      >
        <span className="sr-only">{t("nav.profile", "Profile")}</span>
        <span>{initials}</span>
      </button>

      <div
        className={`absolute top-14 z-50 w-72 origin-top rounded-3xl border border-white/10 bg-ink/95 p-3 shadow-2xl shadow-slate-950/30 backdrop-blur-xl transition-all duration-200 ease-out ${
          align === "left" ? "left-0" : "right-0"
        } ${
          isOpen
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none -translate-y-2 scale-95 opacity-0"
        }`}
        role="menu"
        aria-label={t("nav.profile", "Profile")}
      >
        <div className="rounded-2xl bg-white/10 p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-teal text-sm font-black text-white">
              {initials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-black text-white">{user?.name || t("nav.profile", "Profile")}</p>
              <p className="truncate text-xs text-slate-300">{user?.email || t("dashboard.welcome", "Welcome")}</p>
            </div>
          </div>
        </div>

        <div className="mt-2 grid gap-1">
          <Link
            to="/dashboard"
            onClick={close}
            className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-bold text-slate-100 transition hover:translate-x-1 hover:bg-white/10 hover:text-white"
            role="menuitem"
          >
            <span className="inline-flex items-center gap-2">
              <UserRound size={16} className="text-teal" />
              {t("nav.profile", "Profile")}
            </span>
            <ChevronRight size={16} className="opacity-60" />
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-bold text-rose-100 transition hover:translate-x-1 hover:bg-rose-500/15 hover:text-white"
            role="menuitem"
          >
            <span className="inline-flex items-center gap-2">
              <LogOut size={16} className="text-rose-300" />
              {t("nav.logout")}
            </span>
            <ChevronRight size={16} className="opacity-60" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileDropdown;
