import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

function AuthHeader({ isSignUp }) {
  return (
    <div className="mb-0">
      <div className="flex items-center gap-3 mb-1">
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={18} className="text-gray-600 mt-5" />
        </button>
        <span className="text-gray-600 text-sm pt-5">
          {isSignUp ? 'Already member?' : 'New here?'}
        </span>
        <Link 
          to={isSignUp ? '/login' : '/signup'}
          className="text-indigo-600 pt-5 hover:text-indigo-700 font-medium transition-colors text-sm"
        >
          {isSignUp ? 'Sign in' : 'Sign up'}
        </Link>
      </div>
      
      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        {isSignUp ? 'Sign Up' : 'Sign In'}
      </h1>
      <p className="text-gray-500 text-sm">
        {isSignUp ? 'Secure Your Communications with Easymail' : 'Welcome back to Easymail'}
      </p>
    </div>
  );
}

export default AuthHeader;