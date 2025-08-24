// src/components/Footer.tsx
export default function Footer() {
    const currentYear = new Date().getFullYear();
    return (
      <footer className="w-full py-6 mt-24 text-center">
        <div className="container mx-auto">
          <p className="text-gray-400 text-sm">
            &copy; {currentYear} Wanderer's Log. All Rights Reserved.
          </p>
        </div>
      </footer>
    );
  }