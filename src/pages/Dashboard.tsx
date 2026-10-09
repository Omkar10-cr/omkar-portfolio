import { ArrowLeft, Check, Inbox, Lock, LogOut, MessageSquareText, Trash2 } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useAuth } from "@/hooks/use-auth";
import { EMAIL, SectionTag } from "@/components/portfolio/shared";

const OWNER_EMAIL = "naikomkar1001@gmail.com";

function formatDate(ts: number) {
  return new Date(ts).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

const iconBtn =
  "flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 text-mist transition-colors hover:border-neon/60 hover:text-neon";

export default function Dashboard() {
  const { user, isLoading, signOut } = useAuth();
  const navigate = useNavigate();

  const isOwner = user?.email === OWNER_EMAIL;

  const messages = useQuery(api.messages.listMessages);
  const allComments = useQuery(api.comments.listAll);
  const markMessageRead = useMutation(api.messages.markMessageRead);
  const deleteMessage = useMutation(api.messages.deleteMessage);
  const deleteComment = useMutation(api.comments.deleteComment);

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const unread = messages?.filter((m) => !m.read).length ?? 0;
  const stats = [
    { label: "messages", value: messages?.length ?? "...", color: "text-neon" },
    { label: "unread", value: unread, color: unread > 0 ? "text-[#ff4d4d]" : "text-neon" },
    { label: "comments", value: allComments?.length ?? "...", color: "text-blue-soft" },
  ];

  return (
    <main className="min-h-screen px-4 pb-20 pt-28 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/80 transition-colors hover:border-neon/60 hover:text-neon"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to site
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/80 transition-colors hover:border-neon/60 hover:text-neon"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Sign out
          </button>
        </div>

        {/* restricted gate */}
        {isLoading ? (
          <div className="mt-20 text-center font-mono text-xs uppercase tracking-[0.2em] text-mist">
            authenticating…
          </div>
        ) : !isOwner ? (
          <div className="glass-strong mx-auto mt-16 max-w-xl rounded-3xl p-9 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#ff4d4d]/30 bg-[#ff4d4d]/10">
              <Lock className="h-6 w-6 text-[#ff4d4d]" />
            </div>
            <h1 className="mt-6 text-2xl font-bold uppercase tracking-tight text-ink">
              Access Restricted
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-mist">
              The command center is bound to the site owner&apos;s account (
              {EMAIL}). Sign in with the owner email address to open the inbox.
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-mist">
              you are signed in as {user?.email ?? "unknown"}
            </p>
          </div>
        ) : (
          <>
            {/* header */}
            <header className="mt-10">
              <SectionTag index="07" label="Command Center" />
              <h1 className="text-gradient mt-6 text-[clamp(2rem,5vw,3.4rem)] font-bold uppercase leading-[0.98] tracking-tight">
                Messages and comments
              </h1>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink/80">
                Every contact form message and every comment left on a project
                page, in one place.
              </p>
            </header>

            {/* stats */}
            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="glass-strong rounded-2xl p-5 transition-colors hover:border-neon/40"
                >
                  <div className={`font-mono text-3xl font-bold ${s.color}`}>{s.value}</div>
                  <div className="mt-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-mist">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-3">
              {/* messages inbox */}
              <section className="lg:col-span-2">
                <div className="glass inline-flex items-center gap-2 rounded-lg px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
                  <Inbox className="h-4 w-4 text-neon" aria-hidden="true" />
                  message inbox
                </div>
                <div className="mt-5 space-y-5">
                  {messages === undefined ? (
                    <div className="glass-strong rounded-2xl p-8 text-center font-mono text-xs uppercase tracking-[0.18em] text-mist">
                      syncing…
                    </div>
                  ) : (messages ?? []).length === 0 ? (
                    <div className="glass-strong rounded-2xl p-8 text-center font-mono text-xs uppercase tracking-[0.18em] text-mist">
                      No messages yet.
                    </div>
                  ) : (
                    (messages ?? []).map((m) => (
                      <article
                        key={m._id}
                        className={`glass-strong rounded-2xl ${
                          m.read ? "" : "border-l-2 border-l-neon"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <span
                              className={`h-2 w-2 rounded-full ${
                                m.read ? "bg-white/25" : "animate-pulse-neon bg-neon"
                              }`}
                            />
                            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                              {[m.firstName, m.lastName]
                                .filter(Boolean)
                                .join(" ")}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-[10px] uppercase tracking-wider text-mist">
                              {formatDate(m.createdAt)}
                            </span>
                            <button
                              type="button"
                              title={m.read ? "Mark unread" : "Mark read"}
                              onClick={() =>
                                markMessageRead({ id: m._id, read: !m.read })
                              }
                              className={iconBtn}
                            >
                              <Check className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              title="Delete"
                              onClick={async () => {
                                await deleteMessage({ id: m._id });
                                toast.success("Transmission deleted");
                              }}
                              className={iconBtn}
                            >
                              <Trash2 className="h-3.5 w-3.5 text-[#ff4d4d]" />
                            </button>
                          </div>
                        </div>
                        <div className="px-5 py-4">
                          <a
                            href={`mailto:${m.email}`}
                            className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-soft underline underline-offset-4"
                          >
                            {m.email}
                          </a>
                          <p className="mt-3 text-sm leading-relaxed text-ink/80">
                            {m.message}
                          </p>
                        </div>
                      </article>
                    ))
                  )}
                </div>
              </section>

              {/* comments */}
              <section>
                <div className="glass inline-flex items-center gap-2 rounded-lg px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
                  <MessageSquareText
                    className="h-4 w-4 text-blue-soft"
                    aria-hidden="true"
                  />
                  dossier comments
                </div>
                <div className="mt-5 space-y-4">
                  {allComments === undefined ? (
                    <div className="glass-strong rounded-2xl p-6 text-center font-mono text-xs uppercase tracking-[0.18em] text-mist">
                      syncing…
                    </div>
                  ) : (allComments ?? []).length === 0 ? (
                    <div className="glass-strong rounded-2xl p-6 text-center font-mono text-xs uppercase tracking-[0.18em] text-mist">
                      No comments yet.
                    </div>
                  ) : (
                    (allComments ?? []).map((c) => (
                      <div
                        key={c._id}
                        className="glass-strong rounded-2xl p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
                            {c.name}
                          </span>
                          <button
                            type="button"
                            title="Delete comment"
                            onClick={async () => {
                              await deleteComment({ id: c._id });
                              toast.success("Comment removed");
                            }}
                            className={iconBtn}
                          >
                            <Trash2 className="h-3 w-3 text-[#ff4d4d]" />
                          </button>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-mist">{c.message}</p>
                        <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-mist">
                          on {c.projectSlug} · {formatDate(c.createdAt)}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </section>
            </div>
          </>
        )}
      </div>
    </main>
  );
}