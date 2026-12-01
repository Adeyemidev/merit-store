import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="wrap py-28 text-center">
      <div className="over">Error 404</div>
      <h1 className="disp mt-4 text-[clamp(52px,8vw,120px)] leading-[.92] font-black uppercase">
        Game <span className="text-brand">over.</span>
      </h1>
      <p className="mx-auto mt-6 max-w-lg text-xl leading-relaxed text-muted">
        That page doesn&apos;t exist. Let&apos;s get you back to the good stuff.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Button href="/" variant="orange">Back home</Button>
        <Button href="/shop" variant="dark">Shop all gear</Button>
      </div>
    </section>
  );
}
