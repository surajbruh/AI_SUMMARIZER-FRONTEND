import React, { useEffect, useState } from 'react'
import { Navigate } from "react-router-dom";
import { useDispatch } from 'react-redux';
import { verifyThunk } from '../app/features/auth/authSlice';
import { errorToast } from '../utils/toastNotification';

const ProtectRoute = ({ children }) => {

    const [authenticated, setAuthenticated] = useState(null)
    const dispatch = useDispatch()

    const handleAuthentication = async () => {
        const resultAction = await dispatch(verifyThunk())

        if (verifyThunk.fulfilled.match(resultAction)) {
            setAuthenticated(true)
            return
        }

        if (verifyThunk.rejected.match(resultAction)) {
            const message = resultAction.payload?.message || resultAction.payload?.errors?.[0] || "Unable to authenticate user"
            errorToast(message)

            setAuthenticated(false)
        }
    }

    useEffect(() => {
        handleAuthentication()
    }, [])

    if (authenticated === null) {
        return (
            <div className="h-screen flex justify-center items-center text-xl">
                Checking authentication...
            </div>
        )
    }

    return authenticated ? children : <Navigate to={"/login"} />
}

export default ProtectRoute
