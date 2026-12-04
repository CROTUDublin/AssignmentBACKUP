//Adapted from my task 5 and some next.js guides for useRouter and client
"use client";

import { useRouter } from "next/navigation";
import type { Product } from "@/lib/product";

export default function ProductForm({ product }: { product?: Product }) {
  const router = useRouter();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Turn the form fields into URL parameters, like my Task 5 address
    const params = new URLSearchParams();
    new FormData(event.currentTarget).forEach((value, key) => params.append(key, String(value)));

    // Edit page  to updateProduct etc
    const route = product ? "updateProduct" : "addProduct";
    const response = await fetch(`/api/${route}?${params}`);
    const data = await response.json();

    if (!response.ok) {
      alert(data.error);
      return;
    }

    // Show the saved laptop
    router.push(`/products/${data.id}`);
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      {product && <input type="hidden" name="id" value={product.id} />}

      <label>
        Brand
        <select name="brand" className="searchInput" defaultValue={product?.brand ?? "Dell"}>
          <option>Dell</option>
          <option>Lenovo</option>
          <option>Acer</option>
        </select>
      </label>

      <label>
        Model
        <input name="model" className="searchInput" defaultValue={product?.model} required />
      </label>

      <label>
        Price (€)
        <input name="price" type="number" step="0.01" min="0" className="searchInput" defaultValue={product?.price} required />
      </label>

      <label>
        Description
        <textarea name="description" className="searchInput" rows={4} defaultValue={product?.description} required />
      </label>

      <label>
        Image link (from Bunny: Storage → right-click → Copy URL)
        <input name="image" type="url" className="searchInput" defaultValue={product?.image} />
      </label>

      <button type="submit" className="button">
        {product ? "Save changes" : "Add product"}
      </button>
    </form>
  );
}