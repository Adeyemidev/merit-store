import { Tablet } from "@/components/art/shapes";
import { Button } from "@/components/ui/button";

export function KidsBand() {
  return (
    <section className="pt-10 md:pt-20 pb-0 md:pb-6">
      <div className="wrap">
        <div className="relative flex flex-wrap items-center gap-6 overflow-hidden rounded-[44px] bg-brand md:px-16 md:py-[32px] text-ink max-md:px-4 max-md:py-6">
          <div aria-hidden="true" className="absolute -top-[90px] -right-[90px] size-[400px] rounded-full bg-white/18" />
          <div className="relative min-w-0 flex-[1_1_440px]">
            <span className="tag-black" >Kids Zone · Ages 3–12</span>
            <h2 className="disp mt-[26px] text-[clamp(30px,5vw,58px)] leading-[1] font-black uppercase">
              Rugged pads.
              <br />
              Smart play.
            </h2>
            <p className="mt-3 md:mt-4 md:max-w-[480px] text-[15px] leading-[1.6] font-medium">
              Rugged learning pads for kids, built for little hands and big imaginations, with
              family-friendly games to match.
            </p>
            <div className="mt-[34px] flex flex-wrap gap-3.5">
              <Button href="/kids" variant="black">Explore Kids Zone</Button>
              <Button href="/shop?category=kids-pad" variant="glass">See kids pads</Button>
            </div>
          </div>
          <div className="relative flex min-w-0 flex-[1_1_380px] justify-center">
            <Tablet
              body="#0A0A0B"
              rugged
              width="100%"
              label="Rugged kids learning pad"
              className="max-w-[460px] -rotate-6 drop-shadow-[0_30px_34px_rgba(80,20,0,.45)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
