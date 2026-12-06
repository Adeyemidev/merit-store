import Link from "next/link";
import { site } from "@/data/site";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="border-t border-[#1E1E21] bg-ink-deep text-[#fafafa]">
      <div className="wrap pt-[72px] pb-9">
        <div className="flex flex-wrap justify-between gap-12">
          <div className="max-w-[380px] flex-[1_1_300px]">
            <Logo size="sm" />
            <p className="mt-[22px] text-[15px] leading-[1.7] text-muted">
              Original PS5 &amp; PS4 controllers, PlayStation titles, rugged kids pads and gaming
              gadgets, delivered fast to your doorstep.
            </p>
          </div>
          <div className="flex-[0_1_160px]">
            <div className="fh">Shop</div>
            <Link className="fl" href="/shop">Shop All</Link>
            <Link className="fl" href="/shop?category=accessories">Accessories</Link>
            <Link className="fl" href="/shop?category=game">Game Console</Link>
            <Link className="fl" href="/shop?category=adults">Adult Tablet</Link>
            <Link className="fl" href="/shop?category=kids">Kids Tablet</Link>
            <Link className="fl" href="/shop?category=laptop">Laptop</Link>


        </div>
          <div className="flex-[0_1_160px]">
            <div className="fh">Help</div>
            <Link className="fl" href="/about#contact">Contact us</Link>
            <Link className="fl" href="/about#faq">Delivery</Link>
            <Link className="fl" href="/about#faq">Returns</Link>
            <Link className="fl" href="/about#faq">FAQ</Link>
          </div>
          <div className="flex-[0_1_200px]">
            <div className="fh">Say hello</div>
            <Link className="fl" href="https://wa.me/message/PAKLCVGYTYTUC1">{site.whatsappLabel}</Link>
            <Link className="fl" href="mailto:Meritmultipreneur1@gmail.com">{site.email}</Link>
            <Link className="fl" href="https://www.tiktok.com/@meritmultipreneur?_r=1&_t=ZS-9BzTO0ZpJye">{site.tiktok}</Link>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-[#1E1E21] pt-6 text-[13px] text-[#71717A]">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <span>Bank Transfer &amp; Pay on Delivery</span>
        </div>
      </div>
    </footer>
  );
}
