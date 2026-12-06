import { Button } from "@/components/ui/button";
import { GENERAL_ENQUIRY, whatsappUrl } from "@/lib/whatsapp";

export function CtaBanner() {
  return (
    <section className="pt-20 pb-[104px]">
      <div className="wrap">
        <div
          className="flex flex-wrap items-center justify-between gap-8 overflow-hidden rounded-[44px] border border-brand/50 px-16 py-[42px] max-md:px-4 max-md:py-6"
          style={{ background: "radial-gradient(70% 120% at 0% 100%,rgba(255,90,0,.28),#111113 70%)" }}
        >
          <div className="flex-[1_1_420px]">
            <h2 className="disp m-0 text-[clamp(18px,4.6vw,28px)] leading-[1.2] font-black uppercase">
              Got a question?
              <br />
              <span className="text-brand">Ask us now.</span>
            </h2>
            <p className="mt-2.5 max-w-[460px] text-sm leading-[1.6] text-muted">
              Instant WhatsApp support for orders, stock and bundle deals.
            </p>
          </div>
          <div className="flex flex-wrap gap-3.5">
            <Button href={whatsappUrl(GENERAL_ENQUIRY)} variant="orange" size="xs">
              Chat on WhatsApp
            </Button>
            <Button href="/shop" variant="dark" size="xs">
              Keep shopping
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
