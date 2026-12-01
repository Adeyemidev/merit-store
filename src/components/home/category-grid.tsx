import Link from "next/link";
import { Controller, GamesStack, Headset, Tablet } from "@/components/art/shapes";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

const tile =
  "card pc flex min-h-[400px] flex-col justify-between overflow-hidden p-[30px] no-underline";

function Arrow({ dark }: { dark?: boolean }) {
  return (
    <span
      className={`flex size-[46px] items-center justify-center rounded-full ${
        dark ? "bg-ink text-white" : "bg-brand text-ink"
      }`}
    >
      <Icon name="arrow" size={20} strokeWidth={2.6} />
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
            <h2 className="disp mt-3.5 text-[clamp(38px,4.6vw,68px)] leading-[.98] font-black uppercase">
              Everything your setup needs.
            </h2>
          </div>
          <Button href="/shop" variant="dark" size="sm">Shop all</Button>
        </div>

        <div className="g4">
          <Link
            href="/shop?category=controller"
            className={`${tile} text-white`}
            style={{ background: "radial-gradient(80% 60% at 50% 55%,rgba(255,90,0,.22),#111113 75%)" }}
          >
            <div className="flex justify-between text-xs font-bold tracking-[.14em] text-muted uppercase"><span>01</span><span>PS5 · PS4</span></div>
            <div className="flex flex-1 items-center justify-center py-4">
              <Controller width={240} className="-rotate-[8deg] drop-shadow-[0_18px_22px_rgba(0,0,0,.6)]" />
            </div>
            <div className="flex items-center justify-between"><span className="disp text-[30px] font-extrabold">Controllers</span><Arrow /></div>
          </Link>

          <Link href="/shop?category=game" className={`${tile} text-white`}>
            <div className="flex justify-between text-xs font-bold tracking-[.14em] text-muted uppercase"><span>02</span><span>Discs &amp; digital</span></div>
            <div className="flex flex-1 items-center justify-center py-4">
              <GamesStack width={200} className="drop-shadow-[0_18px_22px_rgba(0,0,0,.6)]" />
            </div>
            <div className="flex items-center justify-between"><span className="disp text-[30px] font-extrabold">Game Console</span><Arrow /></div>
          </Link>

          <Link href="/kids" className={`${tile} border-brand bg-brand text-ink`}>
            <div className="flex justify-between text-xs font-extrabold tracking-[.14em] uppercase"><span>03</span><span>Ages 3–12</span></div>
            <div className="flex flex-1 items-center justify-center py-4">
              <Tablet body="#0A0A0B" rugged width={230} className="rotate-6 drop-shadow-[0_18px_22px_rgba(80,20,0,.45)]" />
            </div>
            <div className="flex items-center justify-between"><span className="disp text-[30px] font-extrabold">Kids Pads</span><Arrow dark /></div>
          </Link>

          <Link href="/shop?category=gadget" className={`${tile} border-[#FAFAFA] bg-[#FAFAFA] text-ink`}>
            <div className="flex justify-between text-xs font-extrabold tracking-[.14em] text-[#52525B] uppercase"><span>04</span><span>Level-up kit</span></div>
            <div className="flex flex-1 items-center justify-center py-4">
              <Headset body="#FF5A00" stroke="#0A0A0B" width={210} />
            </div>
            <div className="flex items-center justify-between"><span className="disp text-[30px] font-extrabold">Gadgets</span><Arrow dark /></div>
          </Link>
        </div>
      </div>
    </section>
  );
}
