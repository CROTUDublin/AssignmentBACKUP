//Get a laptop by id
//Based on the task 5 structure for the search param etc
//Because Im only getting one I found a getOne() function for pocketbase in the guide
import { NextRequest, NextResponse } from "next/server";
import { db, authenticate } from "@/lib/database";

export async function GET(request: NextRequest) {
  try {
    await authenticate();

    const { searchParams } = new URL(request.url);

    // Extract the variable
    const id = searchParams.get("id");

    // check it exists
    if (!id) {
      return NextResponse.json({ error: "id is required" }, { status: 400 });
    }

    const product = await db.collection("products").getOne(id);

    return NextResponse.json(product, { status: 200 });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to load product" },
      { status: 500 }
    );
  }
}