"use client"
import React, { useState } from 'react'
import Link from 'next/link'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className='h-16 flex items-center justify-between bg-purple-700 text-white px-6 md:px-10 relative'>
      
      {/* Logo */}
      <div className="logo font-bold text-2xl">
        <Link href="/">BitLinks</Link>
      </div>

      {/* Desktop Menu */}
      <ul className='hidden md:flex items-center gap-6'>
        <Link href="/"><li>Home</li></Link>
        <Link href="/about"><li>About</li></Link>
        <Link href="/shorten"><li>Shorten</li></Link>
        <Link href="/contact"><li>Contact Us</li></Link>

        <li className='flex gap-3'>
          <Link href="/shorten">
            <button className='bg-purple-500 shadow-lg rounded-lg font-bold px-4 py-1 hover:bg-purple-600'>
              Try Now
            </button>
          </Link>

          <Link href="https://github.com/">
            <button className='bg-purple-400 shadow-lg rounded-lg font-bold px-4 py-1 hover:bg-purple-600'>
              GitHub
            </button>
          </Link>
        </li>
      </ul>

      {/* Mobile 3 Dot Menu Button */}
      <button
        className="md:hidden text-3xl"
        onClick={() => setIsOpen(!isOpen)}
      >
        ⋮
      </button>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className='absolute top-16 right-4 bg-purple-600 rounded-xl shadow-lg p-4 w-48 md:hidden'>
          <ul className='flex flex-col gap-4'>
            <Link href="/" onClick={() => setIsOpen(false)}><li>Home</li></Link>
            <Link href="/about" onClick={() => setIsOpen(false)}><li>About</li></Link>
            <Link href="/shorten" onClick={() => setIsOpen(false)}><li>Shorten</li></Link>
            <Link href="/contact" onClick={() => setIsOpen(false)}><li>Contact Us</li></Link>

            <Link href="/shorten" onClick={() => setIsOpen(false)}>
              <button className='bg-purple-500 rounded-lg font-bold px-3 py-1 w-full'>
                Try Now
              </button>
            </Link>

            <Link href="https://github.com/">
              <button className='bg-purple-400 rounded-lg font-bold px-3 py-1 w-full'>
                GitHub
              </button>
            </Link>
          </ul>
        </div>
      )}

    </nav>
  )
}

export default Navbar
