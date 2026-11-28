import { CheckCircle2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { toast } from "sonner";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { EMAIL, Reveal, SectionTag } from "./shared";
import { SITE } from "@/data/site";

const fieldClass =
  "w-full rounded-lg border border-white/15 bg-white/[0.04] px-4 py-3 font-mono text-sm text-ink outline-none transition-colors placeholder:text-mist/80 focus-visible:border-neon/70 focus-visible:ring-2 focus-visible:ring-neon/40";

const labelClass =
  "mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-mist";

export default function Contact() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const sendMessage = useMutation(api.messages.sendMessage);

  /** If the backend is unreachable, the typed message is not lost: it becomes
   * a prefilled Gmail draft the visitor can send in one click. */
  const fallbackHref = `https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=${encodeURIComponent(
    EMAIL,
  )}&su=${encodeURIComponent("Project enquiry from your portfolio")}&body=${encodeURIComponent(
    `Name: ${firstName} ${lastName}\nEmail: ${email}\n\n${message}`,
  )}`;

  const fullName = [firstName, lastName].filter(Boolean).join(" ") || "[Entering name]";
  const emailPreview = email.trim() || "[Entering email]";
  const messagePreview = message.trim() || "[Entering message]";

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSending(true);
    try {
      await sendMessage({
        firstName: firstName.trim(),
        lastName: lastName.trim() || undefined,
        email: email.trim(),
        message: message.trim(),
      });
      setSent(true);
      setFirstName("");
      setLastName("");
      setEmail("");
      setMessage("");
      setConsent(false);
      toast.success("Message sent", {
        description: "Your message has reached me. Expect a reply within 24 hours.",
      });
    } catch (err) {
      console.error(err);
      setError(
        `Your message could not be sent. Please email ${EMAIL} directly instead.`,
      );
      toast.error("Message not sent", {
        description: "There was a problem reaching the server. Please email me directly.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-24 py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionTag index="08" label="Contact" />
          <h2 className="text-gradient mt-6 max-w-3xl text-[clamp(1.8rem,4.2vw,3rem)] font-bold uppercase leading-[1.06] tracking-tight">
            Start a conversation
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink/75">
            Tell me what you are building and what you need. I read every message
            and reply within 24 hours.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* what happens with your data */}
          <Reveal delay={0.08}>
            <div className="glass-strong flex h-full flex-col rounded-xl p-7">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-mist">
                Before you send
              </h3>
              <ul className="mt-5 space-y-4 text-sm leading-relaxed text-ink/80">
                <li className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neon" aria-hidden="true" />
                  <span>
                    Your name, email address and message are used only to read
                    and reply to your enquiry. Nothing else is collected.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neon" aria-hidden="true" />
                  <span>
                    Your data is never sold and is not used for marketing.
                    Messages are deleted after {SITE.messageRetentionMonths}{" "}
                    months.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neon" aria-hidden="true" />
                  <span>
                    You can ask for your message to be deleted at any time by
                    emailing{" "}
                    <a
                      href={`mailto:${EMAIL}`}
                      className="underline decoration-white/30 underline-offset-4 hover:text-neon"
                    >
                      {EMAIL}
                    </a>
                    .
                  </span>
                </li>
              </ul>

              <div className="mt-7 border-t border-white/10 pt-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mist">
                  Prefer email?
                </p>
                <a
                  href={`mailto:${EMAIL}`}
                  className="mt-2 inline-block text-sm text-ink underline decoration-white/30 underline-offset-4 transition-colors hover:text-neon hover:decoration-neon/60"
                >
                  {EMAIL}
                </a>
              </div>

              <div className="mt-auto pt-7">
                <p className="font-mono text-[11px] leading-relaxed text-mist">
                  A copy of what will be sent:
                </p>
                <pre className="mt-3 overflow-x-auto rounded-lg border border-white/10 bg-black/25 p-4 font-mono text-[11px] leading-6 text-ink/80">
{`name:    ${fullName}
email:   ${emailPreview.slice(0, 60)}
message: ${messagePreview.slice(0, 80)}${messagePreview.length > 80 ? "…" : ""}`}
                </pre>
              </div>
            </div>
          </Reveal>

          {/* form */}
          <Reveal delay={0.16}>
            <form
              onSubmit={handleSubmit}
              className="glass-strong flex h-full flex-col rounded-xl p-7 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className={labelClass}>
                    First name <span className="text-neon">(required)</span>
                  </label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    required
                    autoComplete="given-name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Ada"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className={labelClass}>
                    Last name <span className="normal-case">(optional)</span>
                  </label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Lovelace"
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="email" className={labelClass}>
                  Email address <span className="text-neon">(required)</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ada@example.com"
                  aria-describedby="email-help"
                  className={fieldClass}
                />
                <p id="email-help" className="mt-2 text-[13px] text-mist">
                  Used only to reply to you.
                </p>
              </div>

              <div className="mt-5 flex-1">
                <label htmlFor="message" className={labelClass}>
                  Message <span className="text-neon">(required)</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="What are you building, and what do you need help with?"
                  className={`${fieldClass} resize-y`}
                />
              </div>

              <div className="mt-6 rounded-lg border border-white/12 bg-white/[0.03] p-4">
                <div className="flex items-start gap-3">
                  <input
                    id="consent"
                    name="consent"
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    aria-describedby="consent-help"
                    className="mt-0.5 h-5 w-5 shrink-0 rounded border border-white/30 bg-white/[0.06] accent-neon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/50"
                  />
                  <label htmlFor="consent" className="text-sm leading-relaxed text-ink/85">
                    I agree that my name, email address and message may be used to
                    respond to this enquiry.
                  </label>
                </div>
                <p id="consent-help" className="mt-3 text-[13px] leading-relaxed text-mist">
                  Read the{" "}
                  <Link
                    to="/privacy"
                    className="underline decoration-white/30 underline-offset-4 hover:text-neon"
                  >
                    Privacy Policy
                  </Link>{" "}
                  and the{" "}
                  <Link
                    to="/terms"
                    className="underline decoration-white/30 underline-offset-4 hover:text-neon"
                  >
                    Terms &amp; Conditions
                  </Link>
                  . You can withdraw consent at any time by emailing {EMAIL}.
                </p>
              </div>

              {error && (
                <div role="alert" className="mt-4 rounded-lg border border-[#ff8f8f]/40 bg-[#ff8f8f]/10 p-4">
                  <p className="text-sm text-[#ffb3b3]">{error}</p>
                  <a
                    href={fallbackHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex min-h-[44px] items-center font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-neon underline decoration-neon/40 underline-offset-4"
                  >
                    Open Gmail with this message
                  </a>
                </div>
              )}

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-neon px-6 py-4 font-mono text-sm font-bold uppercase tracking-[0.16em] text-[#0b0d13] transition-colors hover:bg-[#5cff45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0d13] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {sent ? (
                    <>
                      Message sent
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    </>
                  ) : sending ? (
                    "Sending message"
                  ) : (
                    <>
                      Send message
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
                <p aria-live="polite" className="sr-only">
                  {sending
                    ? "Sending your message"
                    : sent
                      ? "Your message was sent successfully"
                      : ""}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
