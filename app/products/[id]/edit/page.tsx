//Task 1 and 5 code used
import { notFound } from "next/navigation";
import type { Product } from "@/lib/product";
import ProductForm from "../../ProductForm";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  // Get this one laptop from the API route
  const response = await fetch(`${process.env.APP_URL}/api/getProduct?id=${encodeURIComponent(id)}`, {
    cache: "no-store",
  });
  if (!response.ok) notFound();
  const product: Product = await response.json();

  return (
    <section className="page">
      <p className="eyebrow">EDIT PRODUCT</p>
      <h1>{`Edit ${product.model}`}</h1>
      <p className="description">Change any field and press Save changes.</p>

      <div className="card">
        <ProductForm product={product} />
      </div>
    </section>
  );
}