import React from 'react';
import blogs from '../data/blogs';
import Link from 'next/link';

function Blogs() {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">
          Our Blogs
        </h1>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-200"
            >
              <span className="inline-block mb-3 px-3 py-1 text-sm font-medium text-blue-600 bg-blue-100 rounded-full">
                {blog.category}
              </span>

              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                {blog.title}
              </h2>

              <p className="text-gray-600 text-sm mb-1">
                <span className="font-medium">Author:</span> {blog.author}
              </p>

              <p className="text-gray-500 text-sm mb-4">
                <span className="font-medium">Published:</span> {blog.date}
              </p>

              <Link href={`/blogs/${blog.id}`}>
                <button className="mt-auto inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Read More
                </button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Blogs;
