import { mockPosts, BlogPost, mockComments, Comment } from "./mockData";

const isServer = typeof window === "undefined";
const apiBase = process.env.NEXT_PUBLIC_API_URL || "";

export async function getPosts(category: string = "All", search: string = ""): Promise<BlogPost[]> {
  // If an external Mock API URL (e.g. mockapi.io) is provided
  if (apiBase) {
    const url = new URL(`${apiBase}/posts`);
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

  // SSR Build Safeguard: Server fetches local mockup variables directly to bypass network listener blockages
  if (isServer) {
    let filtered = [...mockPosts];
    if (category && category !== "All") {
      filtered = filtered.filter(
        (post) => post.category.toLowerCase() === category.toLowerCase()
      );
    }
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (post) =>
          post.title.toLowerCase().includes(q) ||
          post.excerpt.toLowerCase().includes(q) ||
          post.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }
    return filtered;
  }

  // Client Side local relative fetch selector
  const url = new URL("/api/posts", window.location.origin);
  if (category && category !== "All") {
    url.searchParams.append("category", category);
  }
  if (search) {
    url.searchParams.append("search", search);
  }

  const res = await fetch(url.toString());
  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }
  return res.json();
}

export async function getPostDetails(id: string): Promise<{ post: BlogPost; comments: Comment[] }> {
  if (apiBase) {
    const res = await fetch(`${apiBase}/posts/${id}`, { next: { revalidate: 60 } });
    if (!res.ok) {
      throw new Error("Failed to fetch post details from mock API");
    }
    const post = await res.json();
    const comments = mockComments[id] || [];
    return { post, comments };
  }

  if (isServer) {
    const post = mockPosts.find((p) => p.id === id);
    if (!post) {
      throw new Error("Post not found");
    }
    const comments = mockComments[id] || [];
    return { post, comments };
  }

  const res = await fetch(`/api/posts/${id}`);
  if (!res.ok) {
    throw new Error("Post not found");
  }
  return res.json();
}
