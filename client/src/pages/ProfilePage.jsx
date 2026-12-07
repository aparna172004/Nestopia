
import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { Navigate } from 'react-router-dom';
import { LogOut, Mail, User } from 'lucide-react';

import AccountNav from '@/components/ui/AccountNav';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';

import { useAuth } from '../../hooks';
import EditProfileDialog from '@/components/ui/EditProfileDialog';

const ProfilePage = () => {
  const { user, logout } = useAuth();

  const [redirect, setRedirect] = useState(null);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    if (loggingOut) return;

    try {
      setLoggingOut(true);

      const response = await logout();

      if (response?.success) {
        toast.success(response.message || 'Logged out successfully.');
        setRedirect('/');
      } else {
        toast.error(response?.message || 'Unable to log out. Please try again.');
      }
    } catch (error) {
      console.error('LOGOUT ERROR:', error);

      toast.error(
        error.response?.data?.message ||
          'Something went wrong while logging out.'
      );
    } finally {
      setLoggingOut(false);
    }
  };

  if (redirect) {
    return <Navigate to={redirect} replace />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-[#F7F5EF] pb-12">
      <AccountNav />

      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        {/* Page Heading */}
        <div className="mb-7 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A17C43]">
            Welcome to Nestopia
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-[#164B36] sm:text-4xl">
            My Profile
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage your personal information and account settings.
          </p>
        </div>

        {/* Profile Card */}
        <div className="flex min-w-0 flex-col items-center gap-8 rounded-2xl border border-[#E8E4D9] bg-white p-5 shadow-sm sm:flex-row sm:p-8 md:p-10">
          {/* Profile Picture */}
          <div className="flex h-40 w-40 shrink-0 items-center justify-center rounded-full border-4 border-[#D6BC83] bg-[#EAF0EA] p-2 sm:h-48 sm:w-48 md:h-56 md:w-56">
            <Avatar className="h-full w-full">
              {user.picture && (
                <AvatarImage
                  src={user.picture}
                  alt={`${user.name || 'User'} profile picture`}
                  className="object-cover"
                />
              )}

              <AvatarFallback className="bg-[#164B36] text-4xl font-bold text-white">
                {user.name?.charAt(0)?.toUpperCase() || 'U'}
              </AvatarFallback>
            </Avatar>
          </div>

          {/* User Details */}
          <div className="flex w-full min-w-0 grow flex-col gap-7">
            <div>
              <h2 className="text-2xl font-bold text-[#164B36]">
                Account Information
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Your registered account details.
              </p>
            </div>

            {/* Account Information */}
            <div className="space-y-4">
              <div className="flex min-w-0 items-center gap-4 rounded-xl bg-[#F7F5EF] p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAF0EA] text-[#164B36]">
                  <User size={21} aria-hidden="true" />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Full Name
                  </p>

                  <p className="mt-1 break-words font-semibold text-[#164B36]">
                    {user.name || 'Name not available'}
                  </p>
                </div>
              </div>

              <div className="flex min-w-0 items-center gap-4 rounded-xl bg-[#F7F5EF] p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAF0EA] text-[#164B36]">
                  <Mail size={21} aria-hidden="true" />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Email Address
                  </p>

                  <p className="mt-1 break-all font-semibold text-[#164B36]">
                    {user.email || 'Email not available'}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <EditProfileDialog />

              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#D6BC83] bg-[#164B36] px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-[#0D3025] disabled:cursor-not-allowed disabled:opacity-60"
                aria-label="Log out of your Nestopia account"
              >
                <LogOut className="mr-2 h-4 w-4" aria-hidden="true" />
                {loggingOut ? 'Logging out...' : 'Logout'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
