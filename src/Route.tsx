import { Routes, Route } from "react-router"
import LoginPage from "./pages/login"
import SignupPage from "./pages/signup"
import Page from "./pages/dashboard"

function Router() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage/>} />
      <Route path="/Signup" element={<SignupPage/>} />
      <Route path="/dashboard" element={<Page/>} />
    </Routes>    
  )
}

export default Router
