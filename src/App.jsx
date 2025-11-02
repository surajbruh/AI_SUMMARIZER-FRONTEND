import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import LandingPage from "./pages/LandingPage"
import SignupPage from "./pages/SignupPage"
import LoginPage from "./pages/LoginPage"
import { ToastContainer } from "react-toastify"

export default function App() {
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