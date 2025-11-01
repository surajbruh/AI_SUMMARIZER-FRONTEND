import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <nav className='bg-white shadow-md md:fixed top-0 w-full z-50'>
            <div className='flex justify-between items-center px-6 md:px-10 py-3'>
                <h1 className='uppercase font-bold text-lg md:text-xl'>Summarizer</h1>
                <ul className='hidden md:flex uppercase font-semibold gap-8 items-center'>
                    <Link to={"/"} className='hover:text-blue-600 transition'>Home</Link>
                    <Link to={"/signup"} className='hover:text-blue-600 transition'>Signup</Link>
                    <Link to={"/login"} className='hover:text-blue-600 transition'>Login</Link>
                </ul>
                <button
                    className='md:hidden p-2 rounded hover:bg-gray-100'
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
            {/* dropdown */}
            {isOpen && (
                <div className='md:hidden bg-white border-t border-gray-200'>
                    <ul className='flex flex-col text-center py-3 space-y-3 uppercase font-semibold'>
                        <Link
                            to={"/"}
                            className='hover:text-blue-600 transition'
                            onClick={() => setIsOpen(false)}
                        >
                            Home
                        </Link>
                        <Link
                            to={"/signup"}
                            className='hover:text-blue-600 transition'
                            onClick={() => setIsOpen(false)}
                        >
                            Signup
                        </Link>
                        <Link
                            to={"/login"}
                            className='hover:text-blue-600 transition'
                            onClick={() => setIsOpen(false)}
                        >
                            Login
                        </Link>
                    </ul>
                </div>
            )}
        </nav>
    )
}

export default Navbar
