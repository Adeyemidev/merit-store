import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Merit admin",
  robots: { index: false, follow: false },
};

/**
 * The admin sits on top of the storefront chrome (announcement bar, header,
 * footer) so it feels like its own app without restructuring the site layout.
 */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="fixed inset-0 z-[1000] overflow-y-auto bg-ink text-white">{children}</div>;
}
