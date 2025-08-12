import React from 'react'
import Link from 'next/link';

const Blog = () => {
  return (
    <div>
      <div className="hero p-20 bg-gray-100">
        <h1 className='text-4xl font-bold m-4 text-center'>Blog</h1>
        <p className='text-center m-4'>Welcome to our blog! Stay tuned for updates.</p>
      </div>
      <div className="blogs p-4 grid grid-cols-3 gap-4 ">
          <div className="blogitem  mb-4 p-4 border border-gray-300 rounded">
            <img src="/path/to/image.jpg" alt="Image" />
            <Link href="/blog/blog-title">
              <h1 className='text-xl font-bold mb-2'>Blog Title</h1>
            </Link>
            <p className='text-gray-700'>This is a blog item.</p>
          </div>
          <div className="blogitem  mb-4 p-4 border border-gray-300 rounded">
            <img src="/path/to/image.jpg" alt="Image" />
            <Link href="/blog/blog-title">
              <h1 className='text-xl font-bold mb-2'>Blog Title</h1>
            </Link>
            <p className='text-gray-700'>This is a blog item.</p>
          </div>
          <div className="blogitem  mb-4 p-4 border border-gray-300 rounded">
            
            <Link href="/blog/blog-title">
              <h1 className='text-xl font-bold mb-2'>Blog Title</h1>
            </Link>
            <p className='text-gray-700'>This is a blog item.</p>
          </div>
        </div>
    </div>
  )
}

export default Blog
