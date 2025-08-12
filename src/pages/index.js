import React from 'react';
export default function HomePage() {
  return (
    <div>
      <h1 className='text-4xl font-bold m-4 text-center'>Hunting Coder</h1>
      <div className="featured-posts">
        <h1 className='text-2xl font-bold mb-4 text-center m-4'>Featured Posts</h1>
        <div className="blogs p-4 grid grid-cols-3 gap-4">
          <div className="blogitem  mb-4 p-4 border border-gray-300 rounded">
            <h1 className='text-xl font-bold mb-2'>Blog Title</h1>
            <p className='text-gray-700'>This is a blog item.</p>
          </div>
          <div className="blogitem  mb-4 p-4 border border-gray-300 rounded">
            <h1 className='text-xl font-bold mb-2'>Blog Title</h1>
            <p className='text-gray-700'>This is a blog item.</p>
          </div>
          <div className="blogitem  mb-4 p-4 border border-gray-300 rounded">
            <h1 className='text-xl font-bold mb-2'>Blog Title</h1>
            <p className='text-gray-700'>This is a blog item.</p>
          </div>
          
        </div>
      </div>
    </div>
  )
}