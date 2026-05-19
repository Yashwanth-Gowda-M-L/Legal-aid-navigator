import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Languages } from "lucide-react";
import { languages, useLanguage } from "../context/LanguageContext";

const supportedCodes = ["en", "hi", "kn", "ta", "te", "ml", "mr", "bn", "gu", "pa"];

const languageCodes = {
  en: "EN",
  hi: "HI",
  kn: "KN",
  ta: "TA",
  te: "TE",
  ml: "ML",
  mr: "MR",
  bn: "BN",
  gu: "GU",
  pa: "PA"
};

const LanguageDropdown = ({ align = "right" }) => {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);

  const visibleLanguages = useMemo(
    () => languages.filter((item) => supportedCodes.includes(item.code)),
    []
  );

  const selectedCode = languageCodes[language] || language.toUpperCase();

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handlePointerDown = (event) => {
      if (dropdownRef.current?.contains(event.target)) {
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

  const handleSelect = (code, event) => {
    event.preventDefault();
    event.stopPropagation();
    setLanguage(code);
    setIsOpen(false);
    requestAnimationFrame(() => buttonRef.current?.focus());
  };

  return (
    <div ref={dropdownRef} className="relative shrink-0">
      <button
        ref={buttonRef}
        type="button"
        onPointerDown={(event) => {
          event.stopPropagation();
        }}
        onClick={() => {
          setIsOpen((current) => !current);
        }}
        className="group flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-sm font-black text-white shadow-lg shadow-slate-950/10 transition duration-200 hover:border-teal hover:bg-teal/20 focus:outline-none focus:ring-2 focus:ring-teal focus:ring-offset-2 focus:ring-offset-ink"
        aria-label={t("nav.language")}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <span className="sr-only">{t("nav.language")}</span>
        <span>{selectedCode}</span>
      </button>

      <div
        className={`absolute top-14 z-50 w-56 origin-top rounded-3xl border border-white/10 bg-ink/95 p-2 shadow-2xl shadow-slate-950/30 backdrop-blur-xl transition-all duration-200 ease-out ${
          align === "left" ? "left-0" : "right-0"
        } ${
          isOpen
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none -translate-y-2 scale-95 opacity-0"
        }`}
        role="listbox"
        aria-label={t("nav.language")}
      >
        <div className="mb-2 flex items-center gap-2 px-3 py-2 text-xs font-bold uppercase tracking-wide text-slate-300">
          <Languages size={14} className="text-teal" />
          {t("nav.language")}
        </div>

        <div className="grid gap-1">
          {visibleLanguages.map((item) => {
            const selected = item.code === language;

            return (
              <button
                key={item.code}
                type="button"
                onClick={(event) => handleSelect(item.code, event)}
                className={`flex items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-bold transition duration-150 ${
                  selected
                    ? "bg-teal text-white shadow-glow"
                    : "text-slate-100 hover:translate-x-1 hover:bg-white/10 hover:text-white"
                }`}
                role="option"
                aria-selected={selected}
              >
                <span>{item.label}</span>
                {selected ? <Check size={17} /> : <ChevronDown size={15} className="-rotate-90 opacity-45" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default LanguageDropdown;
