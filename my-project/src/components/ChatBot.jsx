import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, X } from "lucide-react";
import { ease } from "../ui/motion";

const API_URL = import.meta.env.DEV
  ? "http://localhost:5001/api/chat"
  : "https://nportfolio-1.onrender.com/api/chat";

const suggestions = ["What does Faij work on?", "Which stack does he use?", "Is he open to work?"];

export default function ChatBot() {
  // keep the conversation for the session so a refresh doesn't wipe it
  const [messages, setMessages] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem("chat") || "[]");
    } catch {
      return [];
    }
  });
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
    sessionStorage.setItem("chat", JSON.stringify(messages.slice(-30)));
  }, [messages, loading]);

  const send = async (text) => {
    const message = (text ?? input).trim();
    if (!message || loading) return;

    setMessages((m) => [...m, { role: "user", text: message }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data = await res.json();
      setMessages((m) => [...m, { role: "bot", text: data.reply ?? "I couldn't get an answer just now." }]);
    } catch {
      setMessages((m) => [...m, { role: "bot", text: "Something went wrong. Please try again." }]);
    }
    setLoading(false);
  };

  return (
    <>
      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileTap={{ scale: 0.96 }}
        aria-label={open ? "Close assistant" : "Open assistant"}
        data-cursor={open ? "CLOSE" : "ASK"}
        className="hard-shadow fixed bottom-4 right-4 z-[60] flex items-center gap-2 border border-ink bg-accent px-3.5 py-2.5 font-mono text-[11px] sm:bottom-6 sm:gap-3 sm:px-5 sm:py-3 sm:text-[12px] font-semibold uppercase tracking-[0.12em] text-on-accent transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 sm:right-8"
      >
        {open ? <X size={16} /> : <span className="h-2 w-2 animate-pulse rounded-full bg-on-accent" />}
        {open ? "Close" : "Ask AI"}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, clipPath: "inset(100% 0 0 0)" }}
            animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" }}
            exit={{ opacity: 0, y: 30, clipPath: "inset(100% 0 0 0)" }}
            transition={{ duration: 0.45, ease }}
            className="hard-shadow fixed bottom-24 right-4 z-[60] flex w-[calc(100vw-2rem)] max-w-[390px] flex-col border border-ink bg-bg sm:right-8"
          >
            <div className="flex items-center justify-between border-b border-ink bg-ink px-4 py-3 text-bg">
              <span className="mono-label">Portfolio assistant</span>
              <span className="mono-label flex items-center gap-1.5 text-[10px] opacity-70">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" /> online
              </span>
            </div>

            <div className="h-72 space-y-3 overflow-y-auto px-4 py-4">
              {messages.length === 0 && (
                <div className="space-y-4">
                  <p className="text-[15px] leading-relaxed text-muted">
                    Ask me anything about Faij's experience, projects or skills.
                  </p>
                  <div className="flex flex-col items-start gap-2">
                    {suggestions.map((s) => (
                      <button
                        key={s}
                        onClick={() => send(s)}
                        className="border border-ink px-3 py-1.5 font-mono text-[12px] transition-colors hover:bg-ink hover:text-bg"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] whitespace-pre-wrap border border-ink px-3.5 py-2 text-[14.5px] leading-relaxed ${
                      m.role === "user" ? "bg-ink text-bg" : "bg-surface"
                    }`}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}

              {loading && (
                <div className="flex gap-1 border border-ink bg-surface px-4 py-3 w-fit">
                  {[0, 1, 2].map((d) => (
                    <motion.span
                      key={d}
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 0.7, repeat: Infinity, delay: d * 0.12 }}
                      className="h-1.5 w-1.5 bg-ink"
                    />
                  ))}
                </div>
              )}
              <div ref={endRef} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="flex border-t border-ink"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a question…"
                className="flex-1 bg-transparent px-4 py-3.5 text-[15px] outline-none placeholder:text-muted/70"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label="Send"
                className="grid w-14 place-items-center border-l border-ink bg-accent text-on-accent transition disabled:opacity-40"
              >
                <ArrowUp size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
