import { CheckCircle2, Send, SquareTerminal } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { EMAIL, Reveal, SectionTag } from "./shared";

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
    <section
      id="contact"
      className="scroll-mt-20 border-t-[3px] border-ink bg-cream/60 py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionTag index="06" label="Live Dispatch Node" />
          <h2 className="mt-6 max-w-3xl text-[clamp(1.9rem,4vw,3rem)] font-bold uppercase leading-[1.02] tracking-tight">
            Let&apos;s Build Something
            <br />
            Exceptional<span className="text-neo-red">.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* JSON payload preview */}
          <Reveal delay={0.08}>
            <div className="flex h-full flex-col border-[3px] border-ink bg-paper text-ink shadow-hard">
              {/* terminal header */}
              <div className="flex items-center gap-2 border-b-[3px] border-ink/20 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-neo-red" />
                <span className="h-3 w-3 rounded-full bg-neo-yellow" />
                <span className="h-3 w-3 rounded-full bg-neo-green" />
                <span className="ml-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink/70">
                  payload_preview.json
                </span>
                <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-neo-green">
                  <SquareTerminal className="h-3.5 w-3.5" /> live sync
                </span>
              </div>

              <div className="flex-1 p-5 font-mono text-[13px] leading-8 sm:p-6">
                <div className="text-neo-blue">{"{"}</div>
                <div className="pl-5">
                  <span className="text-neo-yellow">&quot;sender&quot;</span>
                  <span className="text-ink/50">: </span>
                  <span className="text-ink/90">
                    &quot;{sender.length > 40 ? `${sender.slice(0, 40)}…` : sender}
                    &quot;
                  </span>
                  <span className="text-ink/50">,</span>
                </div>
                <div className="pl-5">
                  <span className="text-neo-yellow">&quot;email&quot;</span>
                  <span className="text-ink/50">: </span>
                  <span className="text-ink/90">
                    &quot;{emailPreview.length > 46 ? `${emailPreview.slice(0, 46)}…` : emailPreview}
                    &quot;
                  </span>
                  <span className="text-ink/50">,</span>
                </div>
                <div className="pl-5">
                  <span className="text-neo-yellow">&quot;message&quot;</span>
                  <span className="text-ink/50">: </span>
                  <span className="text-ink/90">
                    &quot;{messagePreview.length > 60 ? `${messagePreview.slice(0, 60)}…` : messagePreview}
                    &quot;
                  </span>
                  <span className="text-ink/50">,</span>
                </div>
                <div className="pl-5">
                  <span className="text-neo-yellow">&quot;route&quot;</span>
                  <span className="text-ink/50">: </span>
                  <span className="text-neo-green">&quot;{EMAIL}&quot;</span>
                </div>
                <div className="text-neo-blue">{"}"}</div>
                <div className="mt-4 border-t border-ink/20 pt-3 text-[11px] uppercase tracking-[0.16em] text-ink/50">
                  <span className="text-neo-green">&gt;</span> transmission
                  ready · response &lt; 24h
                </div>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.16}>
            <form
              onSubmit={handleSubmit}
              className="flex h-full flex-col border-[3px] border-ink bg-panel p-6 shadow-hard sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="firstName"
                    className="mb-2 block font-mono text-[10px] font-bold uppercase tracking-[0.2em]"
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
                    className="w-full border-[3px] border-ink bg-paper px-4 py-3 font-mono text-sm shadow-hard-xs outline-none transition-colors placeholder:text-ink/35 focus:bg-panel-2"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="mb-2 block font-mono text-[10px] font-bold uppercase tracking-[0.2em]"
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
                    className="w-full border-[3px] border-ink bg-paper px-4 py-3 font-mono text-sm shadow-hard-xs outline-none transition-colors placeholder:text-ink/35 focus:bg-panel-2"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="email"
                  className="mb-2 block font-mono text-[10px] font-bold uppercase tracking-[0.2em]"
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
                  className="w-full border-[3px] border-ink bg-paper px-4 py-3 font-mono text-sm shadow-hard-xs outline-none transition-colors placeholder:text-ink/35 focus:bg-panel-2"
                />
              </div>

              <div className="mt-5 flex-1">
                <label
                  htmlFor="message"
                  className="mb-2 block font-mono text-[10px] font-bold uppercase tracking-[0.2em]"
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
                  className="w-full resize-none border-[3px] border-ink bg-paper px-4 py-3 font-mono text-sm shadow-hard-xs outline-none transition-colors placeholder:text-ink/35 focus:bg-panel-2"
                />
              </div>

              {/* glowing send trigger */}
              <div className="relative mt-7">
                <div className="pointer-events-none absolute -inset-x-2 -inset-y-3 rounded-full bg-neo-yellow/40 blur-2xl" />
                <button
                  type="submit"
                  disabled={sending}
                  className="relative w-full border-[3px] border-ink bg-neo-yellow px-6 py-4 font-mono text-sm font-bold uppercase tracking-[0.22em] shadow-hard press-hard disabled:cursor-not-allowed disabled:opacity-70"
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
              <p className="mt-4 text-center font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/50">
                no spam · lands in the command center · bengaluru, in
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}