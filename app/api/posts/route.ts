import { POSTS } from "@/data/posts";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const page = Number(searchParams.get("page") || 1);
  const limit = 5;
  const category = searchParams.get("category");

  let data = POSTS;

  if (category) {
    data = data.filter((p) => p.category === category);
  }

  const start = (page - 1) * limit;
  const end = start + limit;

  return NextResponse.json({
    data: data.slice(start, end),
    total: data.length,
    page,
  });
}
