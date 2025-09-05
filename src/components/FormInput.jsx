import React from 'react';

function FormInput({ 
  icon: Icon, 
  type = "text", 
  placeholder, 
  value, 
  onChange, 
  isValid = false,
  showToggle = false,
  onToggle,
  showValue = false,
  ToggleIcon
}) {
  return (
    <div className="relative">
      <div className="flex items-center gap-3 p-2 border border-gray-200 rounded-xl focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100 transition-all">
        <Icon size={18} className="text-gray-400" />
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="flex-1 outline-none text-gray-900 placeholder-gray-400 text-sm"
        />
        {showToggle && ToggleIcon && (
          <button
            type="button"
            onClick={onToggle}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <ToggleIcon size={18} />
          </button>
        )}
        {isValid && (
          <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
            <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}

export default FormInput;