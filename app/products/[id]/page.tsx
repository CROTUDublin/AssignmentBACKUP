//adapted from my task 1 for layout and task5 for calls for api etc
//Using some next.js guides for dynamic id route, fetch etc
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { type Product, hasCdnImage } from "@/lib/product";
import DeleteButton from "./DeleteButton";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  // im Getting this one laptop from the API route
  const response = await fetch(`${process.env.APP_URL}/api/getProduct?id=${encodeURIComponent(id)}`, {
    cache: "no-store",
  });
  if (!response.ok) notFound();
  const product: Product = await response.json();

  return (
    <section className="page">
      <p className="eyebrow">{product.brand.toUpperCase()}</p>
      <h1>{product.model}</h1>
      <p className="description">{`€${product.price}`}</p>

      <div className="card">
        {hasCdnImage(product) && (
          <Image
            src={product.image}
            alt={`${product.brand} ${product.model}`}
            width={400}
            height={300}
            sizes="(max-width: 600px) 100vw, 512px"
            preload
            className="productImage"
          />
        )}
        <p>{product.description}</p>
      </div>

      <div className="actions">
        <Link href={`/products/${product.id}/edit`} className="button">
          Edit
        </Link>
        <DeleteButton id={product.id} />
      </div>
    </section>
  );
}