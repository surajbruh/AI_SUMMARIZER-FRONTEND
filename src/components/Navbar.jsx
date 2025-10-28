import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <nav className='flex justify-between items-center px-8 py-2'>
            <h1 className='uppercase font-bold'>Summarizer</h1>
            <ul className='uppercase font-bold flex gap-8 items-center'>
                <Link to={"/"} >Home</Link>
                <Link to={"/signup"} >Signup</Link>
                <Link to={"/login"} >Login</Link>
            </ul>
        </nav>
    )
}

export default Navbar
