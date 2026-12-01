import type { Metadata } from "next";
import { Controller, Headset, Tablet } from "@/components/art/shapes";
import { ContactForm } from "@/components/about/contact-form";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { site } from "@/data/site";
import { GENERAL_ENQUIRY, whatsappUrl } from "@/lib/whatsapp";
import type { IconName } from "@/types";

export const metadata: Metadata = {
  title: "About & contact",
  description: "Meet Merit Multipreneur and get in touch on WhatsApp, phone or email.",
};

const values = [
  { n: "01", title: "100% Original", text: "Genuine PlayStation gear only. What you see is exactly what you get.", orange: true },
  { n: "02", title: "Pay your way", text: "Bank transfer or pay on delivery. Simple and flexible.", orange: false },
  { n: "03", title: "Here for you", text: "Real people, instant WhatsApp replies and help that doesn't end at checkout.", orange: true },
];

const faqs: Array<{ q: string; a: React.ReactNode }> = [
  { q: "How do I pay?", a: "Choose Bank Transfer or Pay on Delivery at checkout. For transfers, send your payment slip on WhatsApp and we dispatch right away." },
  { q: "How fast is delivery?", a: <>Same-day dispatch is available, and delivery is free on orders over ₦150,000. <span className="text-brand-soft">[ADD YOUR DELIVERY TIMES AND AREAS]</span></> },
  { q: "Is everything original?", a: <>Yes. We sell 100% original gear. <span className="text-brand-soft">[ADD YOUR WARRANTY DETAILS]</span></> },
  { q: "What is your returns policy?", a: <span className="text-brand-soft">[ADD YOUR RETURNS POLICY]</span> },
  { q: "Can you help me pick the right pad for my child?", a: "Of course. Message us their age and what they enjoy, and we'll recommend the best fit." },
];

