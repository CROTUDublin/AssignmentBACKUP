// app/page.tsx
//Addition for the Redis requirement reading for the homepage
//Using task 1 home page layout
//Found javascript standards for JSON and Redis
import { getRedis } from "@/lib/redis";

// Load the text from Redis on every visit from the next.js route setting
export const dynamic = "force-dynamic";

// The homepage text, saved into Redis the first time the page loads
const defaultText = {
  eyebrow: "Laptop Shop",
  title: "Home",
  description: "A product management app for laptops, built with Next.js, PocketBase and Redis.",
  cardTitle: "Welcome!!!",
  cardText: "Browse the laptops in stock, add new ones, or edit and delete existing products!!!!!",
};

export default async function Home() {
  const redis = await getRedis();

  // Read the homepage text from Redis (save the default text first if it isn't there yet)
  let saved = await redis.get("homepage");
  if (!saved) {
    saved = JSON.stringify(defaultText);
    await redis.set("homepage", saved);
  }
  const text = JSON.parse(saved);

  return (
    <section className="page">
      <p className="eyebrow">{text.eyebrow}</p>
      <h1>{text.title}</h1>
      <p className="description">{text.description}</p>

      <div className="card">
        <h2>{text.cardTitle}</h2>
        <p>{text.cardText}</p>
      </div>
    </section>
  );
}