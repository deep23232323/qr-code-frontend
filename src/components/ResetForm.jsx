import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

import AuthHeader from './AuthHeader';
import FormInput from './FormInput';
import SocialLogin from './SocialLogin';
import ResetHeader from './ResetHeader';

function ResetForm() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(1); // Step 1: Send code, Step 2: Reset password

  const [formData, setFormData] = useState({
    email: '',
    code: '',
    password: ''
  });

  const [validation, setValidation] = useState({
    email: false,
    password: false,
    code: false
  });

  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrorMsg('');
    setSuccessMsg('');

    const newValidation = { ...validation };

    switch (field) {
      case 'email':
        newValidation.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        break;
      case 'password':
        newValidation.password = value.length >= 6;
        break;
      case 'code':
        newValidation.code = /^\d{6}$/.test(value); // 6-digit OTP
        break;
    }

    setValidation(newValidation);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setLoading(true);

    try {
      if (step === 1) {
        // Step 1: Request reset code
        const response = await axios.post('https://qr-code-backend-b5c4.onrender.com/auth/request-reset', {
          email: formData.email
        });

        setSuccessMsg(response.data.message || "Reset code sent to your email");
        setStep(2); // Move to step 2
      } else {
        // Step 2: Submit code and new password
        const response = await axios.post('https://qr-code-backend-b5c4.onrender.com/auth/user/reset-password', {
          email: formData.email,
          code: formData.code,
          newPassword: formData.password
          
        });

        setSuccessMsg(response.data.message || "Password updated successfully");
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      }
    } catch (err) {
      const message = err.response?.data?.message || "Something went wrong";
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <ResetHeader />

      <form onSubmit={handleSubmit} className="space-y-4 max-w-sm">
        {/* Email */}
        <FormInput
          icon={Mail}
          type="email"
          placeholder="your@email.com"
          value={formData.email}
          onChange={(e) => handleInputChange('email', e.target.value)}
          isValid={validation.email}
          disabled={step === 2} // disable after step 1
        />

        {/* Step 2 Inputs */}
        {step === 2 && (
          <>
            {/* OTP Code */}
            <FormInput
              icon={Shield}
              type="text"
              placeholder="Enter 6-digit code"
              value={formData.code}
              onChange={(e) => handleInputChange('code', e.target.value)}
              isValid={validation.code}
            />

            {/* New Password */}
            <FormInput
              icon={Lock}
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              showToggle={true}
              onToggle={() => setShowPassword(!showPassword)}
              ToggleIcon={showPassword ? EyeOff : Eye}
              isValid={validation.password}
            />
          </>
        )}

        {/* Error Message */}
        {errorMsg && (
          <div className="text-red-600 text-sm font-medium">{errorMsg}</div>
        )}

        {/* Success Message */}
        {successMsg && (
          <div className="text-green-600 text-sm font-medium">{successMsg}</div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-medium hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 flex items-center justify-center gap-2 group text-sm"
          disabled={loading}
        >
          {step === 1 ? 'Send Reset Code' : 'Update Password'}
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </form>
    </>
  );
}

export default ResetForm;
