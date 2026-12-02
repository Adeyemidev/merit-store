import { site } from "@/data/site";

export function AnnouncementBar() {
  return (
    <div className="bg-brand px-4 py-[5px] text-center text-[12px] font-bold tracking-[.03em] text-white uppercase">
      {site.announcement}
    </div>
  );
}
