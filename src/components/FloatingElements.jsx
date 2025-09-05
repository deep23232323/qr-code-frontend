import React from 'react';
import { Mail, Instagram, Music, Search } from 'lucide-react';

const FloatingElement = ({ children, className = "", delay = 0 }) => (
  <div 
    className={`absolute bg-white rounded-2xl shadow-lg animate-float ${className}`}
    style={{ 
      animationDelay: `${delay}s`,
      animation: `float 6s ease-in-out infinite ${delay}s`
    }}
  >
    {children}
  </div>
);

function FloatingElements() {
  return (
    <>
      {/* Inbox Stats Card */}
      <FloatingElement className="top-8 md:top-12 right-6 md:right-12 p-3 md:p-4 w-40 md:w-48" delay={0}>
        <div className="flex items-center justify-between mb-2 md:mb-3">
          <span className="text-gray-500 text-xs">Inbox</span>
          <div className="w-5 h-5 md:w-6 md:h-6 bg-gray-100 rounded-full flex items-center justify-center">
            <Mail size={10} className="md:w-3 md:h-3 text-gray-600" />
          </div>
        </div>
        <div className="text-xl md:text-2xl font-bold text-gray-900 mb-2 md:mb-3">176,18</div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 md:w-6 md:h-6 bg-black rounded-full flex items-center justify-center text-white text-xs font-bold">
            4s
          </div>
          <div className="flex-1 h-1 md:h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-orange-400 to-blue-500 rounded-full animate-pulse-glow" style={{ width: '60%' }}></div>
          </div>
        </div>
      </FloatingElement>

      {/* Social Icons */}
      <FloatingElement className="top-24 md:top-80 right-12 md:right-80 p-2 md:p-3 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center" delay={1}>
        <Instagram size={16} className="md:w-5 md:h-5 text-pink-500" />
      </FloatingElement>

      <FloatingElement className="top-46 md:top-48 right-4 md:right-8 p-2 md:p-3 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center" delay={2}>
        <Music size={16} className="md:w-5 md:h-5 text-gray-700" />
      </FloatingElement>

      {/* Data Privacy Card */}
      <FloatingElement className="bottom-12 md:bottom-16 right-4 md:right-8 p-3 md:p-4 w-52 md:w-64" delay={1.5}>
        <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-orange-100 rounded-full flex items-center justify-center">
            <Search size={14} className="md:w-4 md:h-4 text-orange-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-xs md:text-sm">Your data, your rules</h3>
            <p className="text-xs text-gray-500">
              Your data belongs to you, and our encryption ensures that
            </p>
          </div>
        </div>
        <div className="space-y-2">
          <div className="h-1 md:h-1.5 bg-gray-200 rounded-full">
            <div className="h-1 md:h-1.5 bg-indigo-500 rounded-full" style={{ width: '70%' }}></div>
          </div>
          <div className="flex justify-between">
            <div className="h-0.5 bg-gray-200 rounded-full w-10 md:w-12"></div>
            <div className="h-0.5 bg-gray-200 rounded-full w-12 md:w-16"></div>
            <div className="h-0.5 bg-gray-200 rounded-full w-6 md:w-8"></div>
          </div>
        </div>
      </FloatingElement>
    </>
  );
}

export default FloatingElements;