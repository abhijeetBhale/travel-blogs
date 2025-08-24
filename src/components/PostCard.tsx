// src/components/PostCard.tsx
import Link from 'next/link';
import Image from 'next/image';
import { Post } from '@/data/mockPosts';
import { Calendar, MapPin } from 'lucide-react'; // Run: npm install lucide-react

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <Link href={`/posts/${post.slug}`} className="block group">
      <div className="glass-effect h-full flex flex-col overflow-hidden transform group-hover:scale-105 transition-transform duration-300">
        <Image
          src={post.coverImage}
          alt={post.title}
          width={400}
          height={250}
          className="w-full h-48 object-cover"
        />
        <div className="p-5 flex flex-col flex-grow">
          <h3 className="text-xl font-bold text-white mb-2">{post.title}</h3>
          <div className="flex items-center text-sm text-gray-300 mt-auto">
            <MapPin size={16} className="mr-2" />
            <span>{post.location}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}