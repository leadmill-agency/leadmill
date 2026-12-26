"use client";

import { useState } from "react";
import { getUtms, track } from "@/lib/track";
import { industries } from "@/lib/commercial";

const inputCls =
  "w-full rounded-lg border border-line bg-background px-3 py-3 transition focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent";

// Asks for a free website preview. It goes to /api/apply, so it lands in the lead sheet and
// sends the alert email like every other lead.
export function PreviewForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [started, setStarted] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    setState("sending");
    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...getUtms(),
          kind: "website-preview",
          submittedAt: new Date().toISOString(),
          fullName: v("name"),
          businessName: v("business"),
          email: v("email"),
          website: v("website"),
          market: v("area"),
          trade: v("trade"),
          page: "free-preview",
          status: "New",
          notes: `Free website preview request. Trade: ${v("trade")}. Agreed that we may use the public business information and photos for a private draft.`,
        }),
      });
      const out = (await res.json()) as { sheet?: string; email?: string };
      // Only say it arrived if it reached the sheet or the inbox.
      if (!res.ok || (out.sheet !== "ok" && out.email !== "ok")) throw new Error("not delivered");
      track("preview_requested", { trade: v("trade") });
      setState("sent");
    } catch {
      setState("error");
    }
  }

  if (state === "sent")
    return (
      <div role="status" className="rounded-3xl border border-line bg-panel p-8">
        <h2 className="display text-4xl">We have your request.</h2>
        <p className="mt-3 text-lg text-muted">
          We will email you the private link when your homepage draft is ready. If we have a question
          about your company first, we will ask by email.
        </p>
      </div>
    );

  const field = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <label className="block">
      <span className="mb-1.5 block font-medium">{label}</span>
      <input name={name} className={inputCls} {...props} />
    </label>
  );

  return (
    <form
      onSubmit={submit}
      onChange={() => {
        if (!started) {
          setStarted(true);
          track("form_start", { form: "website-preview" });
        }
      }}
      className="grid gap-5 rounded-3xl border border-line bg-panel p-6 sm:p-8"
    >
      {field("business", "Company name", { required: true, autoComplete: "organization" })}
      {field("website", "Website or Google listing (optional)", { placeholder: "yourcompany.com" })}
      {field("area", "Main city and state you serve", { required: true, placeholder: "Tampa, FL" })}
      <label className="block">
        <span className="mb-1.5 block font-medium">What you do</span>
        <select name="trade" className={inputCls} required defaultValue="">
          <option value="" disabled>
            Select one
          </option>
          {industries.map((s) => (
            <option key={s.t}>{s.t}</option>
          ))}
          <option>Another commercial service</option>
        </select>
      </label>
      {field("name", "Your name", { required: true, autoComplete: "name" })}
      {field("email", "Email", { required: true, type: "email", autoComplete: "email" })}
      <label className="flex items-start gap-3">
        <input type="checkbox" name="consent" required className="mt-1.5 h-4 w-4 shrink-0" />
        <span className="text-muted">
          I work for this company, and Leadmill may use its public information and photos to make a
          private draft.
        </span>
      </label>
      {state === "error" && (
        <p role="alert" className="rounded-lg border border-danger/40 bg-danger/10 px-4 py-3 text-danger">
          That did not go through. Please try again, or email hello@leadmill.co.
        </p>
      )}
      <button type="submit" disabled={state === "sending"} className="btn-primary text-lg disabled:opacity-60">
        {state === "sending" ? "Sending…" : "Get my free preview"}
      </button>
      <p className="text-sm text-muted">No card needed. Nothing is published until you approve it and pay.</p>
    </form>
  );
}
