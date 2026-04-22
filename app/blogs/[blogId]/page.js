import blogs from '@/app/data/blogs';
import Link from 'next/link';
import React from 'react';

export function generateStaticParams() {
  return blogs.map((post) => ({
    blogId: post.id.toString(),
  }));
}

const Blog = async ({params}) => {
  const {blogId} = await params;
  const blogIdNumber = Number(blogId);
  const blog = blogs.find((item) => item.id === blogIdNumber);

  if (!blog) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <p className="text-sm text-gray-500 mb-2">404 error</p>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Blog not found
        </h1>
        <Link
          href="/blogs"
          className="text-blue-600 font-medium hover:underline"
        >
          ← Back to Blogs
        </Link>
      </div>
    );
  }

  const formattedDate = new Date(blog.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      <Link
        href="/blogs"
        className="inline-block text-sm text-blue-600 hover:underline mb-6"
      >
        ← Back to Blogs
      </Link>

      <article>
        <p className="text-sm font-medium text-gray-500 mb-3">
          {blog.category}
        </p>

        <h1 className="text-4xl font-bold text-gray-900 mb-4">{blog.title}</h1>

        <div className="flex items-center gap-2 text-sm text-gray-600 border-b pb-6 mb-6">
          <span>By {blog.author}</span>
          <span>•</span>
          <span>{formattedDate}</span>
        </div>

        {/* No hardcoded content — only real data */}
        <p className="text-gray-500 italic">
          No additional content available for this blog.
        </p>
      </article>
    </main>
  );
};

export default Blog;
