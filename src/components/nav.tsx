"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#teardown", label: "Free teardown" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <Link
        href="/#teardown"
        className="group flex h-9 items-center justify-center gap-2 bg-paper px-4 text-center text-[13px] font-medium text-ink"
      >
        Get a free video teardown of your app or website
        <span className="transition-transform group-hover:translate-x-0.5">&rarr;</span>
      </Link>
      <div className="border-b border-border bg-background/80 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-10">
            <Link href="/" className="font-mono text-lg font-bold tracking-tight">
              q<span className="text-muted">labs</span>
            </Link>
            <div className="hidden items-center gap-7 md:flex">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-sm text-muted transition-colors hover:text-foreground"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/#work"
              className="hidden px-4 py-2 text-sm font-medium text-muted transition-colors hover:text-foreground sm:block"
            >
              See our work
            </Link>
            <Link
              href="/#contact"
              className="rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-85"
            >
              Start a project
            </Link>
            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className="grid h-9 w-9 place-items-center rounded-md ring-1 ring-border md:hidden"
            >
              <span className="relative block h-2.5 w-4">
                <span
                  className={`absolute left-0 h-px w-4 bg-foreground transition-transform ${
                    open ? "top-1 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 h-px w-4 bg-foreground transition-transform ${
                    open ? "top-1 -rotate-45" : "top-2.5"
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>

        {open && (
          <div className="border-t border-border px-5 pb-6 pt-2 md:hidden">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block border-b border-border py-4 text-base text-muted hover:text-foreground"
              >
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
