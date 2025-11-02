import { useState } from "react";
import { Link } from "react-router-dom";
import { UserRound, Key, Eye, EyeClosed, Loader2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { loginThunk } from "../app/features/auth/authSlice";
import { errorToast, successToast } from "../utils/toastNotification";

const LoginPage = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false)

    const { loading } = useSelector(state => state.auth)
    const dispatch = useDispatch()

    const handleLogin = async (e) => {
        e.preventDefault()
        const payload = {
            username,
            password
        }
        console.log(payload)

        const resultAction = await dispatch(loginThunk(payload))
        console.log(resultAction)
        if (loginThunk.rejected.match(resultAction)) {
            const { errors } = resultAction.payload
            if (errors) {
                for (const key in errors) {
                    const message = errors[key]
                    errorToast(message)
                }
                return
            }
            return errorToast(resultAction.payload?.message)
        }
        successToast("User logged in successfully")
    }

    return (
        <>
            <div
                className="my-auto flex items-center justify-center px-4">
                <div className="w-full max-w-md rounded-xl shadow-md p-6">
                    {/* Header */}
                    <h1 className="uppercase font-semibold text-3xl text-center mb-6">
                        Login
                    </h1>
                    {/* Form */}
                    <form onSubmit={handleLogin} className="space-y-4">
                        {/* Username */}
                        <div className="flex gap-2 items-center px-2 py-1 border rounded-lg focus-within:ring-2 focus-within:ring-green-500">
                            <UserRound className="text-inherit" />
                            <input
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full outline-none px-2 py-1 bg-transparent placeholder:italic placeholder:uppercase text-sm sm:text-base"
                                placeholder="enter your username"
                                type="text"
                                required
                            />
                        </div>

                        {/* Password */}
                        <div className="flex gap-2 items-center px-2 py-1 border rounded-lg focus-within:ring-2 focus-within:ring-green-500">
                            <Key className="text-inherit" />
                            <input
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full outline-none px-2 py-1 bg-transparent placeholder:italic placeholder:uppercase text-sm sm:text-base"
                                placeholder="enter your password"
                                type={showPassword ? "text" : "password"}
                                required
                            />
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.preventDefault()
                                    setShowPassword(!showPassword)
                                }}>
                                {showPassword ? <Eye className="text-inherit" /> : <EyeClosed className="text-inherit" />}
                            </button>
                        </div>

                        {/* Button */}
                        <button
                            disabled={loading.isLogging}
                            type="submit"
                            className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition text-sm sm:text-base font-bold uppercase"
                        >
                            {
                                loading.isLogging ?
                                    <Loader2 className="mx-auto animate-spin font-bold" />
                                    :
                                    <span>Login</span>
                            }
                        </button>
                    </form>

                    {/* Footer */}
                    <p className="mt-6 text-center text-sm opacity-80">
                        Don’t have an account?{" "}
                        <Link
                            to="/signup"
                            className="text-green-500 hover:underline font-medium"
                        >
                            Sign Up
                        </Link>
                    </p>
                </div>
            </div>
        </>
    );
}

export default LoginPage;