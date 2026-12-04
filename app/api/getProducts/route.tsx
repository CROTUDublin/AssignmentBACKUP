//List all laptops
//Based on task 5 for try/catch etc
import { NextResponse } from "next/server";
import { db, authenticate } from "@/lib/database";

export async function GET() {
  try {
    await authenticate();

    const products = await db.collection("products").getFullList();

    return NextResponse.json(products, { status: 200 });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to load products" },
      { status: 500 }
    );
  }
}