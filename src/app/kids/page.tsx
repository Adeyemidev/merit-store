import type { Metadata } from "next";
import Link from "next/link";
import { Tablet } from "@/components/art/shapes";
import { GenreScroller } from "@/components/home/genre-scroller";
import { AddToCartButton } from "@/components/product/add-to-cart-button";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { kidsGenres } from "@/data/genres";
import { getProducts, kidsFeaturedSlugs } from "@/data/products";
import { formatNaira } from "@/lib/format";
import { GENERAL_ENQUIRY, whatsappUrl } from "@/lib/whatsapp";
import type { IconName } from "@/types";

export const metadata: Metadata = {
  title: "Kids Zone",
  description: "Rugged learning pads for kids aged 3–12, plus family-friendly PlayStation games.",
};

const ages = [
  { label: "3–5", text: "First pads & gentle games →", cls: "bg-brand text-ink", eyebrow: "" },
  { label: "6–8", text: "Learn-and-play favourites →", cls: "bg-ink text-white", eyebrow: "text-brand-soft" },
  { label: "9–12", text: "Bigger games, bigger screens →", cls: "border-2 border-ink bg-white text-ink", eyebrow: "" },
];

const parent: Array<{ icon: IconName; title: string; text: string }> = [
  { icon: "case", title: "Rugged cases", text: "Chunky bumpers built for the bumps and drops of everyday play." },
  { icon: "lock", title: "Parent controls", text: "Set limits and choose what's allowed, so screen time stays on your terms." },
  { icon: "book", title: "Learn & play", text: "A mix of games and learning apps that keep curious minds busy." },
  { icon: "chat", title: "Instant support", text: "Stuck on set-up? Message us on WhatsApp and we'll walk you through." },
];

const extras = ["Protective cases", "Screen protectors", "Kids headphones", "Chargers", "Memory cards"];

