"use client";

import Link from "next/link";
import { useState } from "react";
import { ProductMedia } from "@/components/product/product-media";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { site } from "@/data/site";
import { deliveryFor, useCart } from "@/hooks/use-cart";
import { formatNaira } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";

type PayMethod = "transfer" | "cod";

interface Details {
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
}

const emptyDetails: Details = { name: "", phone: "", address: "", city: "", state: "" };

const fields: Array<{ id: keyof Details; label: string; type: string; placeholder: string; wide?: boolean }> = [
  { id: "name", label: "Full name", type: "text", placeholder: "Your name" },
  { id: "phone", label: "Phone / WhatsApp number", type: "tel", placeholder: "+234 …" },
  { id: "address", label: "Delivery address", type: "text", placeholder: "House number, street, area", wide: true },
  { id: "city", label: "City / town", type: "text", placeholder: "City or town" },
  { id: "state", label: "State", type: "text", placeholder: "State" },
];

export function CartView() {
  const cart = useCart();
  const [pay, setPay] = useState<PayMethod>("transfer");
  const [details, setDetails] = useState<Details>(emptyDetails);
  const [errors, setErrors] = useState<Partial<Record<keyof Details, string>>>({});
  const [code, setCode] = useState("");
  const [percentOff, setPercentOff] = useState(0);
  const [codeMsg, setCodeMsg] = useState("");

  const discount = Math.round((cart.subtotal * percentOff) / 100);
  const delivery = deliveryFor(cart.subtotal);
  const total = cart.subtotal - discount + delivery;
  const remaining = Math.max(0, site.freeDeliveryThreshold - cart.subtotal);
  const progress = Math.min(100, (cart.subtotal / site.freeDeliveryThreshold) * 100);

  function applyCode() {
    const value = site.discountCodes[code.trim().toUpperCase()];
    if (value) {
      setPercentOff(value);
      setCodeMsg(`${value}% discount applied.`);
    } else {
      setPercentOff(0);
      setCodeMsg("That code isn't valid.");
    }
  }

  function orderLines() {
    return cart.items
      .map((i) => `• ${i.qty} × ${i.product.name}${i.color ? ` (${i.color.name})` : ""} — ${formatNaira(i.lineTotal)}`)
      .join("\n");
  }

  function placeOrder() {
    const next: typeof errors = {};
    (Object.keys(details) as Array<keyof Details>).forEach((k) => {
      if (!details[k].trim()) next[k] = "Required";
    });
    setErrors(next);
    if (Object.keys(next).length) return;

    const message = [
      "Hi Merit, I'd like to place an order:",
      orderLines(),
      "",
      `Subtotal: ${formatNaira(cart.subtotal)}`,
      discount ? `Discount: −${formatNaira(discount)}` : "",
      `Delivery: ${delivery ? formatNaira(delivery) : "Free"}`,
      `Total: ${formatNaira(total)}`,
      `Payment: ${pay === "transfer" ? "Bank transfer" : "Pay on delivery"}`,
      "",
      `Name: ${details.name}`,
      `Phone: ${details.phone}`,
      `Address: ${details.address}, ${details.city}, ${details.state}`,
    ]
      .filter((l, i, arr) => l !== "" || arr[i - 1] !== "")
      .join("\n");

    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  }

  if (cart.items.length === 0) {
    return (
      <section className="wrap py-24 text-center">
        <h1 className="disp text-[clamp(48px,6vw,92px)] leading-[.92] font-black uppercase">
          Your <span className="text-brand">cart.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-xl text-muted">It&apos;s empty for now. Let&apos;s fix that.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Button href="/shop" variant="orange">Shop all gear</Button>
          <Button href="/kids" variant="dark">Explore Kids Zone</Button>
        </div>
      </section>
    );
  }

  const steps = [
    { n: 1, label: "Cart", done: true },
    { n: 2, label: "Details", done: true },
    { n: 3, label: "Payment", done: false },
    { n: 4, label: "Done", done: false },
  ];

  return (
    <>
      <section className="pt-14 pb-2">
        <div className="wrap">
          <h1 className="disp m-0 text-[clamp(48px,6vw,92px)] leading-[.92] font-black uppercase">
            Your <span className="text-brand">cart.</span>
          </h1>
          <ol className="mt-[34px] flex list-none flex-wrap gap-x-[30px] gap-y-3 p-0 text-[15px] font-bold">
            {steps.map((s) => (
              <li key={s.n} className={`flex items-center gap-2.5 ${s.done ? "" : "text-muted"}`}>
                <span
                  className={`flex size-8 items-center justify-center rounded-full ${
                    s.done ? "bg-brand text-ink" : "border border-[#3F3F46]"
                  }`}
                >
                  {s.n}
                </span>
                {s.label}
              </li>
            ))}
          </ol>
          <div className="mt-8 max-w-[760px] rounded-[22px] border border-line-2 bg-[#0D0D0F] px-[26px] py-[22px]">
            <div className="flex flex-wrap justify-between gap-4 text-[15px] font-bold">
              <span>
                {remaining > 0 ? (
                  <>Add <span className="text-brand-soft">{formatNaira(remaining)}</span> more for free delivery</>
                ) : (
                  <span className="text-brand-soft">You&apos;ve unlocked free delivery 🎉</span>
                )}
              </span>
              <span className="font-semibold text-muted">Free over {formatNaira(site.freeDeliveryThreshold)}</span>
            </div>
            <div
              className="mt-3.5 h-2.5 overflow-hidden rounded-full bg-[#1F1F23]"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress)}
              aria-label="Progress to free delivery"
            >
              <div className="h-full rounded-full bg-brand transition-[width] duration-300" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>
      </section>

      <section className="pt-10 pb-6">
        <div className="wrap flex flex-wrap items-start gap-8">
          <div className="flex min-w-0 flex-[1_1_620px] flex-col gap-8">
            <div className="card px-7 py-3">
              {cart.items.map((i) => (
                <div key={i.key} className="flex flex-wrap items-center gap-5 border-b border-line py-6">
                  <div
                    className="relative flex size-[124px] flex-none items-center justify-center overflow-hidden rounded-[22px]"
                    style={{ background: "radial-gradient(circle at 50% 62%,rgba(255,90,0,.22),#0B0B0D 75%)" }}
                  >
                    <ProductMedia product={i.product} colors={i.color} scale={0.42} label={false} sizes="124px" />
                  </div>
                  <div className="min-w-0 flex-[1_1_200px]">
                    <div className="over text-xs">{i.product.tag}</div>
                    <Link href={`/product/${i.product.slug}`} className="disp mt-1.5 block text-[22px] leading-[1.15] font-extrabold text-inherit no-underline">
                      {i.product.name}
                    </Link>
                    <div className="mt-1.5 text-sm text-muted">{i.color?.name ?? i.product.variant}</div>
                    <button
                      type="button"
                      className="mt-3 cursor-pointer border-0 bg-transparent p-0 text-[13px] font-bold text-brand-soft"
                      onClick={() => cart.remove(i.slug, i.colorId)}
                    >
                      Remove
                    </button>
                  </div>
                  <div className="flex items-center gap-3" role="group" aria-label={`Quantity for ${i.product.name}`}>
                    <button type="button" className="qb qb-sm" aria-label="Decrease quantity" onClick={() => cart.setQty(i.slug, i.qty - 1, i.colorId)}>−</button>
                    <span className="disp min-w-5 text-center text-[21px] font-extrabold">{i.qty}</span>
                    <button type="button" className="qb qb-sm" aria-label="Increase quantity" onClick={() => cart.setQty(i.slug, i.qty + 1, i.colorId)}>+</button>
                  </div>
                  <div className="disp flex-[0_0_112px] text-right text-[23px] font-extrabold">{formatNaira(i.lineTotal)}</div>
                </div>
              ))}
              <div className="flex flex-wrap justify-between gap-3 py-[22px]">
                <Link href="/shop" className="text-[15px] font-bold text-brand-soft no-underline">← Continue shopping</Link>
                <span className="text-sm text-muted">{cart.count} {cart.count === 1 ? "item" : "items"} in your cart</span>
              </div>
            </div>

            <form className="card px-[30px] py-[34px]" noValidate onSubmit={(e) => { e.preventDefault(); placeOrder(); }}>
              <h2 className="disp mb-[26px] text-[32px] font-black uppercase">Delivery details</h2>
              <div className="flex flex-wrap gap-5">
                {fields.map((f) => (
                  <div key={f.id} className={f.wide ? "flex-[1_1_100%]" : "flex-[1_1_260px]"}>
                    <label className="lb" htmlFor={`c-${f.id}`}>{f.label}</label>
                    <input
                      id={`c-${f.id}`}
                      className="fi"
                      type={f.type}
                      placeholder={f.placeholder}
                      value={details[f.id]}
                      aria-invalid={Boolean(errors[f.id])}
                      aria-describedby={errors[f.id] ? `c-${f.id}-err` : undefined}
                      autoComplete={{ name: "name", phone: "tel", address: "street-address", city: "address-level2", state: "address-level1" }[f.id]}
                      onChange={(e) => setDetails((d) => ({ ...d, [f.id]: e.target.value }))}
                    />
                    {errors[f.id] && <p id={`c-${f.id}-err`} className="mt-1.5 text-[13px] font-semibold text-red-400">{errors[f.id]}</p>}
                  </div>
                ))}
              </div>

              <div className="mt-[34px]">
                <div className="mb-3.5 text-base font-extrabold">Payment method</div>
                <div className="flex flex-wrap gap-3" role="group" aria-label="Payment method">
                  <button type="button" className="seg" aria-pressed={pay === "transfer"} onClick={() => setPay("transfer")}>Bank Transfer</button>
                  <button type="button" className="seg" aria-pressed={pay === "cod"} onClick={() => setPay("cod")}>Pay on Delivery</button>
                </div>
                <div className="mt-[18px] rounded-[20px] border border-brand/45 bg-brand/7 px-6 py-[22px] text-[15px] leading-[1.8] text-[#D4D4D8]">
                  {pay === "transfer" ? (
                    <>
                      <span className="font-extrabold text-white">Pay by bank transfer.</span>
                      <br />
                      Bank: {site.bank.name} &nbsp;·&nbsp; Account name: {site.bank.accountName} &nbsp;·&nbsp; Account no: {site.bank.accountNumber}
                      <br />
                      Send your payment slip on WhatsApp and we dispatch right away.
                    </>
                  ) : (
                    <>
                      <span className="font-extrabold text-white">Pay on delivery.</span>
                      <br />
                      Check your gear, then pay when it arrives. We&apos;ll confirm your order on WhatsApp first.
                    </>
                  )}
                </div>
              </div>
              <button type="submit" className="sr-only">Place order</button>
            </form>
          </div>

          <aside className="max-w-[470px] min-w-0 flex-[1_1_380px] max-[900px]:max-w-none" aria-label="Order summary">
            <div className="card border-[#33333A] px-[30px] py-[34px]" style={{ background: "linear-gradient(180deg,#151517,#0D0D0F)" }}>
              <h2 className="disp mb-6 text-[32px] font-black uppercase">Order summary</h2>
              <div className="flex justify-between py-3 text-muted"><span>Subtotal ({cart.count} items)</span><span className="font-bold text-white">{formatNaira(cart.subtotal)}</span></div>
              <div className="flex justify-between py-3 text-muted"><span>Delivery</span><span className="font-bold text-white">{delivery ? formatNaira(delivery) : "Free"}</span></div>
              <div className="flex justify-between py-3 text-muted"><span>Discount</span><span className="font-bold text-brand-soft">{discount ? `−${formatNaira(discount)}` : "—"}</span></div>
              <form className="mt-4 mb-2 flex gap-2.5" onSubmit={(e) => { e.preventDefault(); applyCode(); }}>
                <label htmlFor="c-code" className="sr-only">Discount code</label>
                <input id="c-code" className="fi !h-[52px] flex-auto" type="text" placeholder="Discount code" value={code} onChange={(e) => setCode(e.target.value)} />
                <Button variant="dark" className="!h-[52px] !px-6 !text-[15px]" onClick={applyCode}>Apply</Button>
              </form>
              {codeMsg && <p className="text-[13px] text-muted" aria-live="polite">{codeMsg}</p>}
              <div className="mt-3.5 flex items-baseline justify-between border-t border-line-2 pt-6 pb-2">
                <span className="disp text-[22px] font-extrabold">Total</span>
                <span className="disp text-[44px] font-black text-brand">{formatNaira(total)}</span>
              </div>
              <Button variant="orange" block className="mt-[22px]" onClick={placeOrder}>Place order</Button>
              <Button variant="dark" block className="mt-3" href={whatsappUrl(`Hi Merit, I'd like to order:\n${orderLines()}\nTotal: ${formatNaira(total)}`)}>
                Order on WhatsApp
              </Button>
              <div className="mt-5 flex items-center justify-center gap-2 text-[13px] text-muted">
                <Icon name="shield" size={16} /> 100% original gear · Same-day dispatch
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
