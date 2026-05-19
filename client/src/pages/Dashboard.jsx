import { useEffect, useState } from "react";
import { Bot, CheckCircle2, Download, FileText, FolderOpen, KeyRound } from "lucide-react";
import api from "../api/http";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

const Dashboard = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [savedIssues, setSavedIssues] = useState([]);
  const [chats, setChats] = useState([]);
  const [downloads, setDownloads] = useState([]);
  const [passwordForm, setPasswordForm] = useState({ currentPassword: "", newPassword: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.allSettled([
      api.get("/saved-issues"),
      api.get("/ai/chats"),
      api.get("/documents/downloads/me")
    ]).then(([issuesResult, chatsResult, downloadsResult]) => {
      if (issuesResult.status === "fulfilled") setSavedIssues(issuesResult.value.data.savedIssues || []);
      if (chatsResult.status === "fulfilled") setChats(chatsResult.value.data.chats || []);
      if (downloadsResult.status === "fulfilled") setDownloads(downloadsResult.value.data.downloads || []);
    });
  }, []);

  const changePassword = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    try {
      const { data } = await api.post("/auth/change-password", passwordForm);
      setMessage(data.message);
      setPasswordForm({ currentPassword: "", newPassword: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Unable to change password.");
    }
  };

  return (
    <>
      <section className="bg-ink text-white">
        <div className="container-shell py-12">
          <p className="text-sm font-bold uppercase tracking-wide text-teal">{t("dashboard.welcome")}</p>
          <h1 className="mt-2 text-4xl font-black">{user?.name || "Citizen"}</h1>
          <p className="mt-3 text-slate-200">{user?.email}</p>
        </div>
      </section>

      <section className="container-shell grid gap-6 py-12 lg:grid-cols-3">
        <StatCard icon={CheckCircle2} title={t("dashboard.status")} value="Active" text="Frontend, backend API, auth, and legal guidance modules are available." />
        <StatCard icon={FolderOpen} title={t("dashboard.savedIssues")} value={savedIssues.length} text="Saved issues from legal help details." />
        <StatCard icon={Bot} title={t("dashboard.recentChats")} value={chats.length} text="Recent assistant conversations stored for logged-in users." />
      </section>

      <section className="container-shell grid gap-6 pb-12 lg:grid-cols-2">
        <Panel title={t("dashboard.savedIssues")} empty={t("dashboard.noSaved")} items={savedIssues} render={(item) => (
          <>
            <FileText className="text-teal" size={22} />
            <div>
              <h3 className="font-black text-ink">{item.categoryTitle}</h3>
              <p className="text-sm text-slate-500">{item.status}</p>
            </div>
          </>
        )} />

        <Panel title={t("dashboard.recentChats")} empty={t("dashboard.noChats")} items={chats} render={(item) => (
          <>
            <Bot className="text-teal" size={22} />
            <div>
              <h3 className="line-clamp-1 font-black text-ink">{item.category}</h3>
              <p className="line-clamp-2 text-sm text-slate-500">{item.question}</p>
            </div>
          </>
        )} />

        <Panel title={t("dashboard.downloads")} empty={t("dashboard.noDownloads")} items={downloads} render={(item) => (
          <>
            <Download className="text-teal" size={22} />
            <div>
              <h3 className="font-black text-ink">{item.documentTitle}</h3>
              <p className="text-sm text-slate-500">{new Date(item.downloadedAt).toLocaleDateString()}</p>
            </div>
          </>
        )} />

        <form onSubmit={changePassword} className="rounded-3xl bg-white p-6 shadow-soft">
          <div className="flex items-center gap-3">
            <KeyRound className="text-teal" size={26} />
            <h2 className="text-2xl font-black text-ink">{t("dashboard.changePassword")}</h2>
          </div>
          {message ? <div className="mt-4 rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-700">{message}</div> : null}
          {error ? <div className="mt-4 rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-700">{error}</div> : null}
          <div className="mt-5 grid gap-4">
            <input
              type="password"
              placeholder={t("forms.currentPassword")}
              value={passwordForm.currentPassword}
              onChange={(event) => setPasswordForm((current) => ({ ...current, currentPassword: event.target.value }))}
              required
              className="h-12 rounded-2xl border border-slate-200 px-4 outline-none focus:border-teal"
            />
            <input
              type="password"
              placeholder={t("forms.newPassword")}
              value={passwordForm.newPassword}
              onChange={(event) => setPasswordForm((current) => ({ ...current, newPassword: event.target.value }))}
              minLength={6}
              required
              className="h-12 rounded-2xl border border-slate-200 px-4 outline-none focus:border-teal"
            />
            <button className="h-12 rounded-2xl bg-ink font-bold text-white hover:bg-navy">
              {t("buttons.changePassword")}
            </button>
          </div>
        </form>
      </section>
    </>
  );
};

const StatCard = ({ icon: Icon, title, value, text }) => (
  <article className="rounded-3xl bg-white p-6 shadow-soft">
    <Icon className="text-teal" size={28} />
    <p className="mt-4 text-sm font-bold uppercase tracking-wide text-slate-500">{title}</p>
    <h2 className="mt-2 text-3xl font-black text-ink">{value}</h2>
    <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
  </article>
);

const Panel = ({ title, empty, items, render }) => (
  <section className="rounded-3xl bg-white p-6 shadow-soft">
    <h2 className="text-2xl font-black text-ink">{title}</h2>
    <div className="mt-5 grid gap-3">
      {items.length ? (
        items.map((item) => (
          <div key={item._id || item.id || item.documentSlug || item.categorySlug} className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4">
            {render(item)}
          </div>
        ))
      ) : (
        <p className="rounded-2xl bg-slate-50 p-4 text-sm font-semibold text-slate-500">{empty}</p>
      )}
    </div>
  </section>
);

export default Dashboard;
