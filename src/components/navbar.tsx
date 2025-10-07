// "use client";

// import { useState } from "react";
// import Link from "next/link";

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <nav className="bg-gray-900 text-white shadow-lg">
//       <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        
//         {/* Logo */}
//         <Link href="/" className="text-xl font-bold tracking-wide">
//           📚 Library
//         </Link>

//         {/* Desktop Menu */}
//         <div className="hidden md:flex gap-6 items-center">
//           <Link href="/" className="hover:text-gray-300 transition">Home</Link>
//           <Link href="/contact" className="hover:text-gray-300 transition">Contact Us</Link>
//           <Link href="/books/add" className="hover:text-gray-300 transition">Add Books</Link>
//           <Link href="/books" className="hover:text-gray-300 transition">All Books</Link>
//           <Link href="/my-books" className="hover:text-gray-300 transition">My Posted Books</Link>
//           <Link href="/borrowed" className="hover:text-gray-300 transition">Borrow Books</Link>

//           {/* Auth Buttons */}
//           <div className="flex gap-3 ml-6">
//             <Link
//               href="/login"
//               className="bg-indigo-600 px-4 py-2 rounded-md hover:bg-indigo-700 transition"
//             >
//               Login
//             </Link>
//             <Link
//               href="/register"
//               className="bg-gray-700 px-4 py-2 rounded-md hover:bg-gray-600 transition"
//             >
//               Register
//             </Link>
//           </div>
//         </div>

//         {/* Mobile Hamburger */}
//         <button
//           className="md:hidden"
//           onClick={() => setIsOpen(!isOpen)}
//           aria-label="Toggle menu"
//         >
//           {isOpen ? (
//             // Close (X) icon
//             <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none"
//               viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//               <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
//             </svg>
//           ) : (
//             // Hamburger icon
//             <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none"
//               viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//               <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
//             </svg>
//           )}
//         </button>
//       </div>

//       {/* Mobile Dropdown Menu */}
//       {isOpen && (
//         <div className="md:hidden bg-gray-800 px-6 py-4 space-y-3">
//           <Link href="/" className="block hover:text-gray-300">Home</Link>
//           <Link href="/contact" className="block hover:text-gray-300">Contact Us</Link>
//           <Link href="/books/add" className="block hover:text-gray-300">Add Books</Link>
//           <Link href="/books" className="block hover:text-gray-300">All Books</Link>
//           <Link href="/my-books" className="block hover:text-gray-300">My Posted Books</Link>
//           <Link href="/borrowed" className="block hover:text-gray-300">Borrow Books</Link>

//           {/* Auth Buttons */}
//           <div className="flex flex-col gap-3 pt-3">
//             <Link
//               href="/login"
//               className="bg-indigo-600 w-full text-center px-4 py-2 rounded-md hover:bg-indigo-700 transition"
//             >
//               Login
//             </Link>
//             <Link
//               href="/register"
//               className="bg-gray-700 w-full text-center px-4 py-2 rounded-md hover:bg-gray-600 transition"
//             >
//               Register
//             </Link>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// }

"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="text-xl font-bold tracking-wide">
          📚 Library
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 items-center">
          <Link href="/" className="hover:text-gray-300 transition">Home</Link>
          <Link href="/contact" className="hover:text-gray-300 transition">Contact Us</Link>
          <Link href="/books/add" className="hover:text-gray-300 transition">Add Books</Link>
          <Link href="/books" className="hover:text-gray-300 transition">All Books</Link>
          <Link href="/my-books" className="hover:text-gray-300 transition">My Posted Books</Link>
          <Link href="/borrowed" className="hover:text-gray-300 transition">Borrow Books</Link>

          {/* Auth Buttons */}
          <div className="flex gap-3 ml-6">
            <Link
              href="/login"
              className="bg-indigo-600 px-4 py-2 rounded-md hover:bg-indigo-700 transition"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="bg-gray-700 px-4 py-2 rounded-md hover:bg-gray-600 transition"
            >
              Register
            </Link>
          </div>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? (
            // Close (X) icon
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none"
              viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            // Hamburger icon
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none"
              viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-800 px-6 py-4 space-y-3">
          <Link href="/" className="block hover:text-gray-300">Home</Link>
          <Link href="/contact" className="block hover:text-gray-300">Contact Us</Link>
          <Link href="/books/add" className="block hover:text-gray-300">Add Books</Link>
          <Link href="/books" className="block hover:text-gray-300">All Books</Link>
          <Link href="/my-books" className="block hover:text-gray-300">My Posted Books</Link>
          <Link href="/borrowed" className="block hover:text-gray-300">Borrow Books</Link>

          {/* Auth Buttons */}
          <div className="flex flex-col gap-3 pt-3">
            <Link
              href="/login"
              className="bg-indigo-600 w-full text-center px-4 py-2 rounded-md hover:bg-indigo-700 transition"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="bg-gray-700 w-full text-center px-4 py-2 rounded-md hover:bg-gray-600 transition"
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
