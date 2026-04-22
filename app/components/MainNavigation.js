import Link from 'next/link';
import React from 'react';

function MainNavigation() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b bg-white">
      <h1 className="text-xl font-bold">MyBlog</h1>

      <div className="flex gap-6">
        <Link
          href="/"
          className="text-gray-700 hover:text-blue-600 font-medium"
        >
          Home
        </Link>
        <Link
          href="/blogs"
          className="text-gray-700 hover:text-blue-600 font-medium"
        >
          Blogs
        </Link>
      </div>
    </nav>
  );
}

export default MainNavigation;
