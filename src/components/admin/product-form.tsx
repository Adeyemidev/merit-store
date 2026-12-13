"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useRef, useState } from "react";
import { saveProduct, type ProductFormState } from "@/app/admin/actions";
import type { ProductRow } from "@/lib/catalog-shared";
import { createClient } from "@/lib/supabase/client";

const MAX_PHOTOS = 6;
const MAX_SIDE = 1400; // px, longest side after compression

const input =
  "h-[44px] w-full rounded-2xl border border-[#27272A] bg-[#0D0D0F] px-3 text-xs md:text-[13px] text-white outline-none placeholder:text-[#71717A] focus:border-brand";
const label = "grid gap-2 text-[13px] font-medium text-[#D4D4D8]";
const hint = "text-xs font-normal text-[#71717A]";

/** Shrinks a phone photo (often 4 to 8 MB) to roughly 100 to 250 KB before uploading. */
async function compress(file: File): Promise<{ blob: Blob; ext: string }> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Your browser cannot process images.");
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  const toBlob = (type: string, quality: number) =>
    new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality));

  // WebP is smallest; older iPhones cannot encode it and return PNG instead, so fall back to JPEG.
  let blob = await toBlob("image/webp", 0.82);
  if (!blob || blob.type !== "image/webp") blob = await toBlob("image/jpeg", 0.82);
  if (!blob) throw new Error("Could not prepare the photo.");
  return { blob, ext: blob.type === "image/webp" ? "webp" : "jpg" };
}

interface ProductFormProps {
  categories: Array<{ id: string; label: string }>;
  product?: ProductRow;
}

