
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import AccountNav from '@/components/ui/AccountNav';
import PlaceImg from '@/components/ui/PlaceImg';
import BookingDates from '@/components/ui/BookingDates';
import Spinner from '@/components/ui/Spinner';
import axiosInstance from '@/utils/axios';

const BookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const getBookings = async () => {
      try {
        const { data } = await axiosInstance.get('/bookings');
        setBookings(Array.isArray(data.booking) ? data.booking : []);
      } catch (error) {
        console.error('Error fetching bookings:', error);
        setErrorMessage('Unable to load your bookings.');
      } finally {
        setLoading(false);
      }
    };

    getBookings();
  }, []);

  const handleCancelBooking = async (bookingId) => {
    const confirmed = window.confirm(
      'Are you sure you want to cancel this booking?'
    );

    if (!confirmed) return;

    try {
      setCancellingId(bookingId);
      setMessage('');
      setErrorMessage('');

      const { data } = await axiosInstance.delete(
        `/bookings/${bookingId}`
      );

      if (data.success) {
        setBookings((previousBookings) =>
          previousBookings.map((booking) =>
            booking._id === bookingId
              ? {
                  ...booking,
                  status: 'Cancelled',
                  paymentStatus:
                    booking.paymentStatus === 'Pending'
                      ? 'Failed'
                      : booking.paymentStatus,
                }
              : booking
          )
        );

        setMessage('Your booking has been cancelled successfully.');
      }
    } catch (error) {
      console.error('Cancel booking error:', error);

      setErrorMessage(
        error.response?.data?.message ||
        'Unable to cancel booking. Please try again.'
      );
    } finally {
      setCancellingId(null);
    }
  };

  const filteredBookings = bookings.filter((booking) => {
    if (filter === 'All') return true;
    return booking.status === filter;
  });

  const filters = [
    { label: 'All Bookings', value: 'All' },
    { label: 'Confirmed', value: 'Confirmed' },
    { label: 'Pending Payment', value: 'Pending Payment' },
    { label: 'Cancelled', value: 'Cancelled' },
  ];

  const getCount = (status) => {
    if (status === 'All') return bookings.length;

    return bookings.filter(
      (booking) => booking.status === status
    ).length;
  };

  const getBookingStatusStyle = (status) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-[#EAF0EA] text-[#164B36]';
      case 'Cancelled':
        return 'bg-red-50 text-red-700';
      case 'Pending Payment':
        return 'bg-amber-50 text-amber-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getPaymentStatusStyle = (status) => {
    switch (status) {
      case 'Paid':
        return 'bg-[#EAF0EA] text-[#164B36]';
      case 'Failed':
        return 'bg-red-50 text-red-700';
      case 'Pending':
        return 'bg-amber-50 text-amber-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="min-h-screen bg-[#F7F5EF] pb-16">
      <AccountNav />

      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Page Heading */}
        <div className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-[#A88A52]">
            Your Nestopia Journey
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-[#164B36] sm:text-4xl">
            My Trips
          </h1>

          <p className="mt-2 text-sm text-[#6B746D] sm:text-base">
            Manage your reservations and revisit your favourite stays.
          </p>
        </div>

        {/* Success Message */}
        {message && (
          <div className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-800">
            {message}
          </div>
        )}

        {/* Error Message */}
        {errorMessage && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
            {errorMessage}
          </div>
        )}

        {/* Booking Filters */}
        <div className="mb-8 flex flex-wrap gap-3">
          {filters.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setFilter(item.value)}
              className={`rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-200 ${
                filter === item.value
                  ? 'border-[#164B36] bg-[#164B36] text-white shadow-md'
                  : 'border-[#E2DED3] bg-white text-[#4B554E] hover:border-[#164B36] hover:text-[#164B36]'
              }`}
            >
              {item.label}

              <span
                className={`ml-2 rounded-full px-2 py-0.5 text-xs ${
                  filter === item.value
                    ? 'bg-white/15 text-white'
                    : 'bg-[#EAF0EA] text-[#164B36]'
                }`}
              >
                {getCount(item.value)}
              </span>
            </button>
          ))}
        </div>

        {/* Booking Cards */}
        {filteredBookings.length > 0 ? (
          <div className="space-y-6">
            {filteredBookings.map((booking) => {
              const isCancelled = booking.status === 'Cancelled';
              const isCancelling = cancellingId === booking._id;

              return (
                <article
                  key={booking._id}
                  className="overflow-hidden rounded-2xl border border-[#E8E3D8] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex flex-col md:flex-row">

                    {/* Property Image */}
                    <Link
                      to={`/account/bookings/${booking._id}`}
                      className="relative block h-60 w-full overflow-hidden bg-[#EAF0EA] md:h-auto md:min-h-[250px] md:w-[35%]"
                    >
                      {booking?.place?.photos?.[0] ? (
                        <PlaceImg
                          place={booking.place}
                          className="h-full w-full"
                        />
                      ) : (
                        <div className="flex h-full min-h-[200px] items-center justify-center text-sm font-medium text-[#164B36]">
                          No image available
                        </div>
                      )}

                      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-[#164B36] shadow-sm">
                        Nestopia Stay
                      </span>
                    </Link>

                    {/* Booking Details */}
                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 md:p-7">

                      <div>
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#A88A52]">
                              Your Reservation
                            </p>

                            <Link to={`/account/bookings/${booking._id}`}>
                              <h2 className="text-xl font-bold text-[#164B36] transition-colors hover:text-[#A88A52] sm:text-2xl">
                                {booking?.place?.title || 'Accommodation'}
                              </h2>
                            </Link>
                          </div>

                          <span
                            className={`rounded-full px-3 py-1.5 text-xs font-bold ${getBookingStatusStyle(
                              booking.status
                            )}`}
                          >
                            {booking.status || 'Unknown'}
                          </span>
                        </div>

                        {/* Payment Status */}
                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          <span className="text-sm font-medium text-[#6B746D]">
                            Payment:
                          </span>

                          <span
                            className={`rounded-full px-3 py-1 text-xs font-bold ${getPaymentStatusStyle(
                              booking.paymentStatus
                            )}`}
                          >
                            {booking.paymentStatus || 'Unknown'}
                          </span>
                        </div>

                        {/* Booking Dates */}
                        <div className="mt-5 rounded-xl bg-[#F7F5EF] p-3 sm:p-4">
                          <BookingDates
                            booking={booking}
                            className="flex flex-wrap items-center gap-2 text-sm text-[#536158]"
                          />
                        </div>

                        {/* Total Price */}
                        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#EEEAE1] pb-5">
                          <span className="text-sm font-medium text-[#6B746D]">
                            Total booking price
                          </span>

                          <span className="text-xl font-bold text-[#164B36] sm:text-2xl">
                            ₹{Number(booking.price || 0).toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>

                      {/* Card Actions */}
                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <Link
                          to={`/account/bookings/${booking._id}`}
                          className="inline-flex items-center justify-center rounded-xl bg-[#164B36] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#123D2F]"
                        >
                          View Booking Details
                        </Link>

                        {!isCancelled && (
                          <button
                            type="button"
                            onClick={() => handleCancelBooking(booking._id)}
                            disabled={isCancelling}
                            className="rounded-xl border border-red-200 bg-white px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {isCancelling ? 'Cancelling...' : 'Cancel Booking'}
                          </button>
                        )}
                      </div>

                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <div className="rounded-2xl border border-[#E8E3D8] bg-white px-5 py-16 text-center shadow-sm">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF0EA] text-3xl">
              {filter === 'Cancelled' ? '↩' : '⌂'}
            </div>

            <h3 className="text-2xl font-bold text-[#164B36]">
              {filter === 'All'
                ? 'No trips booked... yet!'
                : `No ${filter.toLowerCase()} bookings found!`}
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#6B746D]">
              {filter === 'All'
                ? 'Your next memorable stay is waiting. Explore beautiful accommodations with Nestopia.'
                : 'There are no bookings in this category. Try selecting another filter.'}
            </p>

            {filter === 'All' && (
              <Link
                to="/"
                className="mt-7 inline-flex items-center justify-center rounded-xl bg-[#164B36] px-7 py-3 font-semibold text-white transition hover:bg-[#123D2F]"
              >
                Explore Stays
              </Link>
            )}
          </div>
        )}

      </main>
    </div>
  );
};

export default BookingsPage;
