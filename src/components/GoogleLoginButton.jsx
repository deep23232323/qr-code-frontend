import React from "react";
import { FaGoogle } from "react-icons/fa";
const Login = () => {
  const handleGoogleLogin = () => {
    window.open("https://qr-code-backend-b5c4.onrender.com/api/auth/google", "_self");
  };

  return (
      <div className="w-full flex justify-center items-center bg-white py-6">
      <button
        type="button"
        onClick={handleGoogleLogin}
        className="flex items-center gap-2 px-6 py-3 bg-red-500 text-white rounded-lg shadow-md hover:bg-red-600 transition-all duration-300"
      >
        <FaGoogle className="text-lg" />
        <span className="font-semibold">Login with Google</span>
      </button>
    </div>
  );
};

export default Login;
