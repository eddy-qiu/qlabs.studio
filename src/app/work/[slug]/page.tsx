import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Board, Browser, Phone } from "@/components/frames";
import { projects } from "@/lib/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: `${p.name} case study | qlabs`, description: p.intro };
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idx = projects.findIndex((x) => x.slug === slug);
  if (idx === -1) notFound();
  const p = projects[idx];
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      <Nav />
      <main>
        <header className="mx-auto max-w-3xl px-5 pt-16 text-center sm:px-8 sm:pt-24">
          <p className="text-sm text-muted">
            <Link href="/#work" className="hover:text-foreground">
              Work
            </Link>
            <span className="mx-2">/</span>
            {p.name}
          </p>
          <h1 className="mt-5 text-5xl font-medium tracking-[-0.04em] sm:text-7xl">{p.name}</h1>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted">{p.intro}</p>
        </header>

        <div className="mx-auto mt-10 max-w-6xl px-5 sm:mt-14 sm:px-8">
          <div className="overflow-hidden rounded-2xl">
            <Board p={p} priority />
          </div>
        </div>

        <section className="mx-auto mt-10 grid max-w-6xl grid-cols-2 gap-x-8 gap-y-6 border-b border-border px-5 pb-10 text-sm sm:mt-16 sm:grid-cols-4 sm:pb-12 sm:px-8">
          {[
            ["Type", p.kind],
            ["Year", p.year],
            ["Focus", p.tags.join(", ")],
            ["Stack", p.stack.join(", ")],
          ].map(([k, v]) => (
            <div key={k}>
              <p className="text-muted">{k}</p>
              <p className="mt-1.5 leading-relaxed">{v}</p>
            </div>
          ))}
        </section>

        <article className="mx-auto max-w-2xl px-5 py-14 sm:px-8 sm:py-20">
          <h2 className="text-2xl font-medium tracking-tight">Overview</h2>
          <div className="mt-5 space-y-5 text-lg leading-relaxed text-muted">
            {p.paragraphs.map((t) => (
              <p key={t.slice(0, 24)}>{t}</p>
            ))}
          </div>

          <h2 className="mt-12 text-2xl font-medium tracking-tight sm:mt-16">What we built</h2>
          <dl className="mt-6 divide-y divide-border border-y border-border">
            {p.built.map((b) => (
              <div key={b.title} className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className="font-medium">{b.title}</dt>
                <dd className="leading-relaxed text-muted">{b.body}</dd>
              </div>
            ))}
          </dl>

          {p.stats.length > 0 && (
            <>
              <h2 className="mt-12 text-2xl font-medium tracking-tight sm:mt-16">By the numbers</h2>
              <dl className="mt-6 grid grid-cols-3 gap-6">
                {p.stats.map(([k, v]) => (
                  <div key={v}>
                    <dt className="text-4xl font-medium tracking-[-0.04em]">{k}</dt>
                    <dd className="mt-2 text-sm text-muted">{v}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}

          {p.url && (
            <a
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="mt-16 inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-medium ring-1 ring-white/15 hover:bg-white/5"
            >
              Visit {p.urlLabel} &#8599;
            </a>
          )}
        </article>

        {/* gallery */}
        <section className="border-t border-border bg-[#0d0d0d] py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="text-sm text-muted">Gallery</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {p.images.map((img) =>
                img.w > img.h ? (
                  <div key={img.src} className="rounded-2xl p-6 sm:p-10" style={{ background: p.panel }}>
                    <Browser src={img.src} alt={img.alt} url={p.urlLabel} />
                  </div>
                ) : (
                  <div key={img.src} className="grid place-items-center rounded-2xl p-6 sm:p-10" style={{ background: p.panel }}>
                    <Phone src={img.src} alt={img.alt} w={img.w} h={img.h} className="w-1/2" />
                  </div>
                ),
              )}
            </div>
          </div>
        </section>

        <section className="bg-paper text-ink">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-14 sm:px-8 sm:py-20 md:flex-row md:items-center">
            <div>
              <h2 className="text-4xl font-medium tracking-[-0.03em] sm:text-5xl">Have something similar in mind?</h2>
              <p className="mt-3 text-lg text-ink-muted">Start with a one-week trial. Fixed price, no lock-in.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/#contact" className="rounded-md bg-ink px-6 py-3.5 font-medium text-paper hover:opacity-85">
                Start a project
              </Link>
              <Link
                href={`/work/${next.slug}`}
                className="rounded-md px-6 py-3.5 font-medium ring-1 ring-black/15 hover:bg-white"
              >
                Next: {next.name} &rarr;
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
