//Found a simple bar chart example on Recharts
//Just doing onr bar for the brand

"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function BrandChart({ data }: { data: { brand: string; count: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <XAxis dataKey="brand" />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Bar dataKey="count" fill="#171717" />
      </BarChart>
    </ResponsiveContainer>
  );
}