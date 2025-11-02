import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import LandingPage from "./pages/LandingPage"
import SignupPage from "./pages/SignupPage"
import LoginPage from "./pages/LoginPage"
import { ToastContainer } from "react-toastify"
import { useSelector } from "react-redux";
import { useEffect } from "react"

export default function App() {

  const { summaries } = useSelector(state => state.summarizer)

  useEffect(() => {
    console.log(summaries)
  }, [summaries])

  return (
    <div className='min-h-screen flex flex-col justify-center'>
      <ToastContainer />
      <Navbar />
      <Routes>
        <Route index element={<LandingPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </div >
  )
}