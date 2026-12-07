
import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { differenceInCalendarDays } from 'date-fns';
import { toast } from 'react-toastify';

import { useAuth } from '../../../hooks';
import axiosInstance from '@/utils/axios';
import DatePickerWithRange from './DatePickerWithRange';

const BookingWidget = ({ place }) => {
  const [dateRange, setDateRange] = useState({
    from: null,
    to: null,
  });

  const [bookingData, setBookingData] = useState({
    numOfGuests: 1,
    name: '',
    phone: '',
  });

  const [redirect, setRedirect] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { user } = useAuth();

  const { numOfGuests, name, phone } = bookingData;
  const { _id: id, price, maxGuests } = place;

  useEffect(() => {
    if (user) {
      setBookingData((current) => ({
        ...current,
        name: user.name || '',
      }));
    }
  }, [user]);

  const numberOfNights =
    dateRange.from && dateRange.to
      ? differenceInCalendarDays(
          new Date(dateRange.to),
          new Date(dateRange.from)
        )
      : 0;

  const totalPrice = numberOfNights * Number(price || 0);

  const handleBookingData = (e) => {
    const { name, value } = e.target;

    setBookingData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleBooking = async () => {
    if (submitting) return;

    if (!user) {
      setRedirect('/login');
      return;
    }

    if (!dateRange.from || !dateRange.to || numberOfNights < 1) {
      toast.error('Please select valid check-in and check-out dates.');
      return;
    }

    const guests = Number(numOfGuests);

    if (!Number.isInteger(guests) || guests < 1) {
      toast.error('Please enter a valid number of guests.');
      return;
    }

    if (guests > Number(maxGuests)) {
      toast.error(`Maximum allowed guests: ${maxGuests}`);
      return;
    }

    if (!name.trim()) {
      toast.error('Please enter your full name.');
      return;
    }

    if (!phone.trim()) {
      toast.error('Please enter your phone number.');
      return;
    }

    const phoneDigits = phone.replace(/\D/g, '');

    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      toast.error('Please enter a valid phone number.');
      return;
    }

    try {
      setSubmitting(true);

      const response = await axiosInstance.post('/bookings', {
        place: id,
        checkIn: dateRange.from,
        checkOut: dateRange.to,
        numOfGuests: guests,
        name: name.trim(),
        phone: phone.trim(),
        price: totalPrice,
      });

      const bookingId = response.data?.booking?._id;

      if (!bookingId) {
        throw new Error(
          'Booking was created but its ID was not received.'
        );
      }

      toast.success('Booking created! Please complete payment.');

      setRedirect(`/checkout/${bookingId}`);
    } catch (error) {
      console.error(
        'BOOKING ERROR:',
        error.response?.data || error.message
      );

      toast.error(
        error.response?.data?.message ||
          error.message ||
          'Unable to create booking. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (redirect) {
    return <Navigate to={redirect} />;
  }

  return (
    <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-[#E8E1D2] bg-white shadow-sm">
      {/* Price Header */}
      <div className="border-b border-[#E8E1D2] bg-[#F7F5EF] p-4 sm:p-5">
        <p className="text-xs font-bold uppercase tracking-[2px] text-[#A17C43]">
          Your Nestopia Stay
        </p>

        <div className="mt-2 flex flex-wrap items-baseline gap-2">
          <span className="break-words text-2xl font-extrabold text-[#164B36] sm:text-3xl">
            ₹{Number(price || 0).toLocaleString('en-IN')}
          </span>

          <span className="text-sm text-gray-500">/ night</span>
        </div>

        <p className="mt-1 text-sm leading-5 text-gray-500">
          Enjoy a comfortable stay at your chosen accommodation.
        </p>
      </div>

      <div className="space-y-5 p-4 sm:p-5">
        {/* Date Selection */}
        <section>
          <label className="mb-2 block text-sm font-bold text-[#164B36]">
            Select your stay dates
          </label>

          <div className="min-w-0 rounded-xl border border-[#DED8CA] bg-white p-2 transition focus-within:border-[#164B36]">
            <DatePickerWithRange setDateRange={setDateRange} />
          </div>

          {numberOfNights > 0 && (
            <p className="mt-2 text-sm font-medium text-[#164B36]">
              {numberOfNights}{' '}
              {numberOfNights === 1 ? 'night' : 'nights'} selected
            </p>
          )}
        </section>

        {/* Guest Selection */}
        <section>
          <label
            htmlFor="numOfGuests"
            className="mb-2 block text-sm font-bold text-[#164B36]"
          >
            Number of guests
          </label>

          <input
            id="numOfGuests"
            type="number"
            name="numOfGuests"
            min={1}
            max={maxGuests}
            step={1}
            value={numOfGuests}
            onChange={handleBookingData}
            className="!my-0 w-full rounded-xl border border-[#DED8CA] bg-[#FFFDF8] px-4 py-3 text-base outline-none transition focus:border-[#164B36] focus:ring-2 focus:ring-[#164B36]/10"
          />

          <p className="mt-1 text-xs text-gray-500">
            Maximum capacity: {maxGuests} guests
          </p>
        </section>

        {/* Guest Details */}
        <section className="border-t border-[#EEEAE0] pt-5">
          <p className="mb-4 text-sm font-bold text-[#164B36]">
            Guest Information
          </p>

          <label
            htmlFor="bookingName"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Full name
          </label>

          <input
            id="bookingName"
            type="text"
            name="name"
            value={name}
            onChange={handleBookingData}
            placeholder="Enter your full name"
            autoComplete="name"
            className="!my-0 w-full min-w-0 rounded-xl border border-[#DED8CA] bg-[#FFFDF8] px-4 py-3 text-base outline-none transition focus:border-[#164B36] focus:ring-2 focus:ring-[#164B36]/10"
          />

          <label
            htmlFor="bookingPhone"
            className="mb-2 mt-4 block text-sm font-medium text-gray-700"
          >
            Phone number
          </label>

          <input
            id="bookingPhone"
            type="tel"
            name="phone"
            value={phone}
            onChange={handleBookingData}
            placeholder="Enter your phone number"
            autoComplete="tel"
            minLength={10}
            maxLength={15}
            required
            className="!my-0 w-full min-w-0 rounded-xl border border-[#DED8CA] bg-[#FFFDF8] px-4 py-3 text-base outline-none transition focus:border-[#164B36] focus:ring-2 focus:ring-[#164B36]/10"
          />
        </section>

        {/* Price Summary */}
        {numberOfNights > 0 && (
          <section className="rounded-xl border border-[#E8E1D2] bg-[#F7F5EF] p-4">
            <p className="mb-3 text-sm font-bold text-[#164B36]">
              Price Details
            </p>

            <div className="flex flex-wrap justify-between gap-2 text-sm text-gray-600">
              <span>
                ₹{Number(price || 0).toLocaleString('en-IN')} ×{' '}
                {numberOfNights} nights
              </span>

              <span className="font-medium text-gray-800">
                ₹{totalPrice.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="my-3 border-t border-[#DED8CA]" />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-[#164B36]">
                Total Amount
              </span>

              <span className="text-xl font-extrabold text-[#164B36]">
                ₹{totalPrice.toLocaleString('en-IN')}
              </span>
            </div>
          </section>
        )}

        {/* Continue to Payment Button */}
        <button
          type="button"
          onClick={handleBooking}
          disabled={submitting}
          className="!mt-1 flex min-h-12 w-full flex-wrap items-center justify-center gap-2 rounded-xl bg-[#164B36] px-4 py-4 text-center text-sm font-bold text-white shadow-md transition duration-300 hover:bg-[#0D3025] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? (
            'Processing Your Booking...'
          ) : (
            <>
              Continue to Payment

              {numberOfNights > 0 && (
                <span className="text-[#E5D2A8]">
                  · ₹{totalPrice.toLocaleString('en-IN')}
                </span>
              )}
            </>
          )}
        </button>

        <p className="text-center text-xs leading-5 text-gray-500">
          Your reservation will be confirmed once payment is completed.
        </p>
      </div>
    </div>
  );
};

export default BookingWidget;
