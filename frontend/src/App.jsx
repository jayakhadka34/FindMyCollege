

import { Routes, Route, Navigate } from "react-router-dom";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import HomePage from "./pages/HomePage";
import CoursesPage from "./pages/CoursesPage";
import AdminDashboard from "./pages/AdminDashboard";
import AdminRoute from "./components/AdminRoute";
import Checkout from "./pages/Checkout";
import CartPage from "./pages/CartPage";
import Footer from "./components/Footer";
import ChatWidget from "./components/ChatWidget";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <Routes>
        {/* Real home page */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <HomePage />
            </>
          }
        />

        {/* Redirect old /home to / */}
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="/courses" element={<CoursesPage />} />

        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
        <Route path="/cart" element={<CartPage />} />
<Route path="/checkout" element={<Checkout />} />


        {/* Optional: 404 */}
        {/* <Route path="*" element={<Navigate to="/" replace />} /> */}
      </Routes>
       <ChatWidget />
      <Footer/>
    </div>
  );
}

export default App;

