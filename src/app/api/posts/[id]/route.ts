import { NextResponse } from "next/server";
import { mockPosts, mockComments, Comment } from "@/lib/mockData";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const post = mockPosts.find((p) => p.id === id);

  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  // Get comments for this post or return empty array
  const comments = mockComments[id] || [];

  // Increment views on query (in-memory)
  post.views += 1;

  return NextResponse.json({
    post,
    comments,
  });
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const post = mockPosts.find((p) => p.id === id);

  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  try {
    const body = await request.json();
    const { authorName, authorEmail, content } = body;

    if (!authorName || !authorEmail || !content) {
      return NextResponse.json(
        { error: "Missing required comment fields" },
        { status: 400 }
      );
    }

    const newComment: Comment = {
      id: Math.random().toString(36).substr(2, 9),
      postId: id,
      authorName,
      authorEmail,
      content,
      createdAt: new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      }) + " at " + new Date().toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
      }),
    };

    if (!mockComments[id]) {
      mockComments[id] = [];
    }

    mockComments[id].push(newComment);

    return NextResponse.json(newComment, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload" },
      { status: 400 }
    );
  }
}
