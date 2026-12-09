import Link from "next/link";
import { projects, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-5 py-12 sm:px-8 sm:py-16 md:grid-cols-12">
        <div className="col-span-2 md:col-span-6">
          <p className="font-mono text-lg font-bold">
            q<span className="text-muted">labs</span>
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            Design and engineering for apps, web apps and AI products.
          </p>
          <a href={`mailto:${site.email}`} className="mt-6 inline-block text-sm hover:text-muted">
            {site.email}
          </a>
        </div>
        <nav className="text-sm md:col-span-3">
          <p className="text-muted">Work</p>
          <ul className="mt-4 space-y-2.5">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}`} className="hover:text-muted">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="text-sm md:col-span-3">
          <p className="text-muted">Studio</p>
          <ul className="mt-4 space-y-2.5">
            {[
              ["/#services", "Services"],
              ["/#pricing", "Pricing"],
              ["/#teardown", "Free teardown"],
              ["/#contact", "Start a project"],
              ["/privacy", "Privacy"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="hover:text-muted">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="mx-auto flex max-w-6xl justify-between border-t border-border px-5 py-6 text-xs text-muted sm:px-8">
        <span>&copy; {new Date().getFullYear()} qlabs LLC</span>
        <span>{site.availability}</span>
      </div>
    </footer>
  );
}
