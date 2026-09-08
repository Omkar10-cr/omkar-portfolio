import { ArrowLeft, Check, Inbox, Lock, LogOut, MessageSquareText, Trash2 } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useAuth } from "@/hooks/use-auth";

const OWNER_EMAIL = "naikomkar1001@gmail.com";
import { EMAIL, SectionTag } from "@/components/portfolio/shared";

function formatDate(ts: number) {
  return new Date(ts).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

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
    { label: "transmissions", value: messages?.length ?? "—", color: "text-neo-yellow" },
    { label: "unread", value: unread, color: unread > 0 ? "text-neo-red" : "text-neo-green" },
    { label: "field comments", value: allComments?.length ?? "—", color: "text-neo-blue" },
  ];

  return (
    <main className="min-h-screen bg-paper px-4 py-10 text-ink sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 border-[3px] border-ink bg-panel px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] shadow-hard-xs press-hard-sm"
          >
            <ArrowLeft className="h-4 w-4" /> back to site
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-2 border-[3px] border-ink bg-panel px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] shadow-hard-xs press-hard-sm"
          >
            <LogOut className="h-4 w-4" /> sign out
          </button>
        </div>

        {/* restricted gate */}
        {isLoading ? (
          <div className="mt-20 text-center font-mono text-xs uppercase tracking-[0.2em] text-ink/50">
            authenticating…
          </div>
        ) : !isOwner ? (
          <div className="mx-auto mt-20 max-w-xl border-[3px] border-ink bg-panel p-8 text-center shadow-hard">
            <div className="mx-auto flex h-14 w-14 items-center justify-center border-[3px] border-ink bg-neo-red shadow-hard-xs">
              <Lock className="h-6 w-6 text-paper" />
            </div>
            <h1 className="mt-6 text-2xl font-bold uppercase tracking-tight">
              Access Restricted
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-ink/60">
              The command center is bound to the site owner&apos;s account
              ({EMAIL}). Sign in with the owner email address to open the
              inbox.
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/40">
              you are signed in as {user?.email ?? "unknown"}
            </p>
          </div>
        ) : (
          <>
            {/* header */}
            <header className="mt-10">
              <SectionTag index="07" label="Command Center" />
              <h1 className="mt-6 text-[clamp(2rem,5vw,3.4rem)] font-bold uppercase leading-[0.98] tracking-tight">
                Incoming Transmissions
              </h1>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink/60">
                Every message from the dispatch node and every comment left on a
                project dossier, in one place.
              </p>
            </header>

            {/* stats */}
            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="border-[3px] border-ink bg-panel p-5 shadow-hard-sm"
                >
                  <div className={`font-mono text-3xl font-bold ${s.color}`}>
                    {s.value}
                  </div>
                  <div className="mt-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-3">
              {/* messages inbox */}
              <section className="lg:col-span-2">
                <div className="flex items-center gap-2 border-[3px] border-ink bg-panel px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] shadow-hard-xs">
                  <Inbox className="h-4 w-4 text-neo-yellow" />
                  message inbox
                </div>
                <div className="mt-5 space-y-5">
                  {messages === undefined ? (
                    <div className="border-[3px] border-ink bg-panel p-6 text-center font-mono text-xs uppercase tracking-[0.18em] text-ink/50 shadow-hard-xs">
                      syncing…
                    </div>
                  ) : (messages ?? []).length === 0 ? (
                    <div className="border-[3px] border-ink bg-panel p-8 text-center font-mono text-xs uppercase tracking-[0.18em] text-ink/50 shadow-hard-xs">
                      // no transmissions yet — quiet so far
                    </div>
                  ) : (
                    (messages ?? []).map((m) => (
                      <article
                        key={m._id}
                        className={`border-[3px] border-ink bg-panel shadow-hard-xs ${
                          m.read ? "" : "border-l-neo-yellow"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink/15 px-5 py-3">
                          <div className="flex items-center gap-3">
                            <span
                              className={`h-2.5 w-2.5 rounded-full ${
                                m.read ? "bg-ink/25" : "bg-neo-yellow"
                              }`}
                            />
                            <span className="font-mono text-xs font-bold uppercase tracking-[0.14em]">
                              {m.firstName} {m.lastName}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-[10px] uppercase tracking-wider text-ink/40">
                              {formatDate(m.createdAt)}
                            </span>
                            <button
                              type="button"
                              title={m.read ? "Mark unread" : "Mark read"}
                              onClick={() =>
                                markMessageRead({ id: m._id, read: !m.read })
                              }
                              className="flex h-8 w-8 items-center justify-center border-2 border-ink bg-paper shadow-hard-xs press-hard-sm"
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
                              className="flex h-8 w-8 items-center justify-center border-2 border-ink bg-paper shadow-hard-xs press-hard-sm"
                            >
                              <Trash2 className="h-3.5 w-3.5 text-neo-red" />
                            </button>
                          </div>
                        </div>
                        <div className="px-5 py-4">
                          <a
                            href={`mailto:${m.email}`}
                            className="font-mono text-[11px] font-bold uppercase tracking-wider text-neo-blue underline underline-offset-4"
                          >
                            {m.email}
                          </a>
                          <p className="mt-3 text-sm leading-relaxed text-ink/75">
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
                <div className="flex items-center gap-2 border-[3px] border-ink bg-panel px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] shadow-hard-xs">
                  <MessageSquareText className="h-4 w-4 text-neo-blue" />
                  dossier comments
                </div>
                <div className="mt-5 space-y-4">
                  {allComments === undefined ? (
                    <div className="border-[3px] border-ink bg-panel p-6 text-center font-mono text-xs uppercase tracking-[0.18em] text-ink/50 shadow-hard-xs">
                      syncing…
                    </div>
                  ) : (allComments ?? []).length === 0 ? (
                    <div className="border-[3px] border-ink bg-panel p-6 text-center font-mono text-xs uppercase tracking-[0.18em] text-ink/50 shadow-hard-xs">
                      // no comments logged yet
                    </div>
                  ) : (
                    (allComments ?? []).map((c) => (
                      <div
                        key={c._id}
                        className="border-[3px] border-ink bg-panel p-4 shadow-hard-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em]">
                            {c.name}
                          </span>
                          <button
                            type="button"
                            title="Delete comment"
                            onClick={async () => {
                              await deleteComment({ id: c._id });
                              toast.success("Comment removed");
                            }}
                            className="flex h-7 w-7 items-center justify-center border-2 border-ink bg-paper shadow-hard-xs press-hard-sm"
                          >
                            <Trash2 className="h-3 w-3 text-neo-red" />
                          </button>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-ink/60">
                          {c.message}
                        </p>
                        <p className="mt-2 font-mono text-[9px] uppercase tracking-wider text-ink/35">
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