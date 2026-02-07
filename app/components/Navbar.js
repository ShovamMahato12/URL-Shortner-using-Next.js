import React from 'react'
import Link from 'next/link'

const Navbar = () => {
    return (
        <nav className='h-15 flex items-center justify-between  bg-purple-700 text-white px-10'>
            <div className="logo font-bold text-2xl">
                <Link href="/">BitLinks</Link>
                </div>
            <ul className='flex justify-center items-center gap-4'>

                <Link href="/"><li>Home</li></Link>
                <Link href="/about"><li>About</li></Link>
                <Link href="/shorten"><li>Shorten</li></Link>
                <Link href="/contact"><li>Contact Us</li></Link>

                 <li className='flex gap-3'>
                <Link href="/shorten"><button className='bg-purple-500 shadow-lg rounded-lg font-bold p-3 py-1 hover:bg-purple-600 '>Try Now</button ></Link>
                <Link href="https://github.com/"><button className='bg-purple-400 shadow-lg rounded-lg font-bold p-3 py-1 hover:bg-purple-600 '>GitHub</button></Link>
                 </li>
            </ul>

            </nav>
            )
}

            export default Navbar
