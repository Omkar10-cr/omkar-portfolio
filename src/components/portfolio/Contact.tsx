import { CheckCircle2, Send, SquareTerminal } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { EMAIL, Reveal, SectionTag } from "./shared";

const inputClass =
  "w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 font-mono text-sm text-ink outline-none transition-all placeholder:text-mist/50 focus:border-neon/60 focus:bg-white/[0.06] focus:ring-1 focus:ring-neon/30";

export default function Contact() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const sendMessage = useMutation(api.messages.sendMessage);

  const sender = firstName.trim() || "[Entering Name]";
  const emailPreview = email.trim() || "[Entering Email]";
  const messagePreview = message.trim() || "[Entering Message]";

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    try {
      await sendMessage({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        message: message.trim(),
      });
      setSent(true);
      setFirstName("");
      setLastName("");
      setEmail("");
      setMessage("");
      toast.success("Transmission received", {
        description: "Your message landed in the command center — expect a reply within 24h.",
      });
    } catch (error) {
      console.error(error);
      toast.error("Transmission failed", {
        description: "Could not reach the server — email me directly instead.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-24 py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionTag index="06" label="Live Dispatch Node" />
          <h2 className="text-gradient mt-6 max-w-3xl text-[clamp(1.9rem,4.2vw,3.1rem)] font-bold uppercase leading-[1.04] tracking-tight">
            Let&apos;s Build Something
            <br />
            Exceptional<span className="text-neon">.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* JSON payload preview */}
          <Reveal delay={0.08}>
            <div className="glass-strong flex h-full flex-col overflow-hidden rounded-3xl">
              <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-neon" />
                <span className="ml-3 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-mist">
                  payload_preview.json
                </span>
                <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-neon">
                  <SquareTerminal className="h-3.5 w-3.5" /> live sync
                </span>
              </div>

              <div className="flex-1 p-6 font-mono text-[13px] leading-8">
                <div className="text-violet-soft">{"{"}</div>
                <div className="pl-5">
                  <span className="text-neon">&quot;sender&quot;</span>
                  <span className="text-mist/60">: </span>
                  <span className="text-ink/90">
                    &quot;{sender.length > 40 ? `${sender.slice(0, 40)}…` : sender}
                    &quot;
                  </span>
                  <span className="text-mist/60">,</span>
                </div>
                <div className="pl-5">
                  <span className="text-neon">&quot;email&quot;</span>
                  <span className="text-mist/60">: </span>
                  <span className="text-ink/90">
                    &quot;{emailPreview.length > 46 ? `${emailPreview.slice(0, 46)}…` : emailPreview}
                    &quot;
                  </span>
                  <span className="text-mist/60">,</span>
                </div>
                <div className="pl-5">
                  <span className="text-neon">&quot;message&quot;</span>
                  <span className="text-mist/60">: </span>
                  <span className="text-ink/90">
                    &quot;{messagePreview.length > 60 ? `${messagePreview.slice(0, 60)}…` : messagePreview}
                    &quot;
                  </span>
                  <span className="text-mist/60">,</span>
                </div>
                <div className="pl-5">
                  <span className="text-neon">&quot;route&quot;</span>
                  <span className="text-mist/60">: </span>
                  <span className="text-blue-soft">&quot;{EMAIL}&quot;</span>
                </div>
                <div className="text-violet-soft">{"}"}</div>
                <div className="mt-5 border-t border-white/10 pt-4 text-[11px] uppercase tracking-[0.16em] text-mist">
                  <span className="text-neon">&gt;</span> transmission ready ·
                  response &lt; 24h
                </div>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.16}>
            <form
              onSubmit={handleSubmit}
              className="glass-strong flex h-full flex-col rounded-3xl p-7 sm:p-9"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="firstName"
                    className="mb-2 block font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-mist"
                  >
                    First Name
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Ada"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="mb-2 block font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-mist"
                  >
                    Last Name
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Lovelace"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="email"
                  className="mb-2 block font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-mist"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ada@example.com"
                  className={inputClass}
                />
              </div>

              <div className="mt-5 flex-1">
                <label
                  htmlFor="message"
                  className="mb-2 block font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-mist"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the project…"
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* glowing send trigger */}
              <div className="relative mt-7">
                <div className="pointer-events-none absolute -inset-x-4 -inset-y-2 rounded-full bg-neon/15 blur-2xl" />
                <button
                  type="submit"
                  disabled={sending}
                  className="relative w-full rounded-full bg-neon px-6 py-4 font-mono text-sm font-bold uppercase tracking-[0.22em] text-[#0b0d13] transition-all hover:shadow-[0_0_36px_rgba(57,255,20,0.55)] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <span className="inline-flex items-center justify-center gap-2">
                    {sent ? (
                      <>
                        Transmitted <CheckCircle2 className="h-4 w-4" />
                      </>
                    ) : sending ? (
                      "Transmitting…"
                    ) : (
                      <>
                        Send Message <Send className="h-4 w-4" />
                      </>
                    )}
                  </span>
                </button>
              </div>
              <p className="mt-4 text-center font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-mist">
                no spam · lands in the command center · bengaluru, in
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}