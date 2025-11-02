import { useState } from "react";
import { Link } from "react-router-dom";
import { UserRound, Mail, Key, Eye, EyeClosed, Loader2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { signupThunk } from "../app/features/auth/authSlice";
import { errorToast, successToast } from "../utils/toastNotification";

const SignupPage = () => {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false)

    const { loading } = useSelector(state => state.auth)
    const dispatch = useDispatch()

    const handleSignup = async (e) => {
        e.preventDefault()

        const payload = { username, email, password }

        const resultAction = await dispatch(signupThunk(payload))

        if (signupThunk.rejected.match(resultAction)) {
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
        successToast("User signed in successfully")
    }

    return (
        <div
            className="my-auto flex items-center justify-center px-4">
            <div className="w-full max-w-md rounded-xl shadow-md p-6">
                {/* Header */}
                <h1 className="uppercase font-semibold text-3xl text-center mb-6">
                    Signup
                </h1>

                {/* Form */}
                <form onSubmit={handleSignup} className="space-y-4">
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

                    {/* Email */}
                    <div className="flex gap-2 items-center px-2 py-1 border rounded-lg focus-within:ring-2 focus-within:ring-green-500">
                        <Mail className="text-inherit" />
                        <input
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full outline-none px-2 py-1 bg-transparent placeholder:italic placeholder:uppercase text-sm sm:text-base"
                            placeholder="enter your email"
                            type="email"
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
                        disabled={loading?.isSigning}
                        type="submit"
                        className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition text-sm sm:text-base font-bold uppercase"
                    >
                        {
                            loading.isSigning ?
                                <Loader2 className="mx-auto animate-spin font-bold" />
                                :
                                <span>Sign Up</span>
                        }
                    </button>
                </form>

                {/* Footer */}
                <p className="mt-6 text-center text-sm opacity-80">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-green-500 hover:underline font-medium"
                    >
                        Login
                    </Link>
                </p>
            </div >
        </div >
    );
};

export default SignupPage;