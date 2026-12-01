import Link from "next/link";
import { GenreCover } from "@/components/art/shapes";
import type { Genre } from "@/data/genres";

interface GenreScrollerProps {
  genres: Genre[];
  radius?: number;
}

export function GenreScroller({ genres, radius = 28 }: GenreScrollerProps) {
  return (
    <div className="scroller">
      {genres.map((g) => (
        <Link
          key={g.name}
          href="/shop?category=game"
          className="pc relative flex h-[330px] flex-[0_0_240px] flex-col justify-between overflow-hidden border border-line bg-surface p-6 text-white no-underline"
          style={{ borderRadius: radius }}
        >
          <span className="absolute inset-0"><GenreCover c1={g.c1} c2={g.c2} /></span>
          <span className="relative self-start rounded-lg bg-ink px-[11px] py-1.5 text-[11px] font-extrabold tracking-[.1em]">
            {g.platform}
          </span>
          <span className="disp relative text-[32px] leading-none font-black uppercase">{g.name}</span>
        </Link>
      ))}
    </div>
  );
}
