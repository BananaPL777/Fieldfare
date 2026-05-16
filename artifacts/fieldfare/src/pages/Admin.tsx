import { useState } from "react";
import { useGetAdminSubmissions } from "@workspace/api-client-react";
import { SITE_CONFIG } from "../config";
import { Redirect } from "wouter";

function StatCard({ label, value, sub }: { label: string; value: string | number; sub?: string }) {
  return (
    <div className="bg-card border border-border rounded-xl p-5 flex flex-col gap-1">
      <span className="text-xs uppercase tracking-widest text-muted-foreground font-sans">{label}</span>
      <span className="text-3xl font-serif font-bold text-foreground">{value}</span>
      {sub && <span className="text-sm text-muted-foreground font-sans">{sub}</span>}
    </div>
  );
}

function VariantBadge({ variant }: { variant: string }) {
  const isBase = variant === "base";
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium font-sans ${
        isBase
          ? "bg-[#243B2E]/10 text-[#243B2E]"
          : "bg-amber-100 text-amber-800"
      }`}
    >
      {isBase ? "Base" : "Morphing"}
    </span>
  );
}

function AnswerRow({ questionId, answer }: { questionId: string; answer: string }) {
  return (
    <div className="py-1.5 grid grid-cols-[1fr_2fr] gap-4 text-sm font-sans">
      <span className="text-muted-foreground">{questionId}</span>
      <span className="text-foreground">{answer || <em className="text-muted-foreground">—</em>}</span>
    </div>
  );
}

type Answer = { questionId: string; answer: string };

function SubmissionRow({ submission }: {
  submission: { id: number; variant: string; answers: Answer[]; createdAt: string };
}) {
  const [open, setOpen] = useState(false);
  const date = new Date(submission.createdAt);
  const answers = Array.isArray(submission.answers)
    ? (submission.answers as Answer[])
    : [];

  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <button
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted/40 transition-colors text-left"
        onClick={() => setOpen((v) => !v)}
      >
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground font-mono">#{submission.id}</span>
          <VariantBadge variant={submission.variant} />
          <span className="text-xs text-muted-foreground font-sans">
            {answers.filter((a) => a.answer?.trim()).length}/{answers.length} answers
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs text-muted-foreground font-sans hidden sm:block">
            {date.toLocaleDateString()} {date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </span>
          <svg
            className={`w-4 h-4 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
            fill="none" viewBox="0 0 24 24" stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {open && (
        <div className="border-t border-border px-4 py-3 bg-muted/20 divide-y divide-border/60">
          {answers.length === 0 ? (
            <p className="text-sm text-muted-foreground py-2 font-sans">No answers recorded.</p>
          ) : (
            answers.map((a) => (
              <AnswerRow key={a.questionId} questionId={a.questionId} answer={a.answer} />
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default function Admin() {
  if (!SITE_CONFIG.adminDashboardEnabled) {
    return <Redirect to="/" />;
  }

  const { data, isLoading, isError, refetch } = useGetAdminSubmissions();

  const splitPct =
    data && data.total > 0
      ? Math.round((data.morphingCount / data.total) * 100)
      : null;

  return (
    <div className="min-h-screen bg-background px-4 py-12 max-w-4xl mx-auto">
      <div className="mb-8 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground mb-1">Admin Dashboard</h1>
          <p className="text-muted-foreground text-sm font-sans">Exit questionnaire submissions &amp; variant analytics</p>
        </div>
        <button
          onClick={() => refetch()}
          className="text-sm font-sans text-primary border border-primary/30 rounded-lg px-3 py-1.5 hover:bg-primary/5 transition-colors"
        >
          Refresh
        </button>
      </div>

      {isLoading && (
        <div className="text-center py-20 text-muted-foreground font-sans text-sm">Loading submissions…</div>
      )}

      {isError && (
        <div className="text-center py-20 text-destructive font-sans text-sm">
          Failed to load data. Is the API server running?
        </div>
      )}

      {data && (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            <StatCard label="Total submissions" value={data.total} />
            <StatCard label="Base variant" value={data.baseCount} />
            <StatCard label="Morphing variant" value={data.morphingCount} />
            <StatCard
              label="Morphing split"
              value={splitPct !== null ? `${splitPct}%` : "—"}
              sub={splitPct !== null ? `${100 - splitPct}% base` : "No data yet"}
            />
          </div>

          {data.total > 0 && (
            <div className="mb-4">
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full bg-amber-400 rounded-full transition-all"
                  style={{ width: `${splitPct ?? 0}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground font-sans mt-1">
                <span>Base ({data.baseCount})</span>
                <span>Morphing ({data.morphingCount})</span>
              </div>
            </div>
          )}

          <h2 className="font-serif text-lg font-semibold mt-8 mb-3 text-foreground">
            Submissions {data.total > 0 && <span className="text-muted-foreground font-sans text-sm font-normal">({data.total} total, newest first)</span>}
          </h2>

          {data.submissions.length === 0 ? (
            <div className="border border-dashed border-border rounded-xl py-16 text-center text-muted-foreground font-sans text-sm">
              No submissions yet. They'll appear here once visitors complete the exit questionnaire.
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {data.submissions.map((s) => (
                <SubmissionRow key={s.id} submission={s as { id: number; variant: string; answers: Answer[]; createdAt: string }} />
              ))}
            </div>
          )}
        </>
      )}

      <p className="mt-10 text-xs text-muted-foreground/60 font-sans text-center">
        Toggle off via <code className="font-mono">adminDashboardEnabled</code> in <code className="font-mono">src/config.ts</code>
      </p>
    </div>
  );
}
