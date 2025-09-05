import React from 'react';
import FloatingElements from './FloatingElements';

function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(1deg); }
        }
        
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.3); }
          50% { box-shadow: 0 0 30px rgba(99, 102, 241, 0.5); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
      `}</style>

      {/* Main Container - 70% of screen width */}
      <div className="w-full max-w-6xl h-[600px] bg-white rounded-3xl shadow-2xl overflow-hidden flex">
        
        {/* Left Side - Form */}
        <div className="flex-1 flex flex-col justify-center px-8 md:px-12 relative z-10">
          {children}
        </div>

        {/* Right Side - Curved Background with Floating Elements */}
        <div className="hidden sm:block flex-1 relative overflow-hidden">
          {/* Curved Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600">
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 400 600"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M0 0C120 80 160 160 120 300C80 440 160 520 0 600V0Z"
                fill="url(#gradient)"
                fillOpacity="0.3"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#3B82F6" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Floating Elements */}
          <FloatingElements />

          {/* Decorative Elements */}
          <div className="absolute top-20 md:top-24 left-1/2 w-1 h-1 md:w-1.5 md:h-1.5 bg-white rounded-full opacity-60 animate-pulse"></div>
          <div className="absolute bottom-1/3 left-1/3 w-0.5 h-0.5 md:w-1 md:h-1 bg-white rounded-full opacity-40 animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 right-1/4 w-1 h-1 md:w-2 md:h-2 bg-white rounded-full opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        {/* Mobile Right Side Overlay - Only for very small screens */}
        <div className="sm:hidden absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600 opacity-5 pointer-events-none rounded-3xl"></div>
      </div>
    </div>
  );
}

export default AuthLayout;