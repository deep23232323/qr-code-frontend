import React from 'react';
import AuthLayout from '../components/AuthLayout';
import LoginForm from '../components/LoginForm';
import SignupForm from '../components/SignupForm';
import ResetForm from '../components/ResetForm';

function ResetPass() {
  return (
    <AuthLayout>
      <ResetForm />
    </AuthLayout>
  );
}

export default ResetPass;