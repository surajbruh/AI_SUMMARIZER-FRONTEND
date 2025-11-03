import { useSelector, useDispatch } from "react-redux"
import { Navigate } from "react-router-dom"

const ProtectRoute = ({ children }) => {

    const { authUser, loading } = useSelector(state => state.auth)
    if (loading.isAuthenticating) {
        return (
            <div className="h-screen flex justify-center items-center text-xl">
                Checking authentication...
            </div >
        )
    }
    
    return authUser ? children : <Navigate to={"login"} />
}

export default ProtectRoute
