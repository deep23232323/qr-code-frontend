import React from 'react';

function PasswordValidation({ password }) {
  const validations = [
    {
      text: "Least 8 characters",
      isValid: password.length >= 8
    },
    {
      text: "Least one number (0-9) or a symbol",
      isValid: /[0-9]/.test(password)
    },
    {
      text: "Lowercase (a-z) and uppercase (A-Z)",
      isValid: /[a-z]/.test(password) && /[A-Z]/.test(password)
    }
  ];

  return (
    <div className="mt-2 space-y-1 text-xs">
      {validations.map((validation, index) => (
        <div key={index} className="flex items-center gap-2">
          <div className={`w-1.5 h-1.5 rounded-full ${validation.isValid ? 'bg-green-500' : 'bg-gray-300'}`} />
          <span className={validation.isValid ? 'text-green-600' : 'text-gray-400'}>
            {validation.text}
          </span>
        </div>
      ))}
    </div>
  );
}

export default PasswordValidation;