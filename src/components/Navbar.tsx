// src/components/Navbar.tsx
import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <nav className="container mx-auto mt-4 px-6 py-4 glass-effect">
        <Link href="/" className="text-white text-2xl font-bold hover:text-gray-300 transition-colors">
          Wanderer's Log
        </Link>
      </nav>
    </header>
  );
}