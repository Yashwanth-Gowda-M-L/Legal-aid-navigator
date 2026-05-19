import { createContext, useContext, useEffect, useMemo, useState } from "react";
import en from "../i18n/en.json";
import hi from "../i18n/hi.json";
import kn from "../i18n/kn.json";
import ta from "../i18n/ta.json";
import te from "../i18n/te.json";
import ml from "../i18n/ml.json";
import mr from "../i18n/mr.json";
import bn from "../i18n/bn.json";
import gu from "../i18n/gu.json";
import pa from "../i18n/pa.json";

const translations = { en, hi, kn, ta, te, ml, mr, bn, gu, pa };

export const languages = [
  { code: "en", label: "English" },
  { code: "hi", label: "Hindi" },
  { code: "kn", label: "Kannada" },
  { code: "ta", label: "Tamil" },
  { code: "te", label: "Telugu" },
  { code: "ml", label: "Malayalam" },
  { code: "mr", label: "Marathi" },
  { code: "bn", label: "Bengali" },
  { code: "gu", label: "Gujarati" },
  { code: "pa", label: "Punjabi" }
];

const LanguageContext = createContext(null);

const getNestedValue = (source, path) =>
  path.split(".").reduce((value, key) => (value && value[key] ? value[key] : undefined), source);

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => localStorage.getItem("legalAidLanguage") || "en");

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const changeLanguage = (code) => {
    localStorage.setItem("legalAidLanguage", code);
    setLanguage(code);
  };

  const t = (path, fallback = path) => {
    const selected = translations[language] || translations.en;
    return getNestedValue(selected, path) || getNestedValue(translations.en, path) || fallback;
  };

  const value = useMemo(
    () => ({
      language,
      languages,
      setLanguage: changeLanguage,
      t
    }),
    [language]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => useContext(LanguageContext);
