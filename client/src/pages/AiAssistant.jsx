import { useState } from "react";
import { Bot, Send, UserRound } from "lucide-react";
import api from "../api/http";
import PageHeader from "../components/PageHeader";
import { disclaimer, quickIssues } from "../data/staticContent";
import { useLanguage } from "../context/LanguageContext";

const AiAssistant = () => {
  const { t } = useLanguage();
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([
    {
      role: "assistant",
      text: "Hello. Tell me your legal issue in simple words. I can guide you on FIR, property disputes, domestic violence, consumer complaints, rent issues, accidents, cyber crime, RTI, employment issues, and arrest rights."
    }
  ]);
  const [loading, setLoading] = useState(false);

  const ask = async (text = message) => {
    if (!text.trim()) return;
    const userText = text.trim();
    setChat((current) => [...current, { role: "user", text: userText }]);
    setMessage("");
    setLoading(true);
    try {
      const { data } = await api.post("/ai/chat", { message: userText });
      const assistantReply = data.reply || data.message || "Sorry, I could not generate a response.";
      setChat((current) => [...current, { role: "assistant", text: assistantReply }]);
    } catch (error) {
      const serviceReply =
        error.response?.data?.reply ||
        "AI service is not available right now. Please check the server API key and try again.";
      setChat((current) => [
        ...current,
        {
          role: "assistant",
          text: serviceReply
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHeader
        title={t("pages.assistantTitle")}
        description="Ask a question and receive basic legal information for common citizen issues."
      />
      <section className="container-shell grid gap-6 py-12 lg:grid-cols-[0.75fr_1.25fr]">
        <aside className="h-fit rounded-3xl bg-white p-6 shadow-soft">
          <Bot className="text-teal" size={34} />
          <h2 className="mt-4 text-2xl font-black text-ink">Try quick questions</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {quickIssues.map((issue) => (
              <button
                key={issue.key}
                onClick={() => ask(t(issue.key, issue.query))}
                className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-teal hover:text-teal"
              >
                {t(issue.key, issue.query)}
              </button>
            ))}
          </div>
          <div className="mt-6 rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-900">
            {disclaimer}
          </div>
        </aside>

        <div className="flex min-h-[640px] flex-col rounded-3xl bg-white shadow-soft">
          <div className="border-b border-slate-200 p-5">
            <h2 className="text-xl font-black text-ink">Citizen legal guidance chat</h2>
            <p className="text-sm text-slate-500">POST /api/ai/chat</p>
          </div>
          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            {chat.map((item, index) => (
              <div key={`${item.role}-${index}`} className={`flex gap-3 ${item.role === "user" ? "justify-end" : "justify-start"}`}>
                {item.role === "assistant" ? (
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-aqua text-teal">
                    <Bot size={20} />
                  </span>
                ) : null}
                <div
                  className={`max-w-[84%] whitespace-pre-wrap rounded-3xl px-5 py-4 text-sm leading-6 ${
                    item.role === "user" ? "bg-ink text-white" : "bg-slate-50 text-slate-700"
                  }`}
                >
                  {item.text}
                </div>
                {item.role === "user" ? (
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-ink text-white">
                    <UserRound size={20} />
                  </span>
                ) : null}
              </div>
            ))}
            {loading ? <p className="text-sm font-semibold text-teal">Assistant is preparing guidance...</p> : null}
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              ask();
            }}
            className="flex gap-3 border-t border-slate-200 p-4"
          >
            <input
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Describe your legal issue..."
              className="h-12 flex-1 rounded-2xl border border-slate-200 px-4 outline-none focus:border-teal"
            />
            <button className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal text-white hover:bg-cyan-600" aria-label="Send">
              <Send size={20} />
            </button>
          </form>
        </div>
      </section>
    </>
  );
};

export default AiAssistant;
