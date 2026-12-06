import { Controller, Headset } from "@/components/art/shapes";
import { Button } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/whatsapp";

export function BundleBanner() {
  return (
    <section className="pt-[72px] pb-[104px]">
      <div className="wrap">
        <div className="relative flex flex-wrap items-center justify-between gap-8 overflow-hidden rounded-[44px] bg-brand md:p-12 text-ink max-md:p-8">
          <div aria-hidden="true" className="absolute -top-[110px] -right-20 size-[440px] rounded-full bg-white/18" />
          <div className="relative min-w-0 flex-[1_1_400px]">
            <span className="tag-black">Bundle &amp; save</span>
            <h2 className="disp mt-6 text-[clamp(30px,5vw,58px)] leading-[.95] font-black uppercase">
              Controller + game
              <br />+ headset.
            </h2>
            <p className="mt-2  mb-[30px] max-w-[440px] text-[15px] leading-[1.6] font-medium">
              Pick three and we&apos;ll sort out a bundle price. Message us on WhatsApp and we&apos;ll build it with you.
            </p>
            <Button size="sm" href={whatsappUrl("Hi Merit, I'd like a bundle: controller + game + headset.")} variant="black">
              Build my bundle
            </Button>
          </div>
          <div className="relative flex flex-[1_1_360px] items-center justify-center gap-2" aria-hidden="true">
            <Controller body="#0A0A0B" plate="#F4F4F5" width={190} className="-rotate-[8deg]" />
            <svg viewBox="0 0 200 260" width="120">
              <rect x="30" y="10" width="140" height="240" rx="12" fill="#F4F4F5" />
              <rect x="30" y="10" width="140" height="32" rx="12" fill="#0A0A0B" />
              <circle cx="100" cy="132" r="42" fill="#0A0A0B" />
            </svg>
            <Headset body="#F4F4F5" stroke="#0A0A0B" width={150} />
          </div>
        </div>
      </div>
    </section>
  );
}
