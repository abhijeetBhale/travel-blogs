// src/app/posts/[slug]/page.tsx
import { mockPosts } from "@/data/mockPosts";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Calendar, MapPin } from 'lucide-react';

interface PostPageProps {
  params: {
    slug: string;
  };
}

export default function PostPage({ params }: PostPageProps) {
  const { slug } = params;
  const post = mockPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound(); // This will render the not-found.tsx file if you have one
  }

  return (
    <article className="pt-32 pb-16">
      {/* Post Header */}
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight">{post.title}</h1>
        <div className="flex items-center justify-center space-x-6 mt-6 text-gray-300">
          <div className="flex items-center">
            <MapPin size={18} className="mr-2" />
            <span>{post.location}</span>
          </div>
          <div className="flex items-center">
            <Calendar size={18} className="mr-2" />
            <span>{post.dateVisited}</span>
          </div>
        </div>
      </header>

      {/* Cover Image */}
      <div className="relative w-full h-64 md:h-96 rounded-2xl overflow-hidden mb-12">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Post Content */}
      <div className="glass-effect p-8 md:p-12">
        <div className="prose prose-invert prose-lg max-w-none text-gray-200">
          {post.content.split('\n\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </article>
  );
}