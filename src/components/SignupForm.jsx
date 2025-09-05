import React, { useState } from 'react';
import axios from 'axios';
import { User, Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import AuthHeader from './AuthHeader';
import FormInput from './FormInput';
import PasswordValidation from './PasswordValidation';
import SocialLogin from './SocialLogin';
import LanguageSelector from './LanguageSelector';
import ResendVerification from '../pages/resendVerification';
import Login from './GoogleLoginButton'

function SignupForm() {
  const [serverMessage, setServerMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [waitingForVerification, setWaitingForVerification] = useState(false);
const [emailToCheck, setEmailToCheck] = useState("");


  
  const [validation, setValidation] = useState({
    name: false,
    email: false,
    password: false,
    confirmPassword: false
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Update validation
    const newValidation = { ...validation };
    
    switch (field) {
      case 'name':
        newValidation.name = value.trim().length >= 2;
        break;
      case 'email':
        newValidation.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        break;
      case 'password':
        newValidation.password = value.length >= 8 && /[A-Z]/.test(value) && /[a-z]/.test(value) && /\d/.test(value);
        break;
      case 'confirmPassword':
        newValidation.confirmPassword = value === formData.password && value.length > 0;
        break;
    }
    
    setValidation(newValidation);
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  console.log(formData)

  if (!Object.values(validation).every(Boolean)) {
    setServerMessage("Please fill all fields correctly.");
    return;
  }

  try {
    const res = await axios.post("https://qr-code-backend-b5c4.onrender.com/api/auth/signup", {
      name: formData.name,
      email: formData.email,
      password: formData.password
    },{
      withCredentials: true
    });

    setEmailToCheck(formData.email);      // 👈 Save email for polling
    setWaitingForVerification(true); 
    setServerMessage("verification link sent to your email")     // 👈 Show verify screen
  } catch (err) {
  if (err.response?.status === 409) {
    setServerMessage("Email already exists. Try logging in.");
  } else {
    setServerMessage(err.response?.data?.error || "Signup failed");
  }
}

};



  return (
    <>
      <AuthHeader isSignUp={true} />

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4 max-w-sm">
        {serverMessage && (
  <p className="text-sm text-center text-red-500 mt-2">{serverMessage}</p>
)}

        {/* Name Field */}
        <FormInput
          icon={User}
          type="text"
          placeholder="Daniel Ahmadi"
          value={formData.name}
          onChange={(e) => handleInputChange('name', e.target.value)}
          isValid={validation.name}
        />

        {/* Email Field */}
        <FormInput
          icon={Mail}
          type="email"
          placeholder="11Danielahmadi@gmail.com"
          value={formData.email}
          onChange={(e) => handleInputChange('email', e.target.value)}
          isValid={validation.email}
        />

        {/* Password Field */}
        <div>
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
          
          {formData.password && (
            <PasswordValidation password={formData.password} />
          )}
        </div>

        {/* Confirm Password Field */}
        <FormInput
          icon={Lock}
          type={showConfirmPassword ? 'text' : 'password'}
          placeholder="Re-Type Password"
          value={formData.confirmPassword}
          onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
          showToggle={true}
          onToggle={() => setShowConfirmPassword(!showConfirmPassword)}
          ToggleIcon={showConfirmPassword ? EyeOff : Eye}
        />

        {/* Submit Button */}
        <button 
          type="submit"
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-medium hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 flex items-center justify-center gap-2 group text-sm"
        >
          Sign Up
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
<ResendVerification email={formData.email} clearServerMessage={() => setServerMessage("")} />

       <Login />

      </form>

      
    </>
  );
}

export default SignupForm;