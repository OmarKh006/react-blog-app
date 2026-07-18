import { useMemo, useState } from "react";
import Header from "../components/Header";
import BlogCard from "../components/BlogCard";
import data from "../data/posts.json";

const PAGE_SIZE = 9;

export default function Home() {
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filteredPosts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return data.posts;
    return data.posts.filter((post) =>
      post.title.toLowerCase().includes(query),
    );
  }, [search]);

  const visiblePosts = filteredPosts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPosts.length;

  const handleSearchChange = (value) => {
    setSearch(value);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header searchValue={search} onSearchChange={handleSearchChange} />

      <main className="mx-auto max-w-6xl px-6 py-10">
        {visiblePosts.length === 0 ? (
          <p className="py-20 text-center text-gray-500">
            No posts match "{search}".
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        )}

        {hasMore && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
              className="rounded-md border border-gray-200 px-6 py-2.5 text-sm font-medium
                         text-gray-700 transition-colors hover:bg-gray-50"
            >
              Load More
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
