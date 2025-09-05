import React from 'react';

function LanguageSelector() {
  return (
    <div className="mt-8 flex items-center gap-2">
      <div className="w-5 h-3 bg-red-500 rounded-sm flex items-center justify-center">
        <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
      </div>
      <span className="text-gray-600 font-medium text-sm">ENG</span>
      <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  );
}

export default LanguageSelector;