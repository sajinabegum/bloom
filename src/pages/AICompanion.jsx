import { useState } from "react";
import { SendHorizontal } from "lucide-react";

import PageWrapper from "../components/common/PageWrapper";
import TopBar from "../components/common/TopBar";
import BottomNav from "../components/common/BottomNav";

const AICompanion = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    const text = input.trim();
    if (!text) return;

    setMessages((current) => [...current, { from: "user", text }]);
    setInput("");

    setTimeout(() => {
      setMessages((current) => [
        ...current,
        { from: "ai", text: "That is a great start. What is the smallest next step you can repeat tomorrow?" },
      ]);
    }, 500);
  };

  return (
    <PageWrapper>
      <TopBar />
      <div className="flex min-h-[62vh] flex-col">
        <div className="mb-4 flex-1 space-y-4">
          {messages.map((message, index) => (
            <div
              key={`${message.from}-${index}`}
              className={`max-w-[85%] rounded-2xl p-4 ${
                message.from === "user"
                  ? "ml-auto bg-violet-500/20 text-violet-50"
                  : "border border-white/10 bg-[#171A21] text-slate-100"
              }`}
            >
              {message.text}
            </div>
          ))}
          {messages.length === 0 && (
            <div className="mt-20 text-center text-slate-400">
              Your AI companion is ready to help.
            </div>
          )}
        </div>
        <div className="mt-4 flex gap-3">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => event.key === "Enter" && sendMessage()}
            placeholder="Ask me anything..."
            className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-[#171A21] px-5 py-4 outline-none transition focus:border-emerald-400/70 focus:ring-2 focus:ring-emerald-400/15"
          />
          <button
            type="button"
            onClick={sendMessage}
            className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-500 text-white transition hover:bg-emerald-600 disabled:opacity-60"
            disabled={!input.trim()}
            aria-label="Send message"
          >
            <SendHorizontal size={20} />
          </button>
        </div>
      </div>
      <BottomNav />
    </PageWrapper>
  );
};

export default AICompanion;
