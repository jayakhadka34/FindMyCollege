
// import { Loader } from "lucide-react";
// import { createContext,useState, useEffect, useContext } from "react";

// const AuthContext= createContext()

// export const AuthProvider=({children})=>{
//     const [isAuthenticated, setIsAuthenticated]= useState(
//     !!localStorage.getItem("token")
//     )


// useEffect(()=>{
//     const token= localStorage.getItem("token")
//     setIsAuthenticated(!!token)
// },[])
// const login= (token)=>{
//     localStorage.setItem("token", token)
//     setIsAuthenticated(true)
// }
// const logout=()=>{
//     localStorage.removeItem("token")
//     setIsAuthenticated(false)
// }


// return(
//     <AuthContext.Provider value={{isAuthenticated,login}}>
//         {children}
//     </AuthContext.Provider>
// )
// }
// export const useAuth=()=>useContext(AuthContext)


import { createContext, useState, useEffect, useContext } from "react";
import {jwtDecode} from "jwt-decode";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("token")
  );
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [role, setRole] = useState(null);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken) {
      try {
        const decoded = jwtDecode(storedToken);
        setIsAuthenticated(true);
        setToken(storedToken);
        setRole(decoded.role || "user");
      } catch (err) {
        console.error("Invalid token in storage", err);
        localStorage.removeItem("token");
        setIsAuthenticated(false);
        setToken(null);
        setRole(null);
      }
    }
  }, []);

  const login = (newToken) => {
    try {
      const decoded = jwtDecode(newToken);
      localStorage.setItem("token", newToken);
      setToken(newToken);
      setIsAuthenticated(true);
      setRole(decoded.role || "user");
    } catch (err) {
      console.error("Invalid token during login", err);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
    setToken(null);
    setRole(null);
  };

  const isAdmin = role === "admin";

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, token, role, isAdmin, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
