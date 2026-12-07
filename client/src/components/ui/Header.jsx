
import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

import { useAuth } from '../../../hooks';

const Header = () => {
  const auth = useAuth();
  const location = useLocation();

  const [hasShadow, setHasShadow] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { user } = auth;
  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    const handleScroll = () => {
      setHasShadow(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path;

  const navClass = (path) =>
    `whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
      isActive(path)
        ? 'bg-[#E8EFE9] text-[#164B36]'
        : 'text-[#52645A] hover:bg-[#F1F4EF] hover:text-[#164B36]'
    }`;

  return (
    <header
      className={`fixed top-0 z-50 w-full border-b border-[#E9E8DC] bg-[#FFFDF8]/95 backdrop-blur-md transition-shadow duration-300 ${
        hasShadow ? 'shadow-lg shadow-[#173D2D]/10' : ''
      }`}
    >
      <div className="mx-auto flex h-20 max-w-screen-2xl items-center justify-between px-4 md:px-8">

        {/* Logo */}
        <Link to="/" className="group flex shrink-0 items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#164B36] text-2xl font-bold text-[#E7D3A5] shadow-md transition-transform duration-200 group-hover:scale-105">
            N
          </span>

          <span className="text-2xl font-extrabold tracking-tight text-[#164B36]">
            Nestopia
            <span className="ml-1 text-[#C5A66B]">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-2 lg:flex">
          <Link to="/" className={navClass('/')}>
            Home
          </Link>

          <Link to="/search?keyword=all" className={navClass('/search')}>
            Explore Stays
          </Link>

          {user && (
            <>
              <Link
                to="/account/wishlist"
                className={navClass('/account/wishlist')}
              >
                Wishlist
              </Link>

              <Link
                to="/account/bookings"
                className={navClass('/account/bookings')}
              >
                My Bookings
              </Link>
            </>
          )}

          {isAdmin && (
            <Link to="/admin" className={navClass('/admin')}>
              Admin Dashboard
            </Link>
          )}
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-3">

          <Link
            to={user ? '/account' : '/login'}
            className="flex items-center gap-2 rounded-full border border-[#E5E2D6] bg-white p-1.5 pr-4 transition-all duration-200 hover:border-[#C5A66B] hover:shadow-md"
          >
            <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[#EAF0EA]">
              {user?.picture ? (
                <img
                  src={user.picture}
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-6 w-6 text-[#164B36]"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21a8 8 0 0 1 16 0" />
                </svg>
              )}
            </div>

            <span className="hidden text-sm font-semibold text-[#284D3A] sm:block">
              {user ? 'My Account' : 'Login'}
            </span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-xl border border-[#E5E2D6] bg-white p-2 text-[#164B36] transition hover:bg-[#EAF0EA] lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-6 w-6"
              >
                <path d="m18 6-12 12M6 6l12 12" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-6 w-6"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="border-t border-[#E9E8DC] bg-[#FFFDF8] px-5 py-4 shadow-lg lg:hidden">
          <div className="flex flex-col gap-2">
            <Link to="/" className={navClass('/')}>
              Home
            </Link>

            <Link
              to="/search?keyword=all"
              className={navClass('/search')}
            >
              Explore Stays
            </Link>

            {user && (
              <>
                <Link
                  to="/account/wishlist"
                  className={navClass('/account/wishlist')}
                >
                  Wishlist
                </Link>

                <Link
                  to="/account/bookings"
                  className={navClass('/account/bookings')}
                >
                  My Bookings
                </Link>
              </>
            )}

            {isAdmin && (
              <Link to="/admin" className={navClass('/admin')}>
                Admin Dashboard
              </Link>
            )}

            <Link
              to={user ? '/account' : '/login'}
              className={navClass('/account')}
            >
              {user ? 'My Profile' : 'Login / Register'}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
