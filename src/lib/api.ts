import { BlogPost, Comment } from "./mockData";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://6a4e757ee785c9ef536cdcdb.mockapi.io/api/v1";

export async function getPosts(category: string = "All", search: string = ""): Promise<BlogPost[]> {
  const url = new URL(`${API_BASE}/posts`);
  
  if (category && category !== "All") {
    url.searchParams.append("category", category);
  }
  if (search) {
    url.searchParams.append("search", search);
  }
  
  const res = await fetch(url.toString(), { next: { revalidate: 60 } });
  if (!res.ok) {
    throw new Error("Failed to fetch posts from mock API");
  }
  
  return res.json();
}

export async function getPostDetails(id: string): Promise<{ post: BlogPost; comments: Comment[] }> {
  // Fetch post details from MockAPI
  const postRes = await fetch(`${API_BASE}/posts/${id}`, { next: { revalidate: 60 } });
  if (!postRes.ok) {
    throw new Error("Failed to fetch post details from mock API");
  }
  const post: BlogPost = await postRes.json();

  // Fetch comments from MockAPI (nested resource: /posts/:id/comments)
  // We handle failures (e.g. 404 if the user didn't create the sub-resource on MockAPI) by returning an empty array
  let comments: Comment[] = [];
  try {
    const commentsRes = await fetch(`${API_BASE}/posts/${id}/comments`, { next: { revalidate: 10 } });
    if (commentsRes.ok) {
      comments = await commentsRes.json();
    }
  } catch (error) {
    console.warn("Failed to fetch comments from MockAPI, falling back to empty comments:", error);
  }
  
  return { post, comments };
}

export async function createComment(
  postId: string,
  comment: { authorName: string; authorEmail: string; content: string }
): Promise<Comment> {
  const res = await fetch(`${API_BASE}/posts/${postId}/comments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(comment),
  });

  if (res.ok) {
    return res.json();
  }

  // Graceful Fallback: if the mock API doesn't support the nested comments resource (e.g. returns 404),
  // we simulate a success by returning a locally generated comment to avoid UI crashes.
  if (res.status === 404) {
    return {
      id: `local-${Date.now()}`,
      postId,
      authorName: comment.authorName,
      authorEmail: comment.authorEmail,
      content: comment.content,
      createdAt: new Date().toLocaleString(),
    };
  }

  throw new Error("Failed to submit comment to mock API");
}
