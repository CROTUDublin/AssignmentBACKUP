//Using task 1 layout for products page with task 5 style and api calls
import type { Product } from "@/lib/product";
import LazyBrandChart from "./LazyChart";

export default async function AdminPage() {

  const response = await fetch(`${process.env.APP_URL}/api/getProducts`, { cache: "no-store" });
  const products: Product[] = response.ok ? await response.json() : [];

   const counts: Record<string, number> = {};
  for (const product of products) {
    counts[product.brand] = (counts[product.brand] ?? 0) + 1;
  }
  const data = Object.entries(counts).map(([brand, count]) => ({ brand, count }));

  return (
    <section className="page">
      <p className="eyebrow">Admin</p>
      <h1>Stock by brand</h1>
      <p className="description">{`${products.length} laptops in stock.`}</p>

      <div className="card">
        <LazyBrandChart data={data} />
      </div>

      <div className="list">
        {data.map((row) => (
          <p key={row.brand}>{`${row.brand}: ${row.count}`}</p>
        ))}
      </div>
    </section>
  );
}