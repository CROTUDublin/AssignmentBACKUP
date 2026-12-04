//Based on task 5, also reading id from the pocketbase guide
//Also was appropriate to reuse the Number.isFinite function I found
 import { NextRequest, NextResponse } from "next/server";
import { db, authenticate } from "@/lib/database";

export async function GET(request: NextRequest) {
  try {
    await authenticate();

    const { searchParams } = new URL(request.url);

    // fet the variables
    const id = searchParams.get("id");
    const brand = searchParams.get("brand");
    const model = searchParams.get("model");
    const description = searchParams.get("description");
    const price = searchParams.get("price");
    const image = searchParams.get("image") ?? "";

    // check they exist (and that price is a number)
    if (!id || !brand || !model || !description || price === null || price.trim() === "" || !Number.isFinite(Number(price))) {
      return NextResponse.json(
        { error: "id, brand, model, description and a numeric price are required" },
        { status: 400 }
      );
    }

    const product = await db.collection("products").update(id, {
      brand,
      model,
      description,
      price: price,
      image,
    });

    return NextResponse.json(product, { status: 200 });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to update product" },
      { status: 500 }
    );
  }
}