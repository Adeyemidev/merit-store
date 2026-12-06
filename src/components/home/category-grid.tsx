


import Link from "next/link";
import { AdultTabletArt } from "@/components/art/adult-tablet";
 import { Console, Controller, GamesStack,Laptop, Headset, Tablet } from "@/components/art/shapes";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

const KIDS_AGES = "Ages 1–6"; // keep in sync with the nav badge

const tile =
  "card pc flex min-h-[380px] flex-col justify-between overflow-hidden p-6 no-underline";
const label = "flex justify-between gap-2 text-[11px] font-bold tracking-[.14em] uppercase";

function Arrow({ dark }: { dark?: boolean }) {
  return (
    <span
      className={`flex size-10 flex-none items-center justify-center rounded-full ${
        dark ? "bg-ink text-white" : "bg-brand text-ink"
      }`}
    >
      <Icon name="arrow" size={18} strokeWidth={2.6} />
    </span>
  );
}

export function CategoryGrid() {
  return (
    <section className="pt-12 pb-6">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="over">Shop by category</div>
            <h2 className="disp mt-3.5 text-[clamp(20px,4.6vw,34px)] leading-[.98] font-black uppercase">
              Everything your setup needs.
            </h2>
          </div>
          <Button href="/shop" variant="dark" size="sm">Shop all</Button>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 min-[1280px]:grid-cols-5">
          <Link
            href="/shop?category=accessories"
            className={`${tile} text-white`}
            style={{ background: "radial-gradient(80% 60% at 50% 55%,rgba(255,90,0,.22),#111113 75%)" }}
          >
            <div className={`${label} text-muted`}><span>01</span><span>Controllers &amp; more</span></div>
            <div className="flex flex-1 items-center justify-center py-4">
              <Controller width={190} className="-rotate-[8deg] drop-shadow-[0_18px_22px_rgba(0,0,0,.6)]" />
            </div>
            <div className="flex items-center justify-between gap-3"><span className="disp text-xl leading-tight font-extrabold">Accessories</span><Arrow /></div>
          </Link>

          <Link href="/shop?category=console" className={`${tile} text-white`}>
            <div className={`${label} text-muted`}><span>02</span><span>Consoles &amp; games</span></div>
            <div className="flex flex-1 items-center justify-center py-4">
              <Console width={140} className="drop-shadow-[0_18px_22px_rgba(0,0,0,.6)]" />
            </div>
            <div className="flex items-center justify-between gap-3"><span className="disp text-xl leading-tight font-extrabold">Game Console</span><Arrow /></div>
          </Link>

          <Link href="/kids" className={`${tile} border-brand bg-brand text-ink`}>
            <div className={label}><span>03</span><span>{KIDS_AGES}</span></div>
            <div className="flex flex-1 items-center justify-center py-4">
              <Tablet body="#0A0A0B" rugged width={180} className="rotate-6 drop-shadow-[0_18px_22px_rgba(80,20,0,.45)]" />
            </div>
            <div className="flex items-center justify-between gap-3"><span className="disp text-xl leading-tight font-extrabold">Kids Tablet</span><Arrow dark /></div>
          </Link>

          <Link href="/adult-tablet" className={`${tile} border-[#FAFAFA] bg-[#FAFAFA] text-ink`}>
            <div className={`${label} text-[#52525B]`}><span>04</span><span>Work &amp; play</span></div>
            <div className="flex flex-1 items-center justify-center py-4">
              <AdultTabletArt body="#3A3A40" stylus width={200} className="-rotate-3 drop-shadow-[0_18px_22px_rgba(0,0,0,.35)]" />
            </div>
            <div className="flex items-center justify-between gap-3"><span className="disp text-xl leading-tight font-extrabold">Adult Tablet</span><Arrow dark /></div>
          </Link>

          <Link
            href="/shop?category=laptop"
            className={`${tile} border-brand/50 text-white sm:max-lg:col-span-2`}
            style={{ background: "radial-gradient(90% 70% at 50% 100%,rgba(255,90,0,.30),#111113 70%)" }}
          >
            <div className={`${label} text-muted`}><span>05</span><span>Study &amp; work</span></div>
            <div className="flex flex-1 items-center justify-center py-4">
              <Laptop width={210} className="drop-shadow-[0_18px_22px_rgba(0,0,0,.6)]" />
            </div>
            <div className="flex items-center justify-between gap-3"><span className="disp text-xl leading-tight font-extrabold">Laptop</span><Arrow /></div>
          </Link>
        </div>
      </div>
    </section>
  );
}