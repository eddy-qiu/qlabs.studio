"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { budgets, projectTypes, site } from "@/lib/site";

// Forms open the visitor's email client with a prefilled message, so the
// site stays fully static and needs no backend or third-party form service.
function openMail(subject: string, lines: [string, string][]) {
  const body = lines
    .filter(([, v]) => v.trim())
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n\n");
  window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}

const inputCls =
  "w-full rounded-md bg-white/[0.04] px-3.5 py-3 text-[15px] text-foreground ring-1 ring-white/10 placeholder:text-muted/60 outline-none transition-shadow focus:ring-white/40";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm text-muted">
        {label}
      </span>
      {children}
    </label>
  );
}

function Chips({
  options,
  value,
  onChange,
  multi = false,
}: {
  options: string[];
  value: string[];
  onChange: (v: string[]) => void;
  multi?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const active = value.includes(o);
        return (
          <button
            key={o}
            type="button"
            aria-pressed={active}
            onClick={() =>
              onChange(
                multi
                  ? active
                    ? value.filter((x) => x !== o)
                    : [...value, o]
                  : active
                    ? []
                    : [o],
              )
            }
            className={`rounded-full px-3.5 py-1.5 text-sm ring-1 transition-colors ${
              active
                ? "bg-foreground text-background ring-foreground"
                : "text-muted ring-white/15 hover:text-foreground hover:ring-white/40"
            }`}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}

function Sent({ onReset }: { onReset: () => void }) {
  return (
    <div className="rounded-xl bg-white/[0.04] p-6 text-sm ring-1 ring-white/10">
      <p className="font-bold">Your email app should have opened with everything filled in.</p>
      <p className="mt-2 text-muted">
        Hit send and we will reply within one business day. Nothing opened? Email{" "}
        <a href={`mailto:${site.email}`} className="text-foreground underline underline-offset-4">
          {site.email}
        </a>{" "}
        directly.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-4 text-sm text-muted underline underline-offset-4 hover:text-foreground"
      >
        Edit message
      </button>
    </div>
  );
}

export function ContactForm() {
  const [types, setTypes] = useState<string[]>([]);
  const [budget, setBudget] = useState<string[]>([]);
  const [sent, setSent] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "");
    openMail(`New project: ${name}${types.length ? ` (${types.join(", ")})` : ""}`, [
      ["Name", name],
      ["Email", String(f.get("email") ?? "")],
      ["Company / link", String(f.get("company") ?? "")],
      ["Building", types.join(", ")],
      ["Budget", budget.join("")],
      ["Timeline", String(f.get("timeline") ?? "")],
      ["Details", String(f.get("details") ?? "")],
    ]);
    setSent(true);
  }

  if (sent) return <Sent onReset={() => setSent(false)} />;

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name">
          <input name="name" required className={inputCls} placeholder="Jane Doe" />
        </Field>
        <Field label="Email">
          <input
            name="email"
            type="email"
            required
            className={inputCls}
            placeholder="jane@company.com"
          />
        </Field>
      </div>
      <Field label="Company or website (optional)">
        <input name="company" className={inputCls} placeholder="company.com" />
      </Field>
      <div>
        <span className="mb-2 block text-sm text-muted">
          What are you building?
        </span>
        <Chips options={projectTypes} value={types} onChange={setTypes} multi />
      </div>
      <div>
        <span className="mb-2 block text-sm text-muted">
          Budget
        </span>
        <Chips options={budgets} value={budget} onChange={setBudget} />
      </div>
      <Field label="Timeline (optional)">
        <input name="timeline" className={inputCls} placeholder="launch by March" />
      </Field>
      <Field label="Tell us about it">
        <textarea
          name="details"
          required
          rows={5}
          className={`${inputCls} resize-y`}
          placeholder="What it does, who it's for, and anything that already exists."
        />
      </Field>
      <button
        type="submit"
        className="group inline-flex w-full items-center justify-center gap-2 rounded-md bg-foreground px-6 py-3.5 text-[15px] font-medium text-background transition-opacity hover:opacity-85 sm:w-auto"
      >
        Send project details
        <span className="transition-transform group-hover:translate-x-0.5">&rarr;</span>
      </button>
    </form>
  );
}

export function TeardownForm() {
  const [sent, setSent] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const url = String(f.get("url") ?? "");
    openMail(`Free teardown: ${url}`, [
      ["Link", url],
      ["Email", String(f.get("email") ?? "")],
      ["Focus", String(f.get("focus") ?? "")],
    ]);
    setSent(true);
  }

  if (sent) return <Sent onReset={() => setSent(false)} />;

  return (
    <form onSubmit={submit} className="space-y-4">
      <Field label="Link to your app or site">
        <input
          name="url"
          required
          className={inputCls}
          placeholder="apps.apple.com/... or yoursite.com"
        />
      </Field>
      <Field label="Your email">
        <input name="email" type="email" required className={inputCls} placeholder="you@company.com" />
      </Field>
      <Field label="Anything to focus on? (optional)">
        <input name="focus" className={inputCls} placeholder="onboarding, paywall, landing page..." />
      </Field>
      <button
        type="submit"
        className="w-full rounded-md bg-foreground px-6 py-3.5 text-[15px] font-medium text-background transition-opacity hover:opacity-85"
      >
        Get my free teardown
      </button>
    </form>
  );
}
