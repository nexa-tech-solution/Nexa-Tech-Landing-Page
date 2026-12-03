import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { LibraryItem } from "@/components/nexa/libraries";

const FLIP_MS = 750;

function CoverPage({ item }: { item: LibraryItem }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-l-2xl bg-[#f3eee4]">
      <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
      {/* Spine shading. */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-black/25 to-transparent" />
    </div>
  );
}

function TextPage({ item, n, total }: { item: LibraryItem; n: number; total: number }) {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-r-2xl bg-[#fffaf0] p-5 text-left sm:p-8 md:p-10">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-black/15 to-transparent" />
      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#ea4c89] sm:text-xs">
        Story {n} of {total}
      </p>
      <h3 className="mt-3 font-display text-lg font-bold leading-tight tracking-[-0.02em] sm:text-2xl md:text-3xl">
        {item.title}
      </h3>
      {item.subtitle ? (
        <p className="mt-2 text-sm italic text-[#9e9ea7] sm:text-base" lang="vi">
          {item.subtitle}
        </p>
      ) : null}
      <p className="mt-4 text-sm leading-6 text-[#3d3d4e] sm:text-lg sm:leading-8">{item.tagline}</p>
      <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-[#f3ecff] px-2.5 py-1 text-[10px] font-semibold text-[#6b4fc8] sm:text-xs"
          >
            {tag}
          </span>
        ))}
      </div>
      <p className="mt-4 text-right font-display text-xs text-[#c7c3b8]">{n * 2}</p>
    </div>
  );
}

// An open book: cover on the left page, story details on the right. Prev/next
// turns a 3D leaf over the spine; the layer underneath already shows the destination.
export function StoryBook({ items }: { items: LibraryItem[] }) {
  const [index, setIndex] = useState(0);
  const [flip, setFlip] = useState<{ dir: 1 | -1; to: number } | null>(null);
  const total = items.length;
  const wrap = (i: number) => (i + total) % total;

  const turn = (dir: 1 | -1) => {
    if (flip) return;
    const to = wrap(index + dir);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIndex(to);
      return;
    }
    setFlip({ dir, to });
  };

  useEffect(() => {
    if (!flip) return;
    const id = window.setTimeout(() => {
      setIndex(flip.to);
      setFlip(null);
    }, FLIP_MS);
    return () => window.clearTimeout(id);
  }, [flip]);

  const page = (i: number) => ({ item: items[i], n: i + 1, total });
  // While turning forward the destination's text page is revealed under the leaf;
  // turning back reveals the destination's cover.
  const left = flip?.dir === -1 ? flip.to : index;
  const right = flip?.dir === 1 ? flip.to : index;

  return (
    <div
      className="mx-auto max-w-[760px] outline-none"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") turn(1);
        if (e.key === "ArrowLeft") turn(-1);
      }}
      aria-roledescription="carousel"
      aria-label="Story library"
    >
      <div className="relative [perspective:2400px]">
        {/* Page edges peeking under the book. */}
        <div className="absolute inset-x-2 -bottom-2 top-2 rounded-2xl bg-[#e9e2d3]" />
        <div className="absolute inset-x-1 -bottom-1 top-1 rounded-2xl bg-[#f3ecdd]" />
        <div
          className="relative grid aspect-[10/7] grid-cols-2 rounded-2xl shadow-[0_40px_80px_-30px_rgba(40,20,90,0.45)]"
          aria-live="polite"
        >
          <button type="button" onClick={() => turn(-1)} aria-label="Previous story" className="block h-full">
            <CoverPage item={items[left]} />
          </button>
          <button type="button" onClick={() => turn(1)} aria-label="Next story" className="block h-full">
            <TextPage {...page(right)} />
          </button>

          {flip ? (
            <div
              className={`absolute inset-y-0 w-1/2 [transform-style:preserve-3d] ${flip.dir === 1 ? "left-1/2 origin-left" : "left-0 origin-right"}`}
              style={{
                animation: `${flip.dir === 1 ? "book-flip-next" : "book-flip-prev"} ${FLIP_MS}ms cubic-bezier(0.45, 0.05, 0.3, 1) forwards`,
              }}
            >
              <div className="absolute inset-0 [backface-visibility:hidden]">
                {flip.dir === 1 ? <TextPage {...page(index)} /> : <CoverPage item={items[index]} />}
              </div>
              <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                {flip.dir === 1 ? <CoverPage item={items[flip.to]} /> : <TextPage {...page(flip.to)} />}
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className="mt-10 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => turn(-1)}
          aria-label="Previous story"
          className="grid h-11 w-11 place-items-center rounded-full border border-[#e7e7e9] transition hover:bg-[#f8f7f4]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <span className="min-w-[5ch] text-center font-display text-sm font-semibold tabular-nums text-[#6e6d7a]">
          {index + 1} / {total}
        </span>
        <button
          type="button"
          onClick={() => turn(1)}
          aria-label="Next story"
          className="grid h-11 w-11 place-items-center rounded-full border border-[#e7e7e9] transition hover:bg-[#f8f7f4]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Warm the neighbours so the leaf's back face never flashes empty. */}
      <div className="hidden">
        <img src={items[wrap(index + 1)].image} alt="" />
        <img src={items[wrap(index - 1)].image} alt="" />
      </div>
    </div>
  );
}
