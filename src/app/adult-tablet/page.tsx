import type { Metadata } from "next";
import { AdultTabletArt } from "@/components/art/adult-tablet";
import { CtaBanner } from "@/components/home/cta-banner";
import { WhyMerit } from "@/components/home/why-merit";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { adultTablets, sizeGuide, tabletAccessories, useCases } from "@/data/adult-tablets";
import { formatNaira } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";
import { ProductCard } from "@/components/product/product-card";
import { getCatalog } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Adult Tablets",
  description: "Tablets for work, study, streaming and creating. Original gear, pay on delivery, fast WhatsApp support.",
};

const faqs = [
  { q: "Which tablet should I buy?", a: "Tell us what you'll use it for and your budget on WhatsApp. We'll point you to the right one." },
  { q: "Can I pay on delivery?", a: "Yes. Choose Bank Transfer or Pay on Delivery. We confirm your order on WhatsApp first." },
  { q: "Does it come with a warranty?", a: "[ADD YOUR WARRANTY DETAILS]" },
  { q: "Can I get a keyboard or stylus with it?", a: "Yes. Ask for the Work Bundle or add a stylus, and we'll quote you a bundle price." },
];

export default async function AdultTabletPage() {
  const catalog = await getCatalog();
  const dbTablets = catalog.filter((p) => p.kind === "adult-tablet");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(55% 70% at 78% 30%,rgba(255,90,0,.24),transparent 70%),radial-gradient(35% 45% at 5% 90%,rgba(255,90,0,.10),transparent 70%)",
          }}
        />
        <div className="wrap relative flex flex-wrap items-center gap-12 pt-10 pb-[88px] max-md:pt-12 max-md:pb-14">
          <div className="min-w-0 flex-[1_1_520px]">
            <span className="pill">
              <span className="size-2 rounded-full bg-brand" />
              Adult Tablets · Work &amp; play
            </span>
            <h1 className="disp mt-[25px] text-[clamp(30px,7.4vw,60px)] leading-[.92] font-black uppercase">
              One screen.
              <br />
              <span className="text-brand">Every move.</span>
            </h1>
            <p className="mt-3 max-w-[560px] text-[15px] leading-[1.65] text-muted">
              Tablets for work, study, streaming and creating. Original gear, pay on delivery and a real person on WhatsApp to help you choose.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="#tablets" variant="orange">Shop tablets</Button>
              <Button
                href={whatsappUrl("Hi Merit, please help me choose the right tablet.")}
                variant="dark"
              >
                Help me choose
              </Button>
            </div>
            <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3.5 border-t border-[#27272A] pt-7 text-[13px] font-medium text-[#D4D4D8]">
              {["100% original", "Pay on delivery", "Same-day dispatch"].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <Icon name="check" size={20} strokeWidth={2.8} className="text-brand" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative flex min-w-0 flex-[1_1_480px] items-center justify-center py-8">
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 size-[440px] max-w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand/30"
            />
            <AdultTabletArt
              width="100%"
              stylus
              label="Adult tablet with stylus"
              className="relative max-w-[560px] -rotate-4 drop-shadow-[0_40px_46px_rgba(0,0,0,.7)]"
            />
            <span className="absolute top-[8%] left-[2%] rounded-full border border-line-2 bg-ink/90 px-[18px] py-2.5 text-[13px] font-bold max-sm:hidden">
              Crisp display
            </span>
            <span className="absolute right-[2%] bottom-[14%] rounded-full border border-line-2 bg-ink/90 px-[18px] py-2.5 text-[13px] font-bold max-sm:hidden">
              All-day battery
            </span>
            <span className="absolute bottom-[4%] left-[8%] rounded-full bg-brand px-[18px] py-2.5 text-[13px] font-extrabold text-ink max-sm:hidden">
              Stylus ready
            </span>
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="pt-6 pb-6">
        <div className="wrap">
          <SectionHeading eyebrow="Pick by what you do" title="Built around your day." />
          <div className="g4">
            {useCases.map((u, i) => (
              <div
                key={u.title}
                className={`card pc p-8 ${i === 0 ? "border-brand bg-brand text-ink" : ""}`}
              >
                <div
                  className={`flex size-10 items-center justify-center rounded-2xl ${
                    i === 0 ? "bg-ink text-brand-soft" : "bg-brand/14 text-brand"
                  }`}
                >
                  <Icon name={u.icon} size={28} />
                </div>
                <h3 className="disp mt-3  mb-2.5 text-lg font-bold">{u.title}</h3>
                <p className={`m-0 text-[14px] leading- [.65] ${i === 0 ? "font-medium text-ink/80" : "text-muted"}`}>{u.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tablets */}
      <section id="tablets" className="scroll-mt-6 pt-20 pb-6">
        <div className="wrap">
          <SectionHeading
            eyebrow="Top picks"
            title="Tablets for grown-ups."
            action={{ href: "/shop", label: "See all gear ->" }}
          />
                    <div className="g4">
            {dbTablets.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}   
            {adultTablets.map((t) => (
              <article key={t.slug} className="card pc relative flex flex-col overflow-hidden">
                <div className="art-glow relative flex h-[180px] md:h-[230px] items-center justify-center">
                  {t.badge && (
                    <span className="absolute top-[18px] left-[18px] rounded-[10px] bg-white px-3 py-[7px] text-xs font-extrabold tracking-[.05em] text-ink uppercase">
                      {t.badge}
                    </span>
                  )}
                  <AdultTabletArt
                    body={t.body}
                    stylus={t.stylus}
                    keyboard={t.keyboard}
                    width={t.keyboard ? 230 : 250}
                    label={t.name}
                    className="drop-shadow-[0_16px_20px_rgba(0,0,0,.6)]"
                  />
                </div>
                <div className="flex flex-1 flex-col px-6 pt-[22px] pb-6">
                  <div className="over text-xs">{t.tag}</div>
                  <h3 className="disp mt-2 text-[17px] leading-[1.15] font-extrabold">{t.name}</h3>
                  <p className="mt-1.5 text-[13px] leading-[1.6] text-muted">{t.summary}</p>
                  <ul className="mt-4 flex flex-col gap-1.5 text-[12.5px] font-semibold text-[#D4D4D8]">
                    {t.specs.map((s) => (
                      <li key={s} className="flex items-center gap-2">
                        <Icon name="check" size={14} strokeWidth={3} className="text-brand" />
                        {s}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                    <span className="disp text-base font-extrabold">{formatNaira(t.price)}</span>
                    <a
                      href={whatsappUrl(`Hi Merit, I'd like to order the ${t.name} (${formatNaira(t.price)}).`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-9 items-center rounded-full bg-white px-5 text-sm font-bold text-ink no-underline transition hover:bg-brand"
                    >
                      Order
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Size guide */}
      {/* <section className="pt-20 pb-6">
        <div className="wrap">
          <div className="rounded-[44px] border border-line bg-surface px-16 py-[72px] max-md:px-6 max-md:py-12">
            <div className="mb-11 flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="over">Size guide</div>
                <h2 className="disp mt-3.5 text-[clamp(38px,4.6vw,68px)] leading-[.98] font-black uppercase">
                  Which size
                  <br />
                  <span className="text-brand">is right for you?</span>
                </h2>
              </div>
              <Button href={whatsappUrl("Hi Merit, which tablet size should I get?")} variant="orange">
                Ask on WhatsApp
              </Button>
            </div>
            <div className="g3">
              {sizeGuide.map((s) => (
                <div
                  key={s.size}
                  className={`rounded-[28px] border p-8 ${
                    "featured" in s && s.featured ? "border-brand bg-brand/8" : "border-line-2 bg-ink"
                  }`}
                >
                  <div className="disp text-[64px] leading-none font-black text-brand">{s.size}</div>
                  <h3 className="disp mt-5 mb-2.5 text-2xl font-extrabold">{s.title}</h3>
                  <p className="m-0 text-[15px] leading-[1.65] text-muted">{s.text}</p>
                  {"featured" in s && s.featured && (
                    <span className="mt-5 inline-block rounded-full bg-brand px-3.5 py-1.5 text-xs font-extrabold tracking-[.06em] text-ink uppercase">
                      Most popular
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section> */}

      {/* Accessories */}
      <section className="pt-16 pb-6">
        <div className="wrap text-center">
          <div className="over mb-6 text-muted">Complete your setup</div>
          <div className="flex flex-wrap justify-center gap-3">
            {tabletAccessories.map((a) => (
              <Button key={a} href="/shop" variant="dark" size="xs">{a}</Button>
            ))}
          </div>
        </div>
      </section>

      <WhyMerit />

      {/* FAQ */}
      <section className="pt-20 pb-6">
        <div className="wrap max-w-[1000px]">
          <div className="mb-11 text-center">
            <div className="over">Buying guide</div>
            <h2 className="disp mt-3.5 text-[clamp(20px,4.6vw,38px)] leading-[.98] font-black uppercase">
              Quick answers.
            </h2>
          </div>
          <div className="flex flex-col gap-3.5">
            {faqs.map((f, i) => (
              <details key={f.q} className="faq" open={i === 0}>
                <summary className="text-2">{f.q}</summary>
                <p className="mb-[16px] text-sm leading-[1.7] text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
