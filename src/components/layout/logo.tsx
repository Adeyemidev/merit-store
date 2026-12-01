import Link from "next/link";

export function Logo({ size = "lg" }: { size?: "lg" | "sm" }) {
  const lg = size === "lg";
  return (
    <Link href="/" aria-label="Merit home" className="flex items-center text-white no-underline" style={{ gap: lg ? 14 : 12 }}>
      <span
        className={`flex items-center justify-center bg-brand font-black text-white ${
          lg ? "size-[54px] rounded-[14px] text-[30px]" : "size-11 rounded-xl text-2xl"
        }`}
      >
        M
      </span>
      <span className={`disp font-black ${lg ? "text-[34px]" : "text-[28px]"}`}>
        MERIT<span className="text-brand">.</span>
      </span>
    </Link>
  );
}
