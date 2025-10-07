import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Brand Info */}
        <div>
          <h2 className="text-xl font-bold text-white mb-3">📚 Library System</h2>
          <p className="text-sm">
            Manage, borrow, and track your favorite books with ease.
            A simple library management solution built with Next.js & TypeScript.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-white transition">Home</Link></li>
            <li><Link href="/books" className="hover:text-white transition">All Books</Link></li>
            <li><Link href="/books/add" className="hover:text-white transition">Add Books</Link></li>
            <li><Link href="/my-books" className="hover:text-white transition">My Posted Books</Link></li>
            <li><Link href="/borrowed" className="hover:text-white transition">Borrow Books</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">Contact Us</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Contact</h3>
          <p>Email: <a href="mailto:library@example.com" className="hover:text-white">library@example.com</a></p>
          <p>Phone: +880 1234 567890</p>
          <p>Location: Dhaka, Bangladesh</p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-3">
            <a href="#" aria-label="Facebook" className="hover:text-white">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12.07C22 6.48 17.52 2 12 2S2 6.48..."></path>
              </svg>
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-white">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.46 6c-.77.35-1.6.58..."></path>
              </svg>
            </a>
            <a href="#" aria-label="LinkedIn" className="hover:text-white">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14C2.24 0 0 2.24..."></path>
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Library Management System. All rights reserved.
      </div>
    </footer>
  );
}
