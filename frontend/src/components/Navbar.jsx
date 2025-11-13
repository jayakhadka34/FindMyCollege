// import { Heart, Menu, ShoppingBag, UserRoundPen } from "lucide-react";

// import React from "react";
// import { useNavigate } from "react-router";

// const Navbar = () => {
//    const navigate= useNavigate()
//   const handleLogin=()=>{
//     navigate("/login")
//   }

//   return (
//     <nav className="bg-nudebrown shadow-md top-0 ">
//       <div className="container mx-auto flex items-center justify-between p-4">
//         <div>
//           <button>
//             <Menu />
//           </button>
//         </div>
//         <div className="text-center font-bold text-black text-sm md:text-2xl">
//           CLOTHIFY
//         </div>
//         <div className=" hidden md:flex items-center space-x-10">
//           <div className="relative group">
//             <UserRoundPen  onClick={handleLogin}/>
//             <span
//               className="absolute top-full mb-2 left-1/2 transform -translate-x-1/2
//                  text-black text-sm rounded px-2 py-4   opacity-0
//                  group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap"
//             >
//               Login / Register
//             </span>

//           </div>
//           <div className="relative group">
//             <ShoppingBag />
//             <span
//               className="absolute top-full mb-2 left-1/2 transform -translate-x-1/2
//                  text-black text-sm rounded px-2 py-4   opacity-0
//                  group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap"
//             >
//               MY cart
//             </span>
//           </div>
//           <div className="relative group">
//             <Heart />
//             <span
//               className="absolute top-full mb-2 left-1/2 transform -translate-x-1/2
//                  text-black text-sm rounded px-2 py-4   opacity-0
//                  group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap"
//             >
//               MY Wishlist
//             </span>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

// import React from 'react';
// import { GraduationCap, Menu, X } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';

// export default function Navbar() {
//   const navigate= useNavigate()
//   const [isOpen, setIsOpen] = React.useState(false);
//    const GetStartedButton = (
//     <button
//       className="w-full md:w-auto text-left md:text-center px-3 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
//       onClick={() => navigate("/login")}
//     >
//       Get Started
//     </button>
//   );

//   return (
//     <nav className="fixed w-full bg-white/90 backdrop-blur-sm z-50 shadow-sm">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between h-16">
//           <div className="flex items-center">
//             <GraduationCap className="h-8 w-8 text-indigo-600" />
//             <span className="ml-2 text-xl font-bold text-gray-900">FindMyCollege</span>
//           </div>

//           <div className="hidden md:flex items-center space-x-8">
//             <a href="#services" className="text-gray-700 hover:text-indigo-600">Services</a>
//             <a href="#destinations" className="text-gray-700 hover:text-indigo-600">Destinations</a>
//             <a href="#testimonials" className="text-gray-700 hover:text-indigo-600">Testimonials</a>
//             {GetStartedButton}
//           </div>

//           <div className="md:hidden flex items-center">
//             <button onClick={() => setIsOpen(!isOpen)}>
//               {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {isOpen && (
//         <div className="md:hidden">
//           <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
//             <a href="#services" className="block px-3 py-2 text-gray-700 hover:text-indigo-600">Services</a>
//             <a href="#destinations" className="block px-3 py-2 text-gray-700 hover:text-indigo-600">Destinations</a>
//             <a href="#testimonials" className="block px-3 py-2 text-gray-700 hover:text-indigo-600">Testimonials</a>
//             {/* <button className="w-full text-left px-3 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700" >
//               Get Started
//             </button> */}
//             {GetStartedButton}
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// }
import React from "react";
import { GraduationCap, Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin, logout } = useAuth();

  const [isOpen, setIsOpen] = React.useState(false);

  const LoginButton = (
    <button
      className="w-full md:w-auto text-left md:text-center px-3 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
      onClick={() => navigate("/login")}
    >
      Get Started
    </button>
  );

  const LogoutButton = (
    <button
      className="w-full md:w-auto text-left md:text-center px-3 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
      onClick={() => {
        logout();
        navigate("/login");
      }}
    >
      Logout
    </button>
  );

  return (
    <nav className="fixed w-full bg-white/90 backdrop-blur-sm z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">

          {/* Logo */}
          <div
            className="flex items-center cursor-pointer"
            onClick={() => navigate("/")} 
          >
            <GraduationCap className="h-8 w-8 text-indigo-600" />
            <span className="ml-2 text-xl font-bold text-gray-900">
              FindMyCollege
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#services"
              className="text-gray-700 hover:text-indigo-600"
            >
             Home
            </a>

            <button
              onClick={() => navigate("/courses")}
              className="text-gray-700 hover:text-indigo-600"
            >
              Courses
            </button>

            <button
              onClick={() => navigate("/cart")}
              className="text-gray-700 hover:text-indigo-600"
            >
              Cart
            </button>


            {/* Admin Link */}
            {isAdmin && (
              <button
                onClick={() => navigate("/admin")}
                className="text-gray-700 hover:text-indigo-600"
              >
                Admin Dashboard
              </button>
            )}

            {/* Auth Buttons */}
            {!isAuthenticated && LoginButton}
            {isAuthenticated && LogoutButton}
          </div>

          {/* Mobile Menu Toggle + Cart */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => {
                navigate("/cart");
              }}
              className="text-gray-700 hover:text-indigo-600 text-sm"
            >
              Cart
            </button>

            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-sm">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a
              href="#services"
              className="block px-3 py-2 text-gray-700 hover:text-indigo-600"
            >
              Services
            </a>

            {/* Courses - mobile */}
            <button
              onClick={() => {
                navigate("/courses");
                setIsOpen(false);
              }}
              className="block px-3 py-2 text-gray-700 hover:text-indigo-600"
            >
              Courses
            </button>

            <a
              href="#destinations"
              className="block px-3 py-2 text-gray-700 hover:text-indigo-600"
            >
              Destinations
            </a>

            <a
              href="#testimonials"
              className="block px-3 py-2 text-gray-700 hover:text-indigo-600"
            >
              Testimonials
            </a>

            {/* Admin Link Mobile */}
            {isAdmin && (
              <button
                onClick={() => {
                  navigate("/admin");
                  setIsOpen(false);
                }}
                className="block px-3 py-2 text-gray-700 hover:text-indigo-600"
              >
                Admin Dashboard
              </button>
            )}

            {/* Login / Logout Mobile */}
            {!isAuthenticated && (
              <button
                className="w-full text-left px-3 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                onClick={() => {
                  navigate("/login");
                  setIsOpen(false);
                }}
              >
                Get Started
              </button>
            )}

            {isAuthenticated && (
              <button
                className="w-full text-left px-3 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                onClick={() => {
                  logout();
                  navigate("/login");
                  setIsOpen(false);
                }}
              >
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
