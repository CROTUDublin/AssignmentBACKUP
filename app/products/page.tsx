//Layout based on my task 1, task 5 and 2.2 for next/image etc
//Help from next.js on apis
//Added some optimization such as sizes, preload etc

import Image from "next/image";
import Link from "next/link";
import { type Product, hasCdnImage } from "@/lib/product";

export default async function ProductsPage() {
  // Get every laptop from the API route
  const response = await fetch(`${process.env.APP_URL}/api/getProducts`, { cache: "no-store" });
  const products: Product[] = response.ok ? await response.json() : [];

  return (
    <section className="page">
      <p className="eyebrow">PRODUCTS</p>
      <h1>Laptops</h1>
      <p className="description">
        {response.ok ? `${products.length} laptops in stock.` : "Could not load products."}
      </p>

      <div className="list">
        {products.map((product, index) => (
          <Link key={product.id} href={`/products/${product.id}`} className="card">
            {hasCdnImage(product) && (
              <Image
                src={product.image}
                alt={`${product.brand} ${product.model}`}
                width={400}
                height={300}
                sizes="(max-width: 600px) 100vw, 512px"
                preload={index === 0}
                className="productImage"
              />
            )}
            <h2>{`${product.brand} ${product.model}`}</h2>
            <p>{`€${product.price}`}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}