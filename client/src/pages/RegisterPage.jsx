
import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { GoogleLogin } from '@react-oauth/google';

import { useAuth } from '../../hooks';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const [redirect, setRedirect] = useState(false);
  const auth = useAuth();

  const handleFormData = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const response = await auth.register(formData);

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

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-[#F7F5EF] px-4 py-10">

      <div className="w-full max-w-md rounded-2xl border border-[#E8E0D0] bg-white p-6 shadow-lg sm:p-9">

        {/* Heading */}
        <div className="mb-7 text-center">
          <h1 className="text-3xl font-bold text-[#164B36]">
            Create Your Account
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Join Nestopia and find your perfect stay.
          </p>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleFormSubmit} className="space-y-4">

          <div>
            <label className="mb-1 block text-sm font-medium text-[#164B36]">
              Full Name
            </label>

            <input
              name="name"
              type="text"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleFormData}
              required
              className="w-full rounded-xl border border-[#DED8C9] bg-[#FDFCF9] px-4 py-3 outline-none transition focus:border-[#164B36] focus:ring-2 focus:ring-[#164B36]/10"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-[#164B36]">
              Email Address
            </label>

            <input
              name="email"
              type="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={handleFormData}
              required
              className="w-full rounded-xl border border-[#DED8C9] bg-[#FDFCF9] px-4 py-3 outline-none transition focus:border-[#164B36] focus:ring-2 focus:ring-[#164B36]/10"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-[#164B36]">
              Password
            </label>

            <input
              name="password"
              type="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleFormData}
              required
              className="w-full rounded-xl border border-[#DED8C9] bg-[#FDFCF9] px-4 py-3 outline-none transition focus:border-[#164B36] focus:ring-2 focus:ring-[#164B36]/10"
            />
          </div>

          {/* Register Button */}
          <button
            type="submit"
            className="my-2 w-full rounded-xl bg-[#164B36] px-4 py-3 font-semibold text-white shadow-md transition duration-200 hover:bg-[#0D3025] hover:shadow-lg active:scale-[0.98]"
          >
            Create Account
          </button>

        </form>

        {/* Divider */}
        <div className="my-6 flex items-center gap-4">
          <div className="h-px flex-1 bg-[#E8E0D0]"></div>

          <span className="text-sm font-medium text-gray-400">
            OR
          </span>

          <div className="h-px flex-1 bg-[#E8E0D0]"></div>
        </div>

        {/* Google Login */}
        <div className="flex justify-center">
          <GoogleLogin
            onSuccess={(credentialResponse) => {
              handleGoogleLogin(credentialResponse.credential);
            }}
            onError={() => {
              console.log('Login Failed');
            }}
            text="continue_with"
            width="320"
          />
        </div>

        {/* Login Link */}
        <div className="mt-7 text-center text-sm text-gray-500">
          Already have an account?{' '}

          <Link
            className="font-semibold text-[#164B36] underline decoration-[#D6BC83] underline-offset-4 transition hover:text-[#0D3025]"
            to="/login"
          >
            Login
          </Link>
        </div>

        {/* Brand Footer */}
        <div className="mt-6 border-t border-[#E8E0D0] pt-5 text-center">
          <span className="text-xs font-medium tracking-widest text-[#A17C43]">
            NESTOPIA · FIND YOUR PLACE, FEEL AT HOME
          </span>
        </div>

      </div>
    </div>
  );
};

export default RegisterPage;
