// import Link from "next/link";
// import Image from "next/image";

// export default function Banner() {
//   return (
//     <section className="bg-gray-100 dark:bg-gray-900 py-16">
//       <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10">
        
//         {/* Left Content */}
//         <div className="flex-1 text-center md:text-left">
//           <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight">
//             Welcome to the <span className="text-indigo-600">Library Management System</span>
//           </h1>
//           <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
//             Discover, manage, and borrow books effortlessly. 
//             Organize your library and enjoy seamless book tracking with Next.js & TypeScript.
//           </p>

//           {/* CTA Buttons */}
//           <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-4">
//             <Link
//               href="/books"
//               className="bg-indigo-600 text-white px-6 py-3 rounded-md shadow-md hover:bg-indigo-700 transition"
//             >
//               Browse Books
//             </Link>
//             <Link
//               href="/books/add"
//               className="bg-gray-800 text-white px-6 py-3 rounded-md shadow-md hover:bg-gray-700 transition"
//             >
//               Add a Book
//             </Link>
//           </div>
//         </div>

//         {/* Right Content (Image) */}
//         <div className="flex-1 flex justify-center md:justify-end">
//           <Image
//             src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=700&q=80"
//             alt="Library illustration"
//             width={500}
//             height={400}
//             className="rounded-lg shadow-lg"
//             priority
//           />
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import Link from "next/link";
import Image from "next/image";

export default function Banner() {
  return (
    <section className="relative min-h-[90vh] bg-gray-900 text-white flex items-center">
      <div className="absolute inset-0">
        <Image
          src="/library1.jpg" // Place your image in public/library1.jpg
          alt="Library Books"
          fill
          className="object-cover w-full h-full"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col lg:flex-row-reverse items-center gap-10">
        
        {/* Right side - Banner Image (decorative) */}
        <div className="w-full lg:w-1/2 hidden lg:block">
          <div className="rounded-2xl overflow-hidden shadow-2xl hover:scale-105 transition-transform duration-500">
            <Image
              src="/library2.jpg" // optional second image
              alt="Library Illustration"
              width={500}
              height={400}
              className="object-cover w-full h-full"
            />
          </div>
        </div>

        {/* Left side - Text */}
        <div className="text-center lg:text-left lg:w-1/2 space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Discover & Borrow <span className="text-indigo-400">Books</span> Easily 📚
          </h1>
          <p className="text-lg md:text-xl text-gray-200">
            Manage, browse, and borrow books from your library with ease. Keep track
            of your collections and enjoy a seamless reading experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link
              href="/books"
              className="bg-indigo-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-indigo-700 transition"
            >
              Browse Books
            </Link>
            <Link
              href="/books/add"
              className="border border-white text-white px-6 py-3 rounded-lg hover:bg-white hover:text-indigo-600 transition"
            >
              Add a Book
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}


