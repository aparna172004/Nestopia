
import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { GoogleLogin } from '@react-oauth/google';
import { Mail, Lock, ShieldCheck, Home } from 'lucide-react';

import ProfilePage from './ProfilePage';
import { useAuth } from '../../hooks';

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [redirect, setRedirect] = useState(false);
  const auth = useAuth();

  const handleFormData = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const response = await auth.login(formData);

    if (response.success) {
      toast.success(response.message);
      setRedirect(true);
    } else {
      toast.error(response.message);
    }
  };

  const handleGoogleLogin = async (credential) => {
    const response = await auth.googleLogin(credential);

    if (response.success) {
      toast.success(response.message);
      setRedirect(true);
    } else {
      toast.error(response.message);
    }
  };

  if (redirect) {
    return <Navigate to="/" />;
  }

  if (auth.user) {
    return <ProfilePage />;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F5EF] px-4 py-12">

      <div className="w-full max-w-md">

        {/* Brand */}
        <Link
          to="/"
          className="mb-8 flex items-center justify-center gap-3"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D6BC83] bg-[#164B36] text-white shadow-md">
            <Home size={25} />
          </div>

          <span className="text-3xl font-bold tracking-tight text-[#164B36]">
            Nestopia
          </span>
        </Link>

        {/* Login card */}
        <div className="rounded-3xl border border-[#E7E1D5] bg-white p-6 shadow-xl sm:p-9">

          <div className="mb-7 text-center">
            <div className="mx-auto mb-4 h-1 w-16 rounded-full bg-[#D6BC83]" />

            <h1 className="text-3xl font-bold text-[#164B36]">
              Welcome Back!
            </h1>

            <p className="mt-2 text-sm text-[#898273]">
              Login to continue your journey with Nestopia.
            </p>
          </div>

          {/* Login form */}
          <form onSubmit={handleFormSubmit}>

            <label className="mb-2 block text-sm font-semibold text-[#164B36]">
              Email Address
            </label>

            <div className="mb-5 flex items-center rounded-xl border border-[#DED8CC] bg-[#FDFCF9] px-3 transition focus-within:border-[#164B36] focus-within:ring-2 focus-within:ring-[#164B36]/10">
              <Mail size={18} className="shrink-0 text-[#A88A52]" />

              <input
                name="email"
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleFormData}
                required
                className="my-0 w-full border-0 bg-transparent py-3 pl-3 text-sm outline-none focus:ring-0"
              />
            </div>

            <label className="mb-2 block text-sm font-semibold text-[#164B36]">
              Password
            </label>

            <div className="mb-6 flex items-center rounded-xl border border-[#DED8CC] bg-[#FDFCF9] px-3 transition focus-within:border-[#164B36] focus-within:ring-2 focus-within:ring-[#164B36]/10">
              <Lock size={18} className="shrink-0 text-[#A88A52]" />

              <input
                name="password"
                type="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleFormData}
                required
                className="my-0 w-full border-0 bg-transparent py-3 pl-3 text-sm outline-none focus:ring-0"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl border border-[#D6BC83] bg-[#164B36] py-3 font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#123D2F] hover:shadow-lg"
            >
              Login to Nestopia
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-[#E7E1D5]" />
            <span className="text-xs font-medium uppercase tracking-wider text-[#A49A89]">
              Or continue with
            </span>
            <div className="h-px flex-1 bg-[#E7E1D5]" />
          </div>

          {/* Google login */}
          <div className="flex min-h-[50px] justify-center">
            <GoogleLogin
              onSuccess={(credentialResponse) => {
                handleGoogleLogin(credentialResponse.credential);
              }}
              onError={() => {
                toast.error('Google login failed. Please try again.');
              }}
              text="continue_with"
              width="350"
            />
          </div>

          {/* Registration link */}
          <div className="mt-7 text-center text-sm text-[#777264]">
            Don't have an account yet?{' '}
            <Link
              className="font-bold text-[#164B36] underline decoration-[#D6BC83] underline-offset-4 hover:text-[#A88A52]"
              to="/register"
            >
              Register now
            </Link>
          </div>

        </div>

        {/* Security note */}
        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#898273]">
          <ShieldCheck size={16} className="text-[#A88A52]" />
          Your account and information are protected.
        </div>

      </div>
    </div>
  );
};

export default LoginPage;
