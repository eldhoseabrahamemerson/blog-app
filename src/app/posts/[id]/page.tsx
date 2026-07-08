import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPostDetails } from "@/lib/api";
import PostDetailClient from "@/components/PostDetailClient";
import { QueryClient, dehydrate, HydrationBoundary } from "@tanstack/react-query";
interface PostProps {
  params: Promise<{
    id: string;
  }>;
}

// Dynamic SEO Metadata Generation
export async function generateMetadata({ params }: PostProps): Promise<Metadata> {
  const { id } = await params;
  
  try {
    const { post } = await getPostDetails(id);
    return {
      title: `${post.title} | Oronium Blog`,
      description: post.excerpt,
      openGraph: {
        title: post.title,
        description: post.excerpt,
        type: "article",
        publishedTime: post.date,
        images: [{ url: post.coverImage }],
      },
      twitter: {
        card: "summary_large_image",
        title: post.title,
        description: post.excerpt,
        images: [post.coverImage],
      },
    };
  } catch {
    return {
      title: "Article Not Found | Oronium Blog",
    };
  }
}

export default async function PostPage({ params }: PostProps) {
  const { id } = await params;
  
  const queryClient = new QueryClient();

  try {
    // Prefetch post details on server side
    await queryClient.prefetchQuery({
      queryKey: ["post", id],
      queryFn: () => getPostDetails(id),
    });
  } catch {
    notFound();
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PostDetailClient postId={id} />
    </HydrationBoundary>
  );
}
