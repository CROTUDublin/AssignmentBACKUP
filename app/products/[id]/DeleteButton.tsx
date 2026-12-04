//Adapted from my task 5 for apis, some next.js fpr use client again
"use client";

import { useRouter } from "next/navigation";

export default function DeleteButton({ id }: { id: string }) {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm("Delete this laptop?")) return;

    await fetch(`/api/deleteProduct?id=${encodeURIComponent(id)}`);
    router.push("/products");
  }

  return (
    <button type="button" className="button danger" onClick={handleDelete}>
      Delete
    </button>
  );
}