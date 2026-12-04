//Found a lazy loading guide on next.js
//About loading the chart and recharts library as a seperate file for optimization
"use client";
//Guide mentions ssr: false only works inside a use client file
import dynamic from "next/dynamic";


const BrandChart = dynamic(() => import("./BrandChart"), {
  ssr: false,
  loading: () => <p>Loading chart…</p>,
});

export default function LazyBrandChart({ data }: { data: { brand: string; count: number }[] }) {
  return <BrandChart data={data} />;
}