export default function KidsPage() {
  const pads = getProducts(kidsFeaturedSlugs);

  return (
    <div className="bg-warm text-ink">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="wrap relative flex flex-wrap items-center gap-10 pt-20 pb-[88px] max-md:pt-12 max-md:pb-14">
          <div className="min-w-0 flex-[1_1_520px]">
            <span className="tag-black">Kids Zone · Ages 3–12</span>
            <h1 className="disp mt-[30px] text-[clamp(54px,7.6vw,118px)] leading-[.92] font-black uppercase">
              Little hands.
              <br />
              <span className="text-brand">Big fun.</span>
            </h1>
            <p className="mt-[30px] max-w-[520px] text-[21px] leading-[1.6] text-[#3F3F46]">
              Rugged learning pads for kids, plus family-friendly games, picked for little hands and approved by parents.
            </p>
            <div className="mt-[38px] flex flex-wrap gap-3.5">
              <Button href="/shop?category=kids-pad" variant="orange">Shop kids pads</Button>
              <Button href="/shop?category=game" variant="outline">Family games</Button>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <span className="mr-1.5 text-[15px] font-bold">Shop by age:</span>
              <Button href="/shop?category=kids-pad" variant="orange" size="xs" className="!h-[46px] !px-[22px] shadow-none">3–5</Button>
              <Button href="/shop?category=kids-pad" variant="black" size="xs" className="!h-[46px] !px-[22px]">6–8</Button>
              <Button href="/shop?category=kids-pad" variant="outline" size="xs" className="!h-[46px] !px-[22px]">9–12</Button>
            </div>
          </div>
          <div className="relative flex min-h-[500px] min-w-0 flex-[1_1_440px] items-center justify-center max-sm:min-h-[360px]">
            <div aria-hidden="true" className="absolute top-1/2 left-1/2 size-[470px] max-w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand max-sm:size-[320px]" />
            <div aria-hidden="true" className="absolute top-[4%] right-[6%] size-[130px] rounded-full bg-ink max-sm:size-20" />
            <div aria-hidden="true" className="absolute bottom-[6%] left-[4%] size-[84px] rotate-[18deg] rounded-[26px] border-[3px] border-ink bg-white" />
            <Tablet
              body="#0A0A0B"
              rugged
              width="100%"
              label="Rugged kids learning pad"
              className="relative max-w-[540px] -rotate-7 drop-shadow-[0_30px_34px_rgba(60,20,0,.4)]"
            />
          </div>
        </div>
      </section>

      {/* Ages */}
      <section className="pt-6 pb-6">
        <div className="wrap">
          <div className="g3">
            {ages.map((a) => (
              <Link
                key={a.label}
                href="/shop?category=kids-pad"
                className={`pc flex min-h-[300px] flex-col justify-between rounded-[36px] p-9 no-underline ${a.cls}`}
              >
                <span className={`text-[13px] font-extrabold tracking-[.14em] uppercase ${a.eyebrow}`}>Ages</span>
                <span className="disp text-[110px] leading-[.9] font-black max-sm:text-[88px]">{a.label}</span>
                <span className="text-[17px] font-bold">{a.text}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured pads */}
      <section className="pt-20 pb-6">
        <div className="wrap">
          <SectionHeading
            tone="light"
            eyebrow="Top picks"
            title="Rugged pads they'll reach for first."
            action={{ href: "/shop?category=kids-pad", label: "See all kids pads →" }}
          />
          <div className="g3">
            {pads.map((p) => (
              <article key={p.slug} className="pc relative flex flex-col overflow-hidden rounded-[36px] border border-[#E7E2DA] bg-white text-ink">
                <svg viewBox="0 0 320 264" width="100%" role="img" aria-label={p.name} className="block">
                  <rect width="320" height="264" fill={p.panel} />
                  <circle cx="268" cy="44" r="30" fill="#FFFFFF" opacity=".6" />
                  <g transform="translate(30,32)">
                    <rect x="10" y="10" width="240" height="180" rx="28" fill={p.body} />
                    <rect x="26" y="26" width="208" height="148" rx="16" fill="#1F1F23" />
                    <circle cx="190" cy="64" r="18" fill="#FF5A00" />
                    <path d="M26 150 Q80 96 126 138 T234 126 V174 H26 Z" fill="#F4F4F5" />
                    <path d="M62 62 l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#FF7A2E" />
                  </g>
                </svg>
                <div className="px-[30px] pt-[26px] pb-[30px]">
                  <div className="over over-ink text-xs">{p.age}</div>
                  <h3 className="disp mt-2 text-[30px] leading-[1.05] font-extrabold">
                    <Link href={`/product/${p.slug}`} className="text-inherit no-underline after:absolute after:inset-0 after:content-['']">
                      {p.name}
                    </Link>
                  </h3>
                  <p className="mt-3 text-base leading-[1.6] text-[#3F3F46]">{p.blurb}</p>
                  <div className="mt-[22px] flex items-center justify-between">
                    <span className="disp text-[28px] font-black">{formatNaira(p.price)}</span>
                    <AddToCartButton slug={p.slug} className="btn btn-black relative z-10 !h-12 !px-6 !text-[15px] cursor-pointer" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Parent corner */}
      <section className="pt-20 pb-6">
        <div className="wrap">
          <div className="rounded-[44px] bg-ink px-16 py-[72px] text-white max-md:px-6 max-md:py-12">
            <div className="mb-11 flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="over">Parent corner</div>
                <h2 className="disp mt-3.5 text-[clamp(38px,4.6vw,68px)] leading-[.98] font-black uppercase">
                  Peace of mind,
                  <br />
                  <span className="text-brand">built in.</span>
                </h2>
              </div>
              <Button href={whatsappUrl("Hi Merit, I have a question about a kids pad.")} variant="orange">
                Ask us on WhatsApp
              </Button>
            </div>
            <div className="g4">
              {parent.map((c) => (
                <div key={c.title} className="rounded-[26px] border border-[#27272A] bg-surface p-[30px]">
                  <div className="flex size-[52px] items-center justify-center rounded-[14px] bg-brand/16 text-brand">
                    <Icon name={c.icon} size={26} />
                  </div>
                  <h3 className="disp mt-[22px] mb-2 text-[23px] font-extrabold">{c.title}</h3>
                  <p className="m-0 text-[15px] leading-[1.65] text-muted">{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Games */}
      <section className="pt-20 pb-6">
        <div className="wrap">
          <SectionHeading
            tone="light"
            eyebrow="PS5 · PS4"
            title="Family-friendly games."
            action={{ href: "/shop?category=game", label: "Browse family games →" }}
          />
          <GenreScroller genres={kidsGenres} radius={30} />
        </div>
      </section>

      {/* Add-ons */}
      <section className="pt-14 pb-6">
        <div className="wrap text-center">
          <div className="mb-6 text-[13px] font-extrabold tracking-[.14em] text-[#52525B] uppercase">
            Don&apos;t forget the extras
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {extras.map((e) => (
              <Button key={e} href="/shop?category=laptop" variant="outline" className="!h-[50px] !px-[26px] !text-[15px]">
                {e}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pt-20 pb-[104px]">
        <div className="wrap">
          <div className="relative flex flex-wrap items-center justify-between gap-7 overflow-hidden rounded-[44px] bg-brand px-16 py-[72px] text-ink max-md:px-7 max-md:py-12">
            <div aria-hidden="true" className="absolute -top-[100px] -right-20 size-[380px] rounded-full bg-white/20" />
            <div className="relative flex-[1_1_400px]">
              <h2 className="disp m-0 text-[clamp(38px,4.6vw,68px)] leading-[.95] font-black uppercase">
                Not sure which pad
                <br />
                fits your child?
              </h2>
              <p className="mt-5 max-w-[480px] text-[19px] leading-[1.6] font-medium">
                Tell us their age and what they love. We&apos;ll point you to the right one.
              </p>
            </div>
            <Button href={whatsappUrl(GENERAL_ENQUIRY)} variant="black" className="relative">Chat on WhatsApp</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
