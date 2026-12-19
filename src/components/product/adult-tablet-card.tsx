import Link from "next/link";
import { AdultTabletArt } from "@/components/art/adult-tablet";
import { formatNaira } from "@/lib/format";
import type { AdultTablet } from "@/data/adult-tablets";

export function AdultTabletCard({ tablet }: { tablet: AdultTablet }) {
  return (
    <article className="card pc relative flex flex-col overflow-hidden">
      <div className="art-glow relative flex h-[180px] md:h-[230px] items-center justify-center">
        <AdultTabletArt
          body={tablet.body}
          stylus={tablet.stylus}
          keyboard={tablet.keyboard}
          width={220}
          label={tablet.name}
        />
      </div>
      <div className="flex flex-1 flex-col px-6 pt-[22px] pb-6">
        <div className="over text-xs">{tablet.tag}</div>
        <h3 className="disp mt-2 text-[18px] leading-[1.15] font-extrabold">
          <Link href="/adult-tablet#tablets" className="text-inherit no-underline">
            {tablet.name}
          </Link>
        </h3>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="disp text-base font-semibold">{formatNaira(tablet.price)}</span>
          <Link
            href="/adult-tablet#tablets"
            className="flex h-9 items-center rounded-full bg-white px-5 text-sm font-medium text-ink no-underline transition hover:bg-brand"
          >
            View
          </Link>
        </div>
      </div>
    </article>
  );
}
