import { getPosts } from "@/lib/api";
import HomeClient from "@/components/HomeClient";
import { QueryClient, dehydrate, HydrationBoundary } from "@tanstack/react-query";

interface HomeProps {
  searchParams: Promise<{
    category?: string;
    search?: string;
  }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const { category = "All", search = "" } = await searchParams;

  const queryClient = new QueryClient();

  // Prefetch data on server to hydrate React Query cache
  await queryClient.prefetchQuery({
    queryKey: ["posts", category, search],
    queryFn: () => getPosts(category, search),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <HomeClient category={category} search={search} />
    </HydrationBoundary>
  );
}
