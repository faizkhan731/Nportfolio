import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { contactCopy, profile, sections } from "../data/portfolio";
import { Magnetic, SectionHead } from "../ui/motion";

const field =
  "w-full border-0 border-b border-ink bg-transparent py-3 text-[18px] outline-none transition-colors placeholder:text-muted/60 focus:border-b-2 focus:border-accent";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [copied, setCopied] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    // honeypot: real people never see/fill this field, bots do — pretend success and drop it
    if (e.currentTarget.elements.website?.value) {
      setStatus("sent");
      return;
    }
    setStatus("sending");
    try {
      await fetch(profile.formEndpoint, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 4500);
    } catch {
      setStatus("error");
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-[1400px] px-5 py-24 sm:px-10 md:py-36">
      <SectionHead no="05" label={sections.contact.label} title={sections.contact.title} />

      <div className="grid grid-cols-[minmax(0,1fr)] gap-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-24">
        {/* left: giant email + links */}
        <div>
          <p className="mb-10 max-w-md text-[17px] leading-relaxed text-muted">{contactCopy.sub}</p>
          <p className="mono-label mb-4 text-muted">Email — click to copy</p>
          <button
            onClick={copy}
            data-cursor={copied ? "COPIED" : "COPY"}
            className="group relative block max-w-full whitespace-nowrap text-left font-display text-[clamp(20px,6.6vw,46px)] font-extrabold leading-[1] tracking-[-0.03em]"
          >
            {profile.email}
            <span className="mt-3 block h-1.5 origin-left scale-x-[0.18] bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
          </button>
          <p className="mono-label mt-4 flex items-center gap-2 text-muted">
            {copied ? <Check size={14} className="text-accent-ink" /> : <Copy size={14} />}
            {copied ? "Copied to clipboard" : "Or just write to me directly"}
          </p>

          <div className="mt-12 grid grid-cols-2 gap-3 sm:mt-14 sm:flex sm:flex-wrap sm:gap-4">
            {[
              ["GitHub", profile.socials.github],
              ["LinkedIn", profile.socials.linkedin],
              ["Résumé", profile.resume],
            ].map(([label, href]) => (
              <Magnetic key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  className="group flex w-full items-center justify-between gap-2 border border-ink px-4 py-3.5 font-semibold transition-colors hover:bg-ink hover:text-bg sm:inline-flex sm:w-auto sm:justify-start sm:px-6"
                >
                  {label}
                  <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>
            ))}
          </div>

          {/* spec table: real facts only */}
          <dl className="mt-14 max-w-md border-t-2 border-ink font-mono text-[13px]">
            {[
              ["Based in", profile.location],
              ["Time zone", "IST (UTC+5:30)"],
              ["Looking for", "Full-time roles"],
              ["Stack", "MERN · Next.js · MySQL"],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[110px_1fr] gap-4 border-b border-line py-3">
                <dt className="mono-label text-muted">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* right: form */}
        <form onSubmit={onSubmit} className="relative space-y-8">
          <p className="mono-label border-b-2 border-ink pb-2 text-muted">Message form</p>
          <p className="-mt-3 text-[15px] text-muted">{contactCopy.helper}</p>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />

          <label className="block">
            <span className="mono-label text-muted">01 · Name</span>
            <input className={field} name="name" required value={form.name} onChange={onChange} placeholder="Your name" autoComplete="name" />
          </label>
          <label className="block">
            <span className="mono-label text-muted">02 · Email</span>
            <input className={field} type="email" name="email" required value={form.email} onChange={onChange} placeholder="you@company.com" autoComplete="email" />
          </label>
          <label className="block">
            <span className="mono-label text-muted">03 · Message</span>
            <textarea className={`${field} min-h-[120px] resize-y`} name="message" required value={form.message} onChange={onChange} placeholder="What are you working on?" />
          </label>

          <div className="flex items-center gap-5">
            <button
              type="submit"
              disabled={status === "sending"}
              data-cursor="SEND"
              className="hard-shadow inline-flex items-center gap-3 border border-ink bg-accent px-8 py-4 font-semibold text-on-accent transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Send message"}
              <ArrowUpRight size={18} />
            </button>
            <span role="status" aria-live="polite" className="mono-label text-accent-ink">
              {status === "error" ? "Couldn't send — email me instead" : status === "sent" ? contactCopy.success : ""}
            </span>
          </div>

          {/* "RECEIVED" rubber stamp */}
          <AnimatePresence>
            {status === "sent" && (
              <motion.div
                initial={{ opacity: 0, scale: 2.4, rotate: -22 }}
                animate={{ opacity: 1, scale: 1, rotate: -9 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.45, ease: [0.34, 1.56, 0.64, 1] }}
                className="pointer-events-none absolute inset-0 z-10 grid place-items-center bg-bg/90"
              >
                <div className="border-[5px] border-accent-ink px-8 py-3 text-center text-accent-ink">
                  <p className="font-display text-[clamp(40px,6vw,72px)] font-extrabold uppercase leading-none tracking-tight">Received</p>
                  <p className="mono-label mt-1">I'll be in touch · Rev C</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>
    </section>
  );
}
