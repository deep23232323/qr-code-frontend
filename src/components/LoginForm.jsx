import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

import AuthHeader from './AuthHeader';
import FormInput from './FormInput';
import SocialLogin from './SocialLogin';
import Login from './GoogleLoginButton';

function LoginForm() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [validation, setValidation] = useState({
    email: false,
    password: false
  });

  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));

    const newValidation = { ...validation };

    switch (field) {
      case 'email':
        newValidation.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        break;
      case 'password':
        newValidation.password = value.length >= 6;
        break;
    }

    setValidation(newValidation);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    try {
      const res = await axios.post(
        "https://qr-code-backend-b5c4.onrender.com/api/auth/user/login",
        formData,
        {
          withCredentials: true,
        }
      );

      console.log("Login successful:", res.data);
      navigate("/"); // ✅ redirect to homepage
    } catch (err) {
      if (err.response) {
        setErrorMsg(err.response.data.error || "Login failed.");
      } else {
        setErrorMsg("Unable to connect to server.");
      }
    } finally {
      setLoading(false);
    }
  };
  const handleFOrgotPass = () => {
     navigate("/resetpass");
  }

  return (
    <>
      <AuthHeader isSignUp={false} />

      <form onSubmit={handleSubmit} className="space-y-4 max-w-sm">
        {/* Email */}
        <FormInput
          icon={Mail}
          type="email"
          placeholder="your@email.com"
          value={formData.email}
          onChange={(e) => handleInputChange('email', e.target.value)}
          isValid={validation.email}
        />

        {/* Password */}
        <FormInput
          icon={Lock}
          type={showPassword ? 'text' : 'password'}
          placeholder="••••••••"
          value={formData.password}
          onChange={(e) => handleInputChange('password', e.target.value)}
          showToggle={true}
          onToggle={() => setShowPassword(!showPassword)}
          ToggleIcon={showPassword ? EyeOff : Eye}
        />

        {/* Forgot Password */}
        <div className="text-right">
          <button type="button" onClick={handleFOrgotPass} className="text-indigo-600 hover:text-indigo-700 text-sm font-medium transition-colors">
            Forgot Password?
          </button>
        </div>

        {/* Error Message */}
        {errorMsg && (
          <div className="text-red-600 text-sm font-medium">{errorMsg}</div>
        )}

        {/* Submit Button */}
        <button 
          type="submit"
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-medium hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 flex items-center justify-center gap-2 group text-sm"
          disabled={loading}
        >
          {loading ? 'Signing in...' : 'Sign In'}
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>

        <Login />
      </form>
    </>
  );
}

export default LoginForm;
