import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { ContactForm, TeardownForm } from "@/components/forms";
import { ServiceArt } from "@/components/service-art";
import { Board, Browser, Phone } from "@/components/frames";
import {
  alsoBuilding,
  compare,
  faqs,
  plans,
  projects,
  services,
  site,
  steps,
} from "@/lib/site";

function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

// Left-aligned title with an optional note on the right, used by most sections.
function Head({ title, note, light = false }: { title: string; note?: string; light?: boolean }) {
  return (
    <div className="grid gap-4 md:grid-cols-12 md:items-end">
      <h2 className="text-balance text-[2.1rem] leading-[1.08] font-medium tracking-[-0.03em] sm:text-4xl md:col-span-7 md:text-[3.25rem] md:leading-[1.05]">
        {title}
      </h2>
      {note && (
        <p className={`text-pretty md:col-span-4 md:col-start-9 ${light ? "text-ink-muted" : "text-muted"}`}>
          {note}
        </p>
      )}
    </div>
  );
}

export default function Home() {
  const [pepty] = projects;

  return (
    <>
      <Nav />
      <main>
        {/* hero */}
        <section className="pt-12 sm:pt-28">
          <Container className="text-center">
            <p className="inline-flex items-center gap-2 text-sm text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {site.availability}
            </p>
            <h1 className="mx-auto mt-6 max-w-4xl text-balance text-[clamp(2.5rem,6vw,4.75rem)] font-medium leading-[1.04] tracking-[-0.035em]">
              Design and engineering for apps, web apps and AI products.
            </h1>
            <p className="mx-auto mt-5 max-w-[34rem] text-pretty text-[17px] leading-relaxed sm:mt-6 sm:text-lg text-muted">
              qlabs is a small studio that takes products from idea to launch. We run our own
              apps too, so we build for what happens after launch day.
            </p>
            <div className="mt-8 flex justify-center gap-3 sm:mt-9">
              <a
                href="#contact"
                className="flex-1 rounded-md bg-foreground px-5 py-3.5 text-[15px] sm:flex-none sm:px-6 font-medium text-background transition-opacity hover:opacity-85"
              >
                Start a project
              </a>
              <a
                href="#work"
                className="flex-1 rounded-md px-5 py-3.5 text-[15px] font-medium sm:flex-none sm:px-6 ring-1 ring-white/15 transition-colors hover:bg-white/5"
              >
                See our work
              </a>
            </div>
          </Container>

          <Container className="mt-12 sm:mt-20">
            {/* phone-width composition: one browser, one overlapping phone */}
            <div className="relative aspect-[6/5] overflow-hidden rounded-2xl bg-[#e9e7e3] sm:hidden">
              <Browser
                src="/work/betterfhr.webp"
                alt="BetterFHR, a web app we built"
                url="betterfhr.com"
                priority
                className="absolute left-4 top-[9%] w-[80%]"
              />
              <Phone
                src={pepty.images[0].src}
                alt="Pepty iOS app"
                priority
                className="absolute right-4 top-[30%] w-[33%]"
              />
            </div>
            <div className="relative hidden aspect-[16/8] overflow-hidden rounded-2xl bg-[#e9e7e3] sm:block">
              <div className="grid grid-cols-12 items-start gap-6 px-12 pt-[5%]">
                <div className="col-span-7">
                  <Browser src="/work/betterfhr.webp" alt="BetterFHR, a web app we built" url="betterfhr.com" priority />
                </div>
                <div className="col-span-5 grid grid-cols-2 gap-6">
                  <Phone src={pepty.images[0].src} alt="Pepty iOS app" priority />
                  <Phone src={pepty.images[2].src} alt="Pepty calendar" priority className="mt-[30%]" />
                </div>
              </div>
            </div>
            <div className="mt-3 flex justify-between text-xs text-muted">
              <span>BetterFHR, web app</span>
              <span>Pepty, iOS and Android</span>
            </div>
          </Container>
        </section>

        {/* proof */}
        <section className="mt-14 border-y border-border sm:mt-24">
          <Container>
            <dl className="grid grid-cols-3 divide-x divide-border">
              {[
                ["4.9", "App Store rating", "Pepty's App Store rating across 82 reviews"],
                ["706k", "hotel rates a day", "nightly hotel rates BetterFHR indexes every day"],
                ["48h", "to a fixed quote", "from first call to a fixed-price quote"],
              ].map(([k, short, long]) => (
                <div key={k} className="px-3 py-6 first:pl-0 sm:px-8 sm:py-8">
                  <dt className="text-3xl font-medium tracking-[-0.04em] sm:text-5xl">{k}</dt>
                  <dd className="mt-1.5 text-xs leading-snug text-muted sm:mt-2 sm:max-w-[16rem] sm:text-sm">
                    <span className="sm:hidden">{short}</span>
                    <span className="hidden sm:inline">{long}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>

        {/* work */}
        <section id="work" className="scroll-mt-28 py-16 sm:py-32">
          <Container>
            <Head
              title="Selected work"
              note="Products we designed, built and launched. Two of them are our own, which is how we learned what it takes to keep an app growing."
            />
            <div className="mt-10 space-y-16 sm:mt-16 sm:space-y-32">
              {projects.map((p, i) => (
                <article key={p.slug}>
                  <Link href={`/work/${p.slug}`} className="group block">
                    <div className="overflow-hidden rounded-2xl transition-transform duration-500 group-hover:scale-[0.995]">
                      <Board p={p} priority={i === 0} />
                    </div>
                  </Link>
                  <div className="mt-6 grid gap-4 sm:mt-8 sm:gap-6 md:grid-cols-12">
                    <div className="md:col-span-4">
                      <h3 className="text-3xl font-medium tracking-[-0.03em]">{p.name}</h3>
                      <p className="mt-1 text-sm text-muted">
                        {p.kind} &middot; {p.tags.join(", ")}
                      </p>
                    </div>
                    <div className="md:col-span-5">
                      <p className="text-lg leading-relaxed">{p.intro}</p>
                      <p className="mt-3 hidden leading-relaxed text-muted sm:block">{p.paragraphs[0]}</p>
                    </div>
                    <div className="flex flex-col justify-between gap-6 md:col-span-3">
                      {p.stats.length > 0 && (
                        <dl className="space-y-3">
                          {p.stats.slice(0, 2).map(([k, v]) => (
                            <div key={v} className="flex items-baseline gap-3 border-b border-border pb-3">
                              <dt className="w-16 shrink-0 text-xl font-medium">{k}</dt>
                              <dd className="text-sm text-muted">{v}</dd>
                            </div>
                          ))}
                        </dl>
                      )}
                      <div className="flex gap-5 text-sm font-medium">
                        <Link href={`/work/${p.slug}`} className="group inline-flex items-center gap-1.5">
                          Read case study
                          <span className="transition-transform group-hover:translate-x-0.5">&rarr;</span>
                        </Link>
                        {p.url && (
                          <a href={p.url} target="_blank" rel="noreferrer" className="text-muted hover:text-foreground">
                            {p.urlLabel} &#8599;
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-16 border-t border-border pt-8 sm:mt-28">
              <p className="text-sm text-muted">Also in the works</p>
              <div className="mt-6 grid gap-8 md:grid-cols-3">
                {alsoBuilding.map((a) => (
                  <div key={a.name}>
                    <p className="font-medium">
                      {a.name} <span className="ml-1 text-sm font-normal text-muted">{a.kind}</span>
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{a.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* services */}
        <section id="services" className="scroll-mt-28 border-t border-border bg-[#0d0d0d] py-16 sm:py-32">
          <Container>
            <Head
              title="What we build"
              note="One studio for design, engineering and launch, so nothing falls through the cracks between vendors."
            />
            <div className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-border ring-1 ring-border sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <article key={s.title} className="group bg-[#0d0d0d] p-5 sm:p-7">
                  <div className="-mx-2 mb-4 hidden text-foreground/70 transition-colors duration-300 group-hover:text-foreground sm:block">
                    <ServiceArt art={s.art} />
                  </div>
                  <h3 className="text-lg font-medium">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.body}</p>
                  <p className="mt-5 text-xs text-muted/70">{s.stack}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        {/* compare */}
        <section className="bg-paper py-24 text-ink sm:py-32">
          <Container>
            <Head title="How we compare" note="What you get with qlabs next to the usual options." light />
            {/* phone width: one card per row, qlabs answer first */}
            <dl className="mt-10 divide-y divide-black/10 border-y border-black/10 md:hidden">
              {compare.rows.map(([label, ours, ...theirs]) => (
                <div key={label} className="py-4">
                  <dt className="text-sm text-ink-muted">{label}</dt>
                  <dd className="mt-1 text-[17px] font-medium">{ours}</dd>
                  <dd className="mt-2 space-y-0.5 text-sm text-ink-muted">
                    {theirs.map((t, i) => (
                      <p key={i}>
                        <span className="text-ink/70">{compare.cols[i + 1]}:</span> {t}
                      </p>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-14 hidden md:block">
              <table className="w-full border-collapse text-left text-[15px]">
                <thead>
                  <tr>
                    <th className="w-[16%]" />
                    {compare.cols.map((c, i) => (
                      <th
                        key={c}
                        className={`px-5 pb-5 pt-6 font-medium ${
                          i === 0 ? "rounded-t-xl bg-white font-mono text-lg font-bold" : "text-ink-muted"
                        }`}
                      >
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compare.rows.map(([label, ...cells], r) => (
                    <tr key={label}>
                      <td className="border-t border-black/10 py-4 pr-4 text-sm text-ink-muted">{label}</td>
                      {cells.map((c, i) => (
                        <td
                          key={i}
                          className={`border-t border-black/10 px-5 py-4 ${
                            i === 0
                              ? `bg-white font-medium ${r === compare.rows.length - 1 ? "rounded-b-xl" : ""}`
                              : "text-ink-muted"
                          }`}
                        >
                          {c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Container>
        </section>

        {/* process */}
        <section className="py-16 sm:py-32">
          <Container>
            <Head title="How a project runs" note="You see working software every week, not a reveal at the end." />
            <ol className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 sm:mt-16 sm:gap-10 lg:grid-cols-4 lg:gap-8">
              {steps.map((s, i) => (
                <li key={s.title} className="border-t border-border pt-5 sm:pt-6">
                  <div className="flex items-start gap-2 sm:gap-3">
                    <span className="text-5xl font-light leading-[0.8] tracking-[-0.05em] sm:text-7xl">{i + 1}</span>
                    <span className="text-sm text-muted">({s.title})</span>
                  </div>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted sm:mt-6 sm:text-base">{s.body}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* pricing */}
        <section id="pricing" className="scroll-mt-28 border-t border-border py-16 sm:py-32">
          <Container>
            <Head
              title="Start with a trial week"
              note="Work with us for one week before you commit. You keep the prototype and plan either way."
            />
            {/* swipeable row on phones, hairline grid from md up */}
            <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:-mx-8 sm:px-8 md:mx-0 md:mt-16 md:grid md:grid-cols-2 md:gap-px md:overflow-hidden md:rounded-2xl md:bg-border md:p-0 md:ring-1 md:ring-border lg:grid-cols-4">
              {plans.map((p) => (
                <article
                  key={p.name}
                  className={`flex w-[84%] shrink-0 snap-center flex-col rounded-2xl p-6 ring-1 ring-border md:w-auto md:rounded-none md:p-7 md:ring-0 ${p.featured ? "bg-foreground text-background" : "bg-background"}`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium">{p.name}</h3>
                    {p.featured && <span className="text-xs text-background/60">Where most start</span>}
                  </div>
                  <p className="mt-6 text-4xl font-medium tracking-[-0.03em]">{p.price}</p>
                  <p className={`mt-1 h-5 text-sm ${p.featured ? "text-background/60" : "text-muted"}`}>{p.unit}</p>
                  <p className={`mt-6 text-[15px] leading-relaxed ${p.featured ? "text-background/75" : "text-muted"}`}>
                    {p.body}
                  </p>
                  <ul className={`mt-6 flex-1 divide-y text-sm ${p.featured ? "divide-black/10" : "divide-border"}`}>
                    {p.points.map((pt) => (
                      <li key={pt} className="py-2.5">
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={p.href}
                    className={`mt-8 rounded-md py-3 text-center text-sm font-medium transition-opacity hover:opacity-85 ${
                      p.featured ? "bg-background text-foreground" : "ring-1 ring-white/15"
                    }`}
                  >
                    {p.cta}
                  </a>
                </article>
              ))}
            </div>
          </Container>
        </section>

        {/* founder note */}
        <section className="border-t border-border py-16 sm:py-32">
          <Container>
            <div className="mx-auto max-w-2xl">
              <p className="text-sm text-muted">A note from the founder</p>
              <div className="mt-6 space-y-5 text-lg leading-relaxed sm:text-2xl sm:leading-relaxed">
                <p>
                  I started qlabs to build my own products. Pepty went from a side project to an app
                  rated 4.9 on the App Store, and along the way I learned the parts nobody warns you
                  about: store review, paywalls, ads that pay back, support at midnight.
                </p>
                <p className="text-muted">
                  Now I build the same way for founders. You get one person who is accountable for
                  your product from the first call to launch, and who cares whether it works after.
                </p>
              </div>
              <p className="mt-8 font-mono text-sm">Eddy, founder of qlabs</p>
            </div>
          </Container>
        </section>

        {/* teardown */}
        <section id="teardown" className="scroll-mt-28 bg-paper py-24 text-ink sm:py-32">
          <Container className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-sm text-ink-muted">Free teardown</p>
              <h2 className="mt-3 text-balance text-[2.1rem] leading-[1.08] font-medium tracking-[-0.03em] sm:text-4xl md:text-[3.25rem] md:leading-[1.05]">
                Find out what is holding your product back.
              </h2>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-muted">
                Send a link to your app, web app or site. We record a 3 minute video walking
                through what we would fix first, from onboarding to paywall to App Store page.
              </p>
              <figure className="mt-8 max-w-sm overflow-hidden rounded-xl bg-white p-1.5 sm:mt-10 ring-1 ring-black/10">
                <div className="relative overflow-hidden rounded-lg">
                  <Browser src="/work/pepty-web.webp" alt="Example teardown" className="shadow-none ring-0" />
                  <div className="absolute inset-0 grid place-items-center bg-black/25">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink shadow-lg">
                      &#9654;
                    </span>
                  </div>
                </div>
                <figcaption className="flex justify-between px-2 py-2 text-xs text-ink-muted">
                  <span>What you get: a short screen recording with voiceover</span>
                </figcaption>
              </figure>
            </div>
            <div className="rounded-2xl bg-black p-6 text-foreground sm:p-10 lg:col-span-5 lg:col-start-8">
              <TeardownForm />
            </div>
          </Container>
        </section>

        {/* faq */}
        <section id="faq" className="scroll-mt-28 border-t border-black/[0.06] bg-paper pb-24 pt-20 text-ink sm:pb-32">
          <Container className="grid gap-10 lg:grid-cols-12">
            <h2 className="text-4xl font-medium tracking-[-0.03em] lg:col-span-4">Questions</h2>
            <div className="divide-y divide-black/10 border-y border-black/10 lg:col-span-8">
              {faqs.map((f) => (
                <details key={f.q} className="faq group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium">
                    {f.q}
                    <span className="relative h-3 w-3 shrink-0">
                      <span className="absolute left-0 top-1/2 h-px w-3 bg-ink" />
                      <span className="absolute left-1/2 top-0 h-3 w-px bg-ink transition-transform group-open:scale-y-0" />
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-6 leading-relaxed text-ink-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </Container>
        </section>

        {/* contact */}
        <section id="contact" className="scroll-mt-28 py-16 sm:py-32">
          <Container className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-[2.6rem] font-medium tracking-[-0.035em] sm:text-6xl">Let&rsquo;s build it.</h2>
              <p className="mt-6 max-w-sm text-lg leading-relaxed text-muted">
                Tell us what you want to make. You will hear back within one business day.
              </p>
              <ol className="mt-10 space-y-4 text-[15px]">
                {[
                  "We reply with questions or a time to talk",
                  "A 20 minute call about the product",
                  "A fixed quote within two days",
                ].map((t, i) => (
                  <li key={t} className="flex gap-4">
                    <span className="text-muted">{i + 1}</span>
                    {t}
                  </li>
                ))}
              </ol>
              <a href={`mailto:${site.email}`} className="mt-10 inline-block text-sm text-muted underline underline-offset-4 hover:text-foreground">
                Or email {site.email}
              </a>
            </div>
            <div className="rounded-2xl bg-[#111] p-6 ring-1 ring-border sm:p-10 lg:col-span-7">
              <ContactForm />
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
