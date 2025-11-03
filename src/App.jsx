import { Routes, Route, Navigate } from "react-router-dom"
import Navbar from "./components/Navbar"
import LandingPage from "./pages/LandingPage"
import SignupPage from "./pages/SignupPage"
import LoginPage from "./pages/LoginPage"
import { ToastContainer } from "react-toastify"
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react"
import ProtectRoute from "./components/ProtectRoute"
import { verifyThunk } from "./app/features/auth/authSlice"

export default function App() {

  const { summaries } = useSelector(state => state.summarizer)
  const { authUser } = useSelector(state => state.auth)
  const dispatch = useDispatch()

  useEffect(() => {
    console.log(summaries)
  }, [summaries])

  useEffect(() => {
    console.log(authUser)
  }, [authUser])

  useEffect(() => {
    dispatch(verifyThunk())
  }, [dispatch])

  return (
    <div className='min-h-screen relative flex flex-col justify-center'>
      <ToastContainer />
      <Navbar />
      <Routes>
        <Route index element={
          <ProtectRoute>
            <LandingPage />
          </ProtectRoute>
        } />
        <Route path="/signup" element={
          authUser
            ? <Navigate to={"/"} />
            : <SignupPage />
        } />
        <Route path="/login" element={
          authUser
            ? <Navigate to={"/"} />
            : <LoginPage />
        } />
      </Routes>
    </div >
  )
}