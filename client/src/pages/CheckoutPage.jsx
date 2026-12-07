
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

import {
  CheckCircle,
  CreditCard,
  ShieldCheck,
  Lock,
} from 'lucide-react';

import AccountNav from '../components/ui/AccountNav';
import Spinner from '../components/ui/Spinner';
import axiosInstance from '../utils/axios';

const CheckoutPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const { data } = await axiosInstance.get('/bookings');

        const currentBooking = data.booking?.find(
          (item) => item._id === id
        );

        setBooking(currentBooking || null);
      } catch (error) {
        console.error(
          'CHECKOUT ERROR:',
          error.response?.data || error.message
        );

        toast.error('Unable to load booking details.');
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }, [id]);

  const handlePayment = async () => {
    if (processing) return;

    try {
      setProcessing(true);

      const { data } = await axiosInstance.post(
        `/bookings/${id}/pay`,
        { outcome: 'success' }
      );

      if (data.success) {
        toast.success('Payment completed successfully. Your booking is confirmed!');
        navigate(`/account/bookings/${id}`);
        return;
      }

      toast.error(data.message || 'Payment could not be completed.');
      setBooking(data.booking || booking);
    } catch (error) {
      console.error(
        'PAYMENT ERROR:',
        error.response?.data || error.message
      );

      toast.error(
        error.response?.data?.message ||
        'Unable to process payment. Please try again.'
      );
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return <Spinner />;
  }

  if (!booking) {
    return (
      <div className="min-h-screen bg-[#F7F5EF]">
        <AccountNav />

        <div className="mx-auto max-w-2xl px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-[#164B36]">
            Booking not found
          </h1>

          <button
            onClick={() => navigate('/account/bookings')}
            className="mt-6 rounded-xl bg-[#164B36] px-6 py-3 font-bold text-white hover:bg-[#0D3025]"
          >
            View My Bookings
          </button>
        </div>
      </div>
    );
  }

  if (booking.status !== 'Pending Payment') {
    return (
      <div className="min-h-screen bg-[#F7F5EF]">
        <AccountNav />

        <div className="mx-auto max-w-2xl px-4 py-16 text-center">
          <CheckCircle className="mx-auto h-14 w-14 text-[#164B36]" />

          <h1 className="mt-4 text-2xl font-bold text-[#164B36]">
            This booking is no longer awaiting payment
          </h1>

          <p className="mt-3 text-gray-600">
            Booking status: {booking.status}
          </p>

          <button
            onClick={() => navigate(`/account/bookings/${id}`)}
            className="mt-6 rounded-xl bg-[#164B36] px-6 py-3 font-bold text-white hover:bg-[#0D3025]"
          >
            View Booking
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F5EF]">
      <AccountNav />

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A17C43]">
            NESTOPIA CHECKOUT
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-[#164B36]">
            Complete Your Booking
          </h1>

          <p className="mt-3 text-sm text-gray-600">
            Review your reservation details and proceed to payment.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Booking Summary */}
          <div className="rounded-2xl border border-[#E8E1D2] bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-[#164B36]">
              Booking Summary
            </h2>

            <div className="mt-5 space-y-4">
              <div>
                <p className="text-xs text-gray-500">Guest name</p>
                <p className="font-semibold text-gray-800">
                  {booking.name}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Accommodation</p>
                <p className="font-semibold text-gray-800">
                  {booking.place?.title || 'Nestopia accommodation'}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Check-in</p>
                <p className="font-semibold text-gray-800">
                  {new Date(booking.checkIn).toLocaleDateString('en-IN')}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Check-out</p>
                <p className="font-semibold text-gray-800">
                  {new Date(booking.checkOut).toLocaleDateString('en-IN')}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Guests</p>
                <p className="font-semibold text-gray-800">
                  {booking.numOfGuests}
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-[#E8E1D2] pt-5">
              <p className="text-sm text-gray-500">Total amount</p>

              <p className="mt-1 text-3xl font-extrabold text-[#164B36]">
                ₹{Number(booking.price).toLocaleString('en-IN')}
              </p>
            </div>
          </div>

          {/* Payment Section */}
          <div className="rounded-2xl border border-[#E8E1D2] bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF0EA]">
                <CreditCard className="h-6 w-6 text-[#164B36]" />
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#164B36]">
                  Payment Details
                </h2>

                <p className="text-xs text-gray-500">
                  Secure checkout
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-[#E8E1D2] bg-[#F7F5EF] p-4">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-[#164B36]" />

                <p className="text-sm font-semibold text-[#164B36]">
                  Payment Information
                </p>
              </div>

              <p className="mt-2 text-xs leading-5 text-gray-600">
                Your booking amount is displayed above. Continue to
                complete the checkout process.
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-b border-[#EEEAE0] pb-4">
              <span className="text-sm text-gray-600">
                Booking amount
              </span>

              <span className="font-semibold text-gray-800">
                ₹{Number(booking.price).toLocaleString('en-IN')}
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span className="font-bold text-[#164B36]">
                Total Payable
              </span>

              <span className="text-xl font-extrabold text-[#164B36]">
                ₹{Number(booking.price).toLocaleString('en-IN')}
              </span>
            </div>

            <button
              type="button"
              onClick={handlePayment}
              disabled={processing}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#164B36] px-4 py-4 font-bold text-white transition hover:bg-[#0D3025] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <CheckCircle size={19} />

              {processing ? 'Processing...' : 'Pay Now'}
            </button>

            <div className="mt-5 flex items-start gap-2 text-xs leading-5 text-gray-500">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#A17C43]" />

              <p>
                Secure checkout experience. This environment is for
                payment testing and does not charge your account.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
