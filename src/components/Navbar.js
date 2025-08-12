import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <div>
      <nav className="bg-gray-800 text-white p-4">
        <ul className='flex justify-center'>
          <li className='inline-block mr-4'><Link href="/">Home</Link></li>
          <li className='inline-block mr-4'><Link href="/blog">Blog</Link></li>
          <li className='inline-block mr-4'><Link href="/about">About</Link></li>
          <li className='inline-block mr-4'><Link href="/contact">Contact</Link></li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
