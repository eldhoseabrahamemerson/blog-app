export interface Author {
  name: string;
  avatar: string;
  role: string;
}

export interface Comment {
  id: string;
  postId: string;
  authorName: string;
  authorEmail: string;
  content: string;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  coverImage: string;
  author: Author;
  date: string;
  readTime: string;
  tags: string[];
  likes: number;
  views: number;
  featured?: boolean;
}

export const mockPosts: BlogPost[] = [];
export const mockComments: Record<string, Comment[]> = {};
