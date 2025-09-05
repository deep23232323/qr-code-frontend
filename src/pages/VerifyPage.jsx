import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useSearchParams, useNavigate } from 'react-router-dom';

const VerifyPage = () => {
  const [searchParams] = useSearchParams();
  const [message, setMessage] = useState('Verifying...');
  const navigate = useNavigate();

  useEffect(() => {
    const token = searchParams.get('token');

    if (!token) {
      setMessage('Invalid verification link.');
      return;
    }

    axios
      .get(`https://qr-code-backend-b5c4.onrender.com/api/auth/verify?token=${token}`)
      .then((res) => {
        setMessage('Email verified successfully! Redirecting...');
        setTimeout(() => navigate('/'), 3000); // redirect to homepage
      })
      .catch((err) => {
        setMessage(err.response?.data?.error || 'Verification failed.');
      });
  }, []);

  return (
    <div className="flex items-center justify-center h-screen text-lg font-semibold text-center">
      {message}
    </div>
  );
};

export default VerifyPage;
