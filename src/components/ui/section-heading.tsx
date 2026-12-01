import Link from "next/link";
import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  action?: { href: string; label: string };
  tone?: "dark" | "light";
  center?: boolean;
  as?: "h1" | "h2";
}

export function SectionHeading({ eyebrow, title, action, tone = "dark", center, as: Tag = "h2" }: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-10 flex flex-wrap items-end gap-4",
        center ? "justify-center text-center" : "justify-between",
      )}
    >
      <div>
        <div className={cn("over", tone === "light" && "over-ink")}>{eyebrow}</div>
        <Tag className="disp mt-3.5 text-[clamp(38px,4.6vw,68px)] leading-[.98] font-black uppercase">
          {title}
        </Tag>
      </div>
      {action && (
        <Link
          href={action.href}
          className={cn(
            "text-base font-bold no-underline",
            tone === "light"
              ? "border-b-[3px] border-brand pb-1 font-extrabold text-ink"
              : "text-brand-soft",
          )}
        >
          {action.label}
        </Link>
      )}
    </div>
  );
}