const contacts: Array<{ icon: IconName; label: string; value: string; href: string; featured?: boolean }> = [
  { icon: "chat", label: "WhatsApp · Instant", value: site.whatsappLabel, href: whatsappUrl(GENERAL_ENQUIRY), featured: true },
  { icon: "phone", label: "Call", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
  { icon: "mail", label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: "pin", label: "Visit", value: site.address, href: "#map" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(55% 70% at 80% 20%,rgba(255,90,0,.22),transparent 70%)" }} />
        <div className="wrap relative flex flex-wrap items-center gap-12 py-[88px] max-md:py-14">
          <div className="min-w-0 flex-[1_1_520px]">
            <span className="pill">About Merit</span>
            <h1 className="disp mt-8 text-[clamp(52px,7vw,108px)] leading-[.92] font-black uppercase">
              Made for players.
              <br />
              <span className="text-brand">Run by fans.</span>
            </h1>
            <p className="mt-8 max-w-[560px] text-[21px] leading-[1.65] text-muted">
              Merit Multipreneur is your one-stop shop for original PS5 &amp; PS4 controllers, the latest PlayStation titles, rugged learning pads for kids and essential gaming gadgets.
            </p>
            <div className="mt-[38px] flex flex-wrap gap-4">
              <Button href={whatsappUrl(GENERAL_ENQUIRY)} variant="orange">Chat on WhatsApp</Button>
              <Button href="/shop" variant="dark">Start shopping</Button>
            </div>
          </div>
          <div className="flex min-w-0 flex-[1_1_440px] items-stretch gap-5" aria-hidden="true">
            <div className="flex flex-1 flex-col gap-5">
              <div className="flex min-h-[240px] flex-1 items-center justify-center rounded-[36px] border border-[#27272A]" style={{ background: "radial-gradient(70% 70% at 50% 55%,rgba(255,90,0,.30),#111113 75%)" }}>
                <Controller width="80%" className="-rotate-[8deg]" />
              </div>
              <div className="flex min-h-[190px] flex-1 items-center justify-center rounded-[36px] bg-[#FAFAFA]">
                <svg viewBox="0 0 200 260" width="38%"><rect x="30" y="10" width="140" height="240" rx="12" fill="#0A0A0B" /><rect x="30" y="10" width="140" height="32" rx="12" fill="#FF5A00" /><circle cx="100" cy="132" r="42" fill="#FF5A00" /></svg>
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-5 pt-12">
              <div className="flex min-h-[190px] flex-1 items-center justify-center rounded-[36px] bg-brand">
                <Tablet body="#0A0A0B" width="80%" className="rotate-6" />
              </div>
              <div className="flex min-h-[240px] flex-1 items-center justify-center rounded-[36px] border border-[#27272A] bg-surface">
                <Headset body="#FF5A00" width="70%" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="pt-16 pb-6">
        <div className="wrap">
          <div className="mb-[52px] flex flex-wrap items-start gap-12">
            <div className="min-w-0 flex-[1_1_420px]">
              <div className="over">Our story</div>
              <h2 className="disp mt-3.5 text-[clamp(38px,4.6vw,68px)] leading-[.98] font-black uppercase">Gear we&apos;d use ourselves.</h2>
            </div>
            <p className="m-0 min-w-0 flex-[1_1_480px] text-[19px] leading-[1.75] text-muted">
              We pick products we&apos;d happily use at home and stand behind every order. From a first controller to a child&apos;s first pad, we want buying from Merit to feel easy, honest and fun.{" "}
              <span className="font-semibold text-brand-soft">[Add Merit&apos;s own story here.]</span>
            </p>
          </div>
          <div className="g3">
            {values.map((v) => (
              <div key={v.n} className="card p-[38px]">
                <div className={`disp text-[64px] leading-none font-black ${v.orange ? "text-brand" : "text-[#FAFAFA]"}`}>{v.n}</div>
                <h3 className="disp mt-5 mb-2.5 text-[28px] font-extrabold">{v.title}</h3>
                <p className="m-0 text-base leading-[1.65] text-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact cards */}
      <section id="contact" className="scroll-mt-6 pt-20 pb-6">
        <div className="wrap">
          <div className="mb-10">
            <div className="over">Get in touch</div>
            <h2 className="disp mt-3.5 text-[clamp(38px,4.6vw,68px)] leading-[.98] font-black uppercase">Let&apos;s talk gear.</h2>
          </div>
          <div className="g4">
            {contacts.map((c) => (
              <a
                key={c.label}
                href={c.href}
                {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`card pc p-8 no-underline ${c.featured ? "border-brand bg-brand text-ink" : "text-inherit"}`}
              >
                <div className={`flex size-14 items-center justify-center rounded-2xl ${c.featured ? "bg-ink text-brand-soft" : "bg-brand/14 text-brand"}`}>
                  <Icon name={c.icon} size={28} />
                </div>
                <div className={`mt-6 text-xs font-extrabold tracking-[.14em] uppercase ${c.featured ? "" : "text-muted"}`}>{c.label}</div>
                <div className={`disp mt-2 text-2xl break-words ${c.featured ? "font-black" : "font-extrabold"}`}>{c.value}</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Form + map */}
      <section id="map" className="pt-12 pb-6">
        <div className="wrap flex flex-wrap items-stretch gap-6">
          <ContactForm />
          <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-6">
            <div className="relative min-h-[320px] flex-1 overflow-hidden rounded-[28px] border border-line bg-[#0D0D0F]">
              <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-hidden="true" className="absolute inset-0">
                <defs><pattern id="mg" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#1C1C20" strokeWidth="1" /></pattern></defs>
                <rect width="400" height="300" fill="url(#mg)" />
                <path d="M-10 220 C80 180 140 240 220 170 S340 120 420 150" fill="none" stroke="#2A2A2E" strokeWidth="14" strokeLinecap="round" />
                <path d="M150 -10 C170 80 140 140 200 200 S260 280 250 320" fill="none" stroke="#2A2A2E" strokeWidth="10" strokeLinecap="round" />
                <circle cx="200" cy="168" r="50" fill="#FF5A00" opacity=".16" />
                <circle cx="200" cy="168" r="24" fill="#FF5A00" opacity=".28" />
                <path d="M200 188c-10-11-15-18-15-26a15 15 0 0 1 30 0c0 8-5 15-15 26z" fill="#FF5A00" />
                <circle cx="200" cy="162" r="5" fill="#0A0A0B" />
              </svg>
              <div className="absolute bottom-5 left-5 rounded-[14px] border border-line-2 bg-ink/90 px-4 py-[11px] text-[13px] font-bold">
                Map goes here · {site.address}
              </div>
            </div>
            <div className="card px-8 py-[30px]">
              <h3 className="disp mb-3.5 text-2xl font-extrabold">Opening hours</h3>
              <div className="flex justify-between border-b border-line py-3 text-muted"><span>Monday – Saturday</span><span className="font-bold text-white">[HH:MM – HH:MM]</span></div>
              <div className="flex justify-between py-3 text-muted"><span>Sunday</span><span className="font-bold text-white">[HH:MM – HH:MM]</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-6 pt-20 pb-[104px]">
        <div className="wrap max-w-[1000px]">
          <div className="mb-11 text-center">
            <div className="over">FAQ</div>
            <h2 className="disp mt-3.5 text-[clamp(38px,4.6vw,68px)] leading-[.98] font-black uppercase">Quick answers.</h2>
          </div>
          <div className="flex flex-col gap-3.5">
            {faqs.map((f, i) => (
              <details key={f.q} className="faq" open={i === 0}>
                <summary>{f.q}</summary>
                <p className="mb-[26px] text-base leading-[1.7] text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
