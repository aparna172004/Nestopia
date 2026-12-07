
import React from 'react';
import { Routes, Route } from 'react-router-dom';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import IndexPage from './pages/IndexPage';
import SearchResultsPage from './pages/SearchResultsPage';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import BookingsPage from './pages/BookingsPage';
import PlacesPage from './pages/PlacesPage';
import PlacesFormPage from './pages/PlacesFormPage';
import PlacePage from './pages/PlacePage';
import SingleBookedPlace from './pages/SingleBookedPlace';
import CheckoutPage from './pages/CheckoutPage';
import NotFoundPage from './pages/NotFoundPage';
import AdminDashboard from './pages/AdminDashboard';
import WishlistPage from './pages/WishlistPage';

// Footer information pages
import FooterInfoPage from './pages/FooterInfoPage';

// Contact page
import ContactPage from './pages/ContactPage';

// Sitemap page
import SitemapPage from './pages/SitemapPage';

function App() {
  return (
    <>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />

      <Routes>
        {/* Home and Search */}
        <Route path="/" element={<IndexPage />} />
        <Route path="/search" element={<SearchResultsPage />} />

        {/* Authentication */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Account Pages */}
        <Route path="/account" element={<ProfilePage />} />
        <Route path="/account/bookings" element={<BookingsPage />} />

        <Route
          path="/account/bookings/:id"
          element={<SingleBookedPlace />}
        />

        <Route path="/account/places" element={<PlacesPage />} />
        <Route path="/account/places/new" element={<PlacesFormPage />} />
        <Route path="/account/places/:id" element={<PlacesFormPage />} />

        {/* Wishlist */}
        <Route path="/account/wishlist" element={<WishlistPage />} />

        {/* Property and Booking Pages */}
        <Route path="/place/:id" element={<PlacePage />} />
        <Route path="/booking/:id" element={<SingleBookedPlace />} />

        {/* Simulated Payment Checkout */}
        <Route path="/checkout/:id" element={<CheckoutPage />} />

        {/* Admin */}
        <Route path="/admin" element={<AdminDashboard />} />

        {/* Footer Information Pages */}
        <Route
          path="/about"
          element={<FooterInfoPage page="about" />}
        />
        <Route
          path="/help-center"
          element={<FooterInfoPage page="help" />}
        />
        <Route
          path="/safety"
          element={<FooterInfoPage page="safety" />}
        />
        <Route
          path="/cancellation-policy"
          element={<FooterInfoPage page="cancellation" />}
        />
        <Route
          path="/guest-support"
          element={<FooterInfoPage page="guest-support" />}
        />
        <Route
          path="/report-issue"
          element={<FooterInfoPage page="report-issue" />}
        />
        <Route
          path="/host-resources"
          element={<FooterInfoPage page="host-resources" />}
        />
        <Route
          path="/hosting-guidelines"
          element={<FooterInfoPage page="hosting-guidelines" />}
        />
        <Route
          path="/property-management"
          element={<FooterInfoPage page="property-management" />}
        />
        <Route
          path="/community"
          element={<FooterInfoPage page="community" />}
        />
        <Route
          path="/privacy-policy"
          element={<FooterInfoPage page="privacy" />}
        />
        <Route
          path="/terms"
          element={<FooterInfoPage page="terms" />}
        />

        {/* Contact Us */}
        <Route path="/contact" element={<ContactPage />} />

        {/* Sitemap */}
        <Route path="/sitemap" element={<SitemapPage />} />

        {/* Not Found */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
