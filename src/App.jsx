import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import LandingPage from "./pages/LandingPage"
import SignupPage from "./pages/SignupPage"
import LoginPage from "./pages/LoginPage"
import { ToastContainer } from "react-toastify"
import { useSelector } from "react-redux";
import { useEffect } from "react"
import SummaryList from "./components/SummaryList"

export default function App() {

  const { summaries, showSummaries } = useSelector(state => state.summarizer)

  useEffect(() => {
    console.log(summaries)
  }, [summaries])

  return (
    <div className='min-h-screen relative flex flex-col justify-center'>
      <ToastContainer />
      <Navbar />
      {showSummaries && <SummaryList />}
      <Routes>
        <Route index element={<LandingPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </div >
  )
}