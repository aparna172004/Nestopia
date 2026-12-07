
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import AccountNav from '../components/ui/AccountNav';
import AddressLink from '../components/ui/AddressLink';
import BookingDates from '../components/ui/BookingDates';
import PlaceGallery from '../components/ui/PlaceGallery';
import Spinner from '../components/ui/Spinner';
import axiosInstance from '../utils/axios';

const SingleBookedPlace = () => {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  const getBookings = async () => {
    try {
      setLoading(true);

      const { data } = await axiosInstance.get('/bookings');

      const filteredBooking = data.booking?.find(
        (item) => item._id === id
      );

      setBooking(filteredBooking || null);
    } catch (error) {
      console.error(
        'Error fetching booking:',
        error.response?.data || error.message
      );
      setBooking(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getBookings();
  }, [id]);

  if (loading) {
    return <Spinner />;
  }

  const bookingStatusStyles = {
    Confirmed: 'bg-green-100 text-green-800',
    Cancelled: 'bg-red-100 text-red-700',
    'Pending Payment': 'bg-yellow-100 text-yellow-800',
  };

  const paymentStatusStyles = {
    Paid: 'bg-green-100 text-green-800',
    Failed: 'bg-red-100 text-red-700',
    Pending: 'bg-yellow-100 text-yellow-800',
  };

  return (
    <div className="min-h-screen bg-[#F7F5EF]">
      <AccountNav />

      {booking?.place ? (
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">

          {/* Booking heading */}
          <div className="mb-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A88A52]">
              Your Nestopia reservation
            </p>

            <h1 className="mt-2 text-2xl font-bold text-[#164B36] sm:text-3xl">
              {booking.place.title}
            </h1>

            <AddressLink
              className="mt-3"
              placeAddress={booking.place.address}
            />
          </div>

          {/* Booking and payment status */}
          <div className="mb-8 rounded-2xl border border-[#E8E1D3] bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-xl font-bold text-[#164B36]">
              Booking & Payment Status
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

              <div>
                <p className="mb-2 text-sm text-gray-500">
                  Booking Status
                </p>

                <span
                  className={`inline-flex rounded-full px-4 py-2 text-sm font-semibold ${
                    bookingStatusStyles[booking.status] ||
                    'bg-gray-100 text-gray-700'
                  }`}
                >
                  {booking.status}
                </span>
              </div>

              <div>
                <p className="mb-2 text-sm text-gray-500">
                  Payment Status
                </p>

                <span
                  className={`inline-flex rounded-full px-4 py-2 text-sm font-semibold ${
                    paymentStatusStyles[booking.paymentStatus] ||
                    'bg-gray-100 text-gray-700'
                  }`}
                >
                  {booking.paymentStatus}
                </span>
              </div>

            </div>

            {booking.paidAt && (
              <div className="mt-5 border-t border-[#EEEAE0] pt-4">
                <p className="text-sm text-gray-500">
                  Payment completed on
                </p>

                <p className="mt-1 font-semibold text-[#164B36]">
                  {new Date(booking.paidAt).toLocaleString('en-IN', {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}
                </p>
              </div>
            )}

            {booking.status === 'Confirmed' &&
              booking.paymentStatus === 'Paid' && (
                <div className="mt-5 rounded-xl bg-[#EAF0EA] p-4">
                  <p className="font-semibold text-[#164B36]">
                    ✓ Your reservation is confirmed!
                  </p>
                  <p className="mt-1 text-sm text-gray-600">
                    Your payment has been recorded successfully.
                  </p>
                </div>
              )}
          </div>

          {/* Booking information */}
          <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-3">

            <div className="rounded-2xl border border-[#E8E1D3] bg-white p-6 shadow-sm md:col-span-2">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF0EA] text-xl text-[#A88A52]">
                  ✓
                </div>

                <div>
                  <h2 className="text-xl font-bold text-[#164B36]">
                    Your booking information
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Here are the details of your reservation.
                  </p>
                </div>
              </div>

              <div className="border-t border-[#EEEAE0] pt-5">
                <BookingDates booking={booking} />
              </div>
            </div>

            {/* Price card */}
            <div className="flex flex-col justify-center rounded-2xl bg-[#164B36] p-6 text-white shadow-md">
              <p className="text-sm font-medium text-[#D6BC83]">
                Total booking price
              </p>

              <p className="mt-3 text-3xl font-extrabold">
                ₹{Number(booking.price || 0).toLocaleString('en-IN')}
              </p>

              <div className="mt-5 border-t border-white/20 pt-4">
                <p className="text-xs text-[#D8E3DA]">
                  Thank you for choosing Nestopia.
                </p>
              </div>
            </div>

          </div>

          {/* Property gallery */}
          <div className="rounded-2xl border border-[#E8E1D3] bg-white p-4 shadow-sm sm:p-6">
            <h2 className="mb-5 text-xl font-bold text-[#164B36]">
              Your booked accommodation
            </h2>

            <PlaceGallery place={booking.place} />
          </div>

        </div>
      ) : (
        <div className="mx-auto max-w-3xl px-4 py-20 text-center">
          <h2 className="text-2xl font-bold text-[#164B36]">
            Booking not found
          </h2>

          <p className="mt-3 text-sm text-gray-500">
            We couldn't find the booking details. Please check your bookings.
          </p>
        </div>
      )}
    </div>
  );
};

export default SingleBookedPlace;
