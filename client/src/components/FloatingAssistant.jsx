import { Link } from "react-router-dom";
import { Bot } from "lucide-react";

const FloatingAssistant = () => (
  <Link
    to="/ai-assistant"
    className="fixed bottom-5 right-5 z-40 flex h-14 min-w-14 items-center justify-center gap-2 rounded-full bg-teal px-4 text-sm font-black text-white shadow-glow transition hover:bg-cyan-600 md:h-16 md:min-w-[160px]"
    aria-label="Open Legal Assistant"
    title="Legal Assistant"
  >
    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-teal">
      <Bot size={22} />
    </span>
    <span className="hidden md:inline">Legal Assistant</span>
  </Link>
);

export default FloatingAssistant;
