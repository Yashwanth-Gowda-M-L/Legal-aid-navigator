import { Link } from "react-router-dom";
import { Scale } from "lucide-react";
import { disclaimer } from "../data/staticContent";
import { useLanguage } from "../context/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container-shell grid gap-8 py-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3 text-ink">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-ink text-white">
              <Scale size={22} />
            </span>
            <span className="font-bold">{t("nav.logo")}</span>
          </div>
          <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600">{disclaimer}</p>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase text-slate-500">Explore</h4>
          <div className="mt-4 grid gap-2 text-sm text-slate-600">
            <Link to="/find-help">{t("nav.findHelp")}</Link>
            <Link to="/know-your-rights">{t("nav.rights")}</Link>
            <Link to="/documents">{t("nav.documents")}</Link>
            <Link to="/ai-assistant">{t("nav.ai")}</Link>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase text-slate-500">Support</h4>
          <div className="mt-4 grid gap-2 text-sm text-slate-600">
            <Link to="/emergency">{t("nav.emergency")}</Link>
            <Link to="/contact">{t("nav.contact")}</Link>
            <Link to="/login">{t("nav.login")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
