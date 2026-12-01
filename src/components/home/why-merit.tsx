import { IconBox } from "@/components/ui/icon";
import type { IconName } from "@/types";

const reasons: Array<{ icon: IconName; title: string; text: string }> = [
  { icon: "shield", title: "100% Original Gear", text: "Genuine PlayStation products, every time. No fakes, no surprises." },
  { icon: "bank", title: "Bank Transfer & Pay on Delivery", text: "Pay the way that suits you. Simple, safe and flexible." },
  { icon: "chat", title: "Instant WhatsApp Support", text: "Questions before or after you buy? Message us and get a quick reply." },
  { icon: "truck", title: "Same-Day Dispatch", text: "Order early and we ship the same day. Free delivery over ₦150,000." },
];

export function WhyMerit() {
  return (
    <section className="pt-20 pb-6">
      <div className="wrap">
        <div className="g4">
          {reasons.map((r) => (
            <div key={r.title} className="card p-[34px]">
              <IconBox name={r.icon} />
              <h3 className="disp mt-6 mb-2.5 text-2xl font-extrabold">{r.title}</h3>
              <p className="m-0 text-[15px] leading-[1.65] text-muted">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

