import Image from "next/image";
import type { Project } from "@/lib/site";

export function Browser({
  src,
  alt,
  url,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  url?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[10px] bg-white shadow-[0_1px_0_rgba(255,255,255,0.06)_inset,0_30px_60px_-30px_rgba(0,0,0,0.55)] ring-1 ring-black/10 ${className}`}
    >
      <div className="relative flex h-8 items-center gap-[6px] border-b border-black/[0.06] bg-[#f6f6f6] px-3.5">
        <span className="h-[9px] w-[9px] rounded-full bg-[#ff5f57]" />
        <span className="h-[9px] w-[9px] rounded-full bg-[#febc2e]" />
        <span className="h-[9px] w-[9px] rounded-full bg-[#28c840]" />
        {url && (
          <span className="absolute left-1/2 -translate-x-1/2 rounded-md bg-black/[0.05] px-10 py-0.5 text-[11px] text-black/45">
            {url}
          </span>
        )}
      </div>
      <Image
        src={src}
        alt={alt}
        width={1600}
        height={1000}
        priority={priority}
        sizes="(min-width: 1024px) 900px, 100vw"
        className="block h-auto w-full"
      />
    </div>
  );
}

export function Phone({
  src,
  alt,
  w = 600,
  h = 1137,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  w?: number;
  h?: number;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[22px] bg-white p-[3px] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)] ring-1 ring-black/10 sm:rounded-[28px] ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={w}
        height={h}
        priority={priority}
        sizes="(min-width: 1024px) 240px, 40vw"
        className="block h-auto w-full rounded-[19px] sm:rounded-[25px]"
      />
    </div>
  );
}

// A composed "presentation board" for each project, on its own panel color.
// Fixed aspect ratio; screens run off the bottom edge on purpose.
export function Board({ p, priority = false }: { p: Project; priority?: boolean }) {
  const shell = "relative aspect-[4/3] overflow-hidden sm:aspect-[16/8.5]";
  if (p.layout === "phones") {
    return (
      <div className="relative aspect-[16/10] overflow-hidden sm:aspect-[16/7.5]" style={{ background: p.panel }}>
        <div className="grid grid-cols-3 gap-2 px-4 pt-[7%] sm:grid-cols-4 sm:gap-7 sm:px-12 sm:pt-[9%]">
          {p.images.map((img, i) => (
            <Phone
              key={img.src}
              src={img.src}
              alt={img.alt}
              priority={priority}
              className={`${i % 2 ? "mt-[18%]" : ""} ${i === 3 ? "hidden sm:block" : ""}`}
            />
          ))}
        </div>
      </div>
    );
  }
  if (p.layout === "mixed") {
    const [wide, tall] = p.images;
    return (
      <div className={shell} style={{ background: p.panel }}>
        <div className="relative mx-auto h-full max-w-5xl px-5 pt-[7%] sm:px-12">
          <Browser src={wide.src} alt={wide.alt} url={p.urlLabel} priority={priority} className="w-[84%]" />
          <Phone
            src={tall.src}
            alt={tall.alt}
            w={tall.w}
            h={tall.h}
            className="absolute right-5 top-[24%] w-[23%] sm:right-12"
          />
        </div>
      </div>
    );
  }
  return (
    <div className={shell} style={{ background: p.panel }}>
      <div className="relative mx-auto h-full max-w-5xl px-5 pt-[7%] sm:px-12">
        <Browser src={p.images[0].src} alt={p.images[0].alt} url={p.urlLabel} priority={priority} className="w-[80%]" />
        {p.images[1] && (
          <Browser
            src={p.images[1].src}
            alt={p.images[1].alt}
            className="absolute right-5 top-[34%] w-[50%] sm:right-12"
          />
        )}
      </div>
    </div>
  );
}
