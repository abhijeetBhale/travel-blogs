// src/app/page.tsx
import PostCard from "@/components/PostCard";
import { mockPosts } from "@/data/mockPosts";

export default function Home() {
  return (
    <div className="pt-32 pb-16">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight">
          Journeys & Reflections
        </h1>
        <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
          Unfiltered stories and personal guides from the roads less traveled in India.
        </p>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mockPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}