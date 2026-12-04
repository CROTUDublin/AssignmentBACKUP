//Add a laptop, based on task 5 and reinterpret of the check they exist line
//Based on a javascript function I found for price as a number
  import { NextRequest, NextResponse } from "next/server";
import { db, authenticate } from "@/lib/database";

export async function GET(request: NextRequest) {
  try {
    await authenticate();

    const { searchParams } = new URL(request.url);

    // Get the variables
    const brand = searchParams.get("brand");
    const model = searchParams.get("model");
    const description = searchParams.get("description");
    const price = searchParams.get("price");
    const image = searchParams.get("image") ?? "";

    // check they exist (and that price is a number)
    if (!brand || !model || !description || price === null || price.trim() === "" || !Number.isFinite(Number(price))) {
      return NextResponse.json(
        { error: "Brand, model, description and a number foe price are required" },
        { status: 400 }
      );
    }

    const product = await db.collection("products").create({
      brand,
      model,
      description,
      price: price,
      image,
    });

    // I can send the OK back to the client with the created product
    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}