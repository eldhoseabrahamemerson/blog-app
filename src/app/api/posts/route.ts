import { NextResponse } from "next/server";
import { mockPosts } from "@/lib/mockData";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search")?.toLowerCase() || "";
  const category = searchParams.get("category") || "";

  let filteredPosts = [...mockPosts];

  if (category && category !== "All") {
    filteredPosts = filteredPosts.filter(
      (post) => post.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (search) {
    filteredPosts = filteredPosts.filter(
      (post) =>
        post.title.toLowerCase().includes(search) ||
        post.excerpt.toLowerCase().includes(search) ||
        post.tags.some((tag) => tag.toLowerCase().includes(search))
    );
  }

  // Simulate a slight network delay (e.g. 300ms) to show loading skeletons beautifully
  await new Promise((resolve) => setTimeout(resolve, 300));

  return NextResponse.json(filteredPosts);
}
