import React, { useState,useEffect } from "react";
import styles from '../pages/dashboard.module.css'
import { AiOutlineLogin } from "react-icons/ai";
import { Link, useLocation, Outlet } from "react-router-dom";
import {
  Home,
  BookOpen,
  Users,
  Calendar,
  Brain,
  Trophy,
  MessageSquare,
  User,
  Menu,
  X,
  Bell,
  Search,
  Star,
  Settings,
} from "lucide-react";
import { useNavigate } from 'react-router-dom';

const Layout = () => {
  const navigate = useNavigate();
  // Example fetch with cookies
useEffect(() => {
  fetch("https://qr-code-backend-b5c4.onrender.com/api/user/profile", {
    method: "GET",
    credentials: "include",
  })
    .then(async (res) => {
      if (!res.ok) {
        const error = await res.json(); // <- this would throw if not JSON
        throw new Error(error.message || "Unknown error");
      }
      return res.json();
    })
    .then((data) => {
      console.log("User profile:", data);
    })
    .catch((err) => {
      console.error("Error:", err.message);
       navigate("/login"); 
    });
}, []);


  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: "Home", href: "/", icon: Home },
    { name: "Analytics", href: "/courses", icon: BookOpen },
    { name: "View History", href: "/history", icon: Users },
     { name: "Customize QR", href: "/settings", icon: Settings },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex">
      {/* Mobile sidebar overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={` h-screen fixed inset-y-0 left-0 z-50 w-80 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:relative lg:flex lg:flex-col ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between h-20 px-8 border-b border-gray-200 bg-gradient-to-r from-purple-600 to-blue-600 flex-shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <Star className="w-7 h-7 text-white" />
            </div>
            <div>
              <span className="text-2xl font-bold text-white">SmartQR</span>
              <p className="text-xs text-purple-100">Production Hub</p>
            </div>
          </div>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden p-2 rounded-lg hover:bg-white/10 text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-6 py-5 space-y-1 overflow-y-auto">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`group flex items-center px-4 py-4 text-base font-medium rounded-xl transition-all duration-200 ${
                  active
                    ? "bg-gradient-to-r from-purple-500 to-blue-600 text-white shadow-lg shadow-purple-500/25"
                    : "text-gray-700 hover:bg-gray-50 hover:text-purple-600"
                }`}
                onClick={() => setIsSidebarOpen(false)}
              >
                <Icon
                  className={`w-6 h-6 mr-4 ${
                    active
                      ? "text-white"
                      : "text-gray-400 group-hover:text-purple-500"
                  }`}
                />
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
           <div className={styles.SignLog}>
            <Link to="login"><AiOutlineLogin className={styles.login}/></Link>
          <div>
                        <Link to="login" className="hover:underline">Login/</Link>
              
                <Link to="signup" className="hover:underline">Signup</Link>
          </div>
           </div>
        </nav>
        <div></div>

        {/* Sidebar Footer */}
       
      </div>

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top header */}
        <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30 flex-shrink-0">
          <div className="flex items-center justify-between h-20 px-8">
            <div className="flex items-center space-x-6">
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden p-3 rounded-lg hover:bg-gray-100 text-gray-600"
              >
                <Menu className="w-6 h-6" />
              </button>

              {/* Search Bar */}
             
            </div>

            <div className="flex items-center space-x-6">
              {/* Notifications */}
             

              {/* XP Badge */}
              <div className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-blue-600 text-white px-4 py-2 rounded-xl text-base font-medium">
                <Star className="w-5 h-5" />
                <span></span>
              </div>

              {/* Profile */}
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center text-white text-base font-bold">
                 
                </div>
                <div className="hidden sm:block">
                  <p className="text-base font-medium text-gray-900">
                    
                  </p>
                  <p className="text-sm text-gray-500"></p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-8 overflow-auto">
          <Outlet /> {/* ✅ This renders the nested route component */}
        </main>
      </div>
    </div>
  );
};

export default Layout;
