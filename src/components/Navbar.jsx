import React, { useState } from 'react'
import { Menu, X, List, LogOut, Loader2 } from 'lucide-react'
import { useDispatch, useSelector } from "react-redux";
import { Link } from 'react-router-dom'
import { setShowSummaries } from '../app/features/summarizer/summarizerSlice';
import { logoutThunk } from '../app/features/auth/authSlice';
import { successToast, errorToast } from '../utils/toastNotification';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)

    const { authUser, loading } = useSelector(state => state.auth)
    const dispatch = useDispatch()

    const handleLogout = async () => {
        const resultAction = await dispatch(logoutThunk())

        if (logoutThunk.fulfilled.match(resultAction)) {
            successToast("Logout successfully")
            return
        }

        if (logoutThunk.rejected.match(resultAction)) {
            const message = resultAction.payload?.message || resultAction.payload?.errors?.[0] || "Unable to logout"
            errorToast(message)
        }
    }

    return (
        <nav className='bg-white shadow-md md:fixed top-0 w-full h-max z-50'>
            <div className='flex justify-between items-center px-6 md:px-10 py-3'>
                <h1 className='uppercase font-bold text-lg md:text-xl'>Summarizer</h1>
                <ul className='hidden md:flex uppercase font-semibold gap-8 items-center'>
                    {
                        !authUser ?
                            <>
                                <Link to={"/"} className='hover:text-blue-600 transition'>Home</Link>
                                <Link to={"/signup"} className='hover:text-blue-600 transition'>Signup</Link>
                                <Link to={"/login"} className='hover:text-blue-600 transition'>Login</Link>
                            </>
                            :
                            <>
                                <button
                                    onClick={() => dispatch(setShowSummaries(true))}
                                    className='uppercase'>
                                    <div className='flex gap-2 items-center justify-center'>
                                        <List />
                                        <span>summaries</span>
                                    </div>
                                </button>
                                <button
                                    disabled={loading.isLoggingOut}
                                    onClick={handleLogout}
                                    className='uppercase'>
                                    {
                                        loading.isLoggingOut
                                            ? <Loader2 className='mx-auto animate-spin' />
                                            :
                                            <div className='flex gap-2 items-center justify-center'>
                                                <LogOut />
                                                <span>logout</span>
                                            </div>
                                    }
                                </button>
                            </>
                    }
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
                <div className='md:hidden absolute w-full bg-white border-t border-gray-200'>
                    <ul className='flex flex-col text-center py-3 space-y-3 uppercase font-semibold'>
                        {
                            !authUser ?
                                <>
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
                                </>
                                :
                                <>
                                    <button
                                        onClick={() => dispatch(setShowSummaries(true))}
                                        className='uppercase'>
                                        <div className='flex gap-2 items-center justify-center'>
                                            <List />
                                            <span>summaries</span>
                                        </div>
                                    </button>
                                    <button
                                        disabled={loading.isLoggingOut}
                                        onClick={handleLogout}
                                        className='uppercase'>
                                        {
                                            loading.isLoggingOut
                                                ? <Loader2 className='mx-auto animate-spin' />
                                                :
                                                <div className='flex gap-2 items-center justify-center'>
                                                    <LogOut />
                                                    <span>logout</span>
                                                </div>
                                        }
                                    </button>
                                </>
                        }
                    </ul>
                </div>
            )}
        </nav>
    )
}

export default Navbar