export function ProductForm({ categories, product }: ProductFormProps) {
  const [state, action, saving] = useActionState<ProductFormState, FormData>(saveProduct, {});
  const [images, setImages] = useState<string[]>(product?.images ?? []);
  const [uploading, setUploading] = useState(0);
  const [uploadError, setUploadError] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);

  async function onFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploadError("");
    const room = MAX_PHOTOS - images.length;
    const chosen = Array.from(files).slice(0, Math.max(room, 0));
    if (files.length > room) setUploadError(`Only ${MAX_PHOTOS} photos fit. Extra photos were skipped.`);

    const supabase = createClient();
    setUploading(chosen.length);
    const added: string[] = [];
    for (const file of chosen) {
      try {
        const { blob, ext } = await compress(file);
        const path = `${crypto.randomUUID()}.${ext}`;
        const { error } = await supabase.storage
          .from("product-images")
          .upload(path, blob, { contentType: blob.type, cacheControl: "31536000" });
        if (error) throw error;
        added.push(supabase.storage.from("product-images").getPublicUrl(path).data.publicUrl);
      } catch (e) {
        setUploadError(e instanceof Error ? e.message : "A photo could not be uploaded.");
      }
      setUploading((n) => n - 1);
    }
    if (added.length > 0) setImages((prev) => [...prev, ...added]);
    if (fileInput.current) fileInput.current.value = "";
  }

  const makeMain = (i: number) => setImages((prev) => [prev[i], ...prev.filter((_, idx) => idx !== i)]);
  const removeAt = (i: number) => setImages((prev) => prev.filter((_, idx) => idx !== i));

  return (
    <form action={action} className="grid max-w-[720px] gap-6">
      {product && <input type="hidden" name="id" value={product.id} />}
      <input type="hidden" name="images" value={JSON.stringify(images)} />

      <label className={label}>
        Product name
        <input name="name" required minLength={2} maxLength={120} defaultValue={product?.name} className={input} placeholder="DualSense Midnight & White" />
      </label>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className={label}>
          Category
          <select name="kind" required defaultValue={product?.kind ?? ""} className={input}>
            <option value="" disabled>Choose…</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>
        </label>
        <label className={label}>
          Price (₦)
          <input name="price" type="number" inputMode="numeric" min={0} step={1} required defaultValue={product?.price} className={input} placeholder="62000" />
          <span className={hint}>Numbers only, no commas.</span>
        </label>
      </div>

      <label className={label}>
        Description
        <textarea
          name="description"
          rows={5}
          maxLength={2000}
          defaultValue={product?.description}
          className="w-full rounded-2xl border border-[#27272A] bg-[#0D0D0F] px-3 py-4 text-sm text-white outline-none placeholder:text-[#71717A] focus:border-brand"
          placeholder="What it is, what is in the box, condition, warranty…"
        />
      </label>

      <fieldset className="grid gap-3 border-0 p-0">
        <legend className="mb-1 text-xs font-medium text-[#D4D4D8]">
          Photos <span className={hint}>({images.length}/{MAX_PHOTOS}) · the first photo is the main one</span>
        </legend>

        {images.length > 0 && (
          <ul className="m-0 grid grid-cols-2 gap-3 p-0 sm:grid-cols-3">
            {images.map((src, i) => (
              <li key={src} className="list-none overflow-hidden rounded-2xl border border-[#27272A] bg-[#0D0D0F]">
                <div className="relative aspect-square">
                  <Image src={src} alt={`Photo ${i + 1}`} fill sizes="220px" unoptimized className="object-cover" />
                  {i === 0 && (
                    <span className="absolute top-2 left-2 rounded-lg bg-brand px-2.5 py-1 text-[11px] font-medium text-ink uppercase">Main</span>
                  )}
                </div>
                <div className="flex gap-2 p-2">
                  {i !== 0 && (
                    <button type="button" onClick={() => makeMain(i)} className="btn btn-dark btn-xs flex-1 !px-2 font-normal" style={{fontWeight:5}}>Make main</button>
                  )}
                  <button type="button" onClick={() => removeAt(i)} className="btn btn-dark btn-xs flex-1 !px-2 !text-red-400">Remove</button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {images.length < MAX_PHOTOS && (
          <>
            <input
              ref={fileInput}
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              id="photos"
              onChange={(e) => onFiles(e.target.files)}
            />
            <label htmlFor="photos" className="btn btn-dark cursor-pointer text-sm ">
              {uploading > 0 ? `Uploading… (${uploading} left)` : "+ Add photos"}
            </label>
            <span className={hint}>Square photos on a plain background look best. They are shrunk automatically.</span>
          </>
        )}
        {uploadError && <p role="alert" className="m-0 text-sm text-red-300">{uploadError}</p>}
      </fieldset>

      <details className="rounded-2xl border border-[#27272A] bg-[#0D0D0F] px-5 py-4" open={!!(product?.tag || product?.platform || product?.badge)}>
        <summary className="cursor-pointer text-[13px] font-medium text-[#D4D4D8]">More details (optional)</summary>
        <div className="mt-5 grid gap-6">
          <label className={label}>
            Short type label
            <input name="tag" maxLength={60} defaultValue={product?.tag} className={input} placeholder="Wireless Controller" />
            <span className={hint}>Small orange text above the product name.</span>
          </label>
          <label className={label}>
            Works with
            <input name="platform" maxLength={60} defaultValue={product?.platform} className={input} placeholder="PS5 / PC / Mobile" />
          </label>
          <label className={label}>
            Badge
            <input name="badge" maxLength={24} defaultValue={product?.badge ?? ""} className={input} placeholder="Bestseller" />
            <span className={hint}>A short sticker on the product photo, like “Bestseller” or “New”.</span>
          </label>
        </div>
      </details>

      <div className="grid gap-3">
        <label className="flex cursor-pointer items-center gap-3 text-sm ">
          <input type="checkbox" name="available" defaultChecked={product?.available ?? true} className="size-4 accent-[#FF5A00]" />
          Show in the shop
        </label>
        <label className="flex cursor-pointer items-center gap-3 text-sm ">
          <input type="checkbox" name="featured" defaultChecked={product?.featured ?? false} className="size-4 accent-[#FF5A00]" />
          Feature on the home page
        </label>
      </div>

      {state.error && (
        <p role="alert" className="m-0 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {state.error}
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={saving || uploading > 0} className="btn btn-orange btn-xs">
          {saving ? "Saving…" : product ? "Save changes" : "Add product"}
        </button>
        <Link href="/admin/products" className="btn btn-dark btn-xs no-underline">Cancel</Link>
      </div>
    </form>
  );
}
