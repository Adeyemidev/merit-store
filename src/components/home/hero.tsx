import { Controller } from "@/components/art/shapes";
import { AddToCartButton } from "@/components/product/add-to-cart-button";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

const trust = ["100% Original Gear", "Bank Transfer & Pay on Delivery", "Instant WhatsApp Support"];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 45% 0%,rgba(255,90,0,.20),transparent 70%),radial-gradient(40% 50% at 88% 65%,rgba(255,90,0,.12),transparent 70%)",
        }}
      />
      <div className="wrap relative md:flex flex-wrap md:flex-nowrap gap-14 pt-5 md:pt-10 pb-16 max-md:py-14">
        <div className="min-w-0 pb-6 md:pb-0 flex- [1_1_440px]">
          <span className=" pill ">
            <span className="size-2 rounded-full bg-brand" />
            New drop • PS5 &amp; PS4 pro gear
          </span>
          <h1 className="disp mt-9 text-[clamp(30px,7.4vw,70px)] leading-[.92] font-black uppercase">
            Level up
            {/* [clamp(46px,8.4vw,118px)] */}
            <br />
            <span className="text-brand">your setup.</span>
          </h1>
          <p className="mt-3.5 max-w-[640px] text-[16px] leading-[1.65] text-muted">
            
            Original PS5, PS4 &amp; PS3 controllers, the latest PlayStation consoles and games,
rugged learning tablets for kids, adult tablets, laptops and gaming accessories,
delivered fast to your doorstep.
          </p>
          <div className="mt-11 flex flex-wrap gap-4">
            <Button href="/shop" variant="orange" size="md">
              Shop Accessories
               {/* <Icon name="arrow" size={16} strokeWidth={2} /> */}
            </Button>
            <Button href="/kids" variant="dark" size="md">
              Explore Kids Zone
            </Button>
          </div>
          <ul className="mt-[52px] flex flex-wrap gap-x-8 gap-y-3.5 border-t border-[#27272A] pt-[30px] text-[14px] font-semibold text-[#D4D4D8]">
            {trust.map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <Icon name="check" size={20} strokeWidth={2.8} className="text-brand" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 flex- [1_1_520px]">
          <div
            className="rounded-[44px] border border-[#27272A] p-5 shadow-[0_40px_80px_rgba(0,0,0,.5)] md:max-sm:p-6"
            style={{ background: "linear-gradient(180deg,#141416,#0D0D0F)" }}
          >
            <div className="flex md:items-center justify-between gap-3">
              <span className="rounded-xl bg-white px-[16px] py-[11px] text-[10px] md:text-[13px] font-bold tracking-[.03em] text-ink">
                BESTSELLER
              </span>
              <span className="text-xs md:text-sm font-medium text-muted">PS Game / Laptop / Accessories</span>
            </div>
            <div
              className="relative mt-5 flex h-[300px] items-center justify-center overflow-hidden rounded-[28px] border border-line max-sm:h-[300px]"
              style={{ background: "radial-gradient(60% 60% at 50% 55%,rgba(255,90,0,.28),#0B0B0D 75%)" }}
            >
              <Controller
                width="88%"
                label="DualSense wireless controller in midnight and white"
                className="-rotate-[8deg] drop-shadow-[0_30px_34px_rgba(0,0,0,.7)]"
              />
            </div>
            <div className="mt-[16px] flex flex-wrap items-end justify-between gap-5">
              <div>
                <div className="over text-xs" style={{fontSize:12}}>Wireless Controller</div>
                <div className="disp mt-2 text-base md:text-2xl leading-[1.05] font-extrabold">
                  DualSense™ Midnight &amp; White
                </div>
              </div>
              <AddToCartButton
                slug="dualsense-midnight-white"
                colorId="midnight-white"
                className="btn btn-white h-[40px] cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
