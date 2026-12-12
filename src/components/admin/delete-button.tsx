"use client";

import { deleteProduct } from "@/app/admin/actions";

export function DeleteButton({ id, name }: { id: string; name: string }) {
  return (
    <form
      action={deleteProduct}
      onSubmit={(e) => {
        if (!window.confirm(`Delete "${name}" for good? This also removes its photos.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="btn btn-dark btn-xs !text-red-400">Delete</button>
    </form>
  );
}
