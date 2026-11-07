import Link from "next/link";

export default function Home() {
  return (
    <main className="h-dvh overflow-hidden flex flex-col justify-between p-6 sm:p-10 text-xs">
      <div className="flex justify-between">
        <span>qlabs</span>
        <span className="text-muted">software studio</span>
      </div>

      <h1 className="text-center font-bold leading-none tracking-[-0.08em] text-[clamp(6rem,30vw,28rem)] select-none">
        q
      </h1>

      <div className="flex justify-between items-end">
        <a
          href="mailto:support@qlabs.studio"
          className="hover:text-muted transition-colors"
        >
          support@qlabs.studio
        </a>
        <div className="flex gap-6 text-muted">
          <Link href="/privacy" className="hover:text-foreground transition-colors">
            privacy
          </Link>
          <span>&copy; {new Date().getFullYear()}</span>
        </div>
      </div>
    </main>
  );
}
