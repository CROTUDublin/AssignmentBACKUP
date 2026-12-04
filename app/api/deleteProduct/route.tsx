//Remove a laptop
//Based on task 5 with pocketbase help for reading an id and using delete()
import { NextRequest, NextResponse } from "next/server";
import { db, authenticate } from "@/lib/database";

export async function GET(request: NextRequest) {
  try {
    await authenticate();

    const { searchParams } = new URL(request.url);

    // get the variable
    const id = searchParams.get("id");

    // check it exists
    if (!id) {
      return NextResponse.json({ error: "id is required" }, { status: 400 });
    }

    await db.collection("products").delete(id);

    return NextResponse.json({ deleted: id }, { status: 200 });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to delete product" },
      { status: 500 }
    );
  }
}