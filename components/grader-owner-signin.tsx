"use client";

import { useState } from "react";

/** The passcode screen for the private grader. */
export function OwnerSignIn({ configured }: { configured: boolean }) {
  const [passcode, setPasscode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function signIn(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/grader/owner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      if (res.ok) return window.location.reload();
      setError((await res.json().catch(() => ({}))).error || "Something went wrong. Please try again.");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="flex min-h-[calc(100dvh-4rem)] flex-col bg-panel">
      <div className="mx-auto w-full max-w-md px-4 pb-16 pt-12 text-center sm:px-6 sm:pt-24">
        <h1 className="text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-[2.5rem]">Private grader</h1>
        {configured ? (
          <form onSubmit={signIn} className="mt-8 grid gap-4 rounded-[28px] border border-line bg-background p-5 text-left sm:p-7">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium">Passcode</span>
              <input
                className="w-full rounded-[10px] border border-line bg-background px-4 py-3 text-lg outline-none transition focus:border-foreground"
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                autoComplete="current-password"
                required
              />
            </label>
            <button type="submit" disabled={busy} className="btn-primary w-full text-lg disabled:opacity-60">
              {busy ? "Checking" : "Open the grader"}
            </button>
            {error && (
              <p role="alert" className="font-medium text-danger">
                {error}
              </p>
            )}
          </form>
        ) : (
          <p className="mt-4 text-lg text-muted">No passcode is set yet. Add GRADER_OWNER_KEY (12 characters or more) in Vercel, then redeploy.</p>
        )}
      </div>
    </section>
  );
}
