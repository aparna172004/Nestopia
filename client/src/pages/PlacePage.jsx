
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

import axiosInstance from '@/utils/axios';

import Spinner from '@/components/ui/Spinner';
import AddressLink from '@/components/ui/AddressLink';
import BookingWidget from '@/components/ui/BookingWidget';
import PlaceGallery from '@/components/ui/PlaceGallery';
import PerksWidget from '@/components/ui/PerksWidget';
import ReviewSection from '@/components/ui/ReviewSection';

const PlacePage = () => {
  const { id } = useParams();

  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setPlace(null);
      setLoading(false);
      return;
    }

    let isMounted = true;

    const getPlace = async () => {
      try {
        setLoading(true);

        const { data } = await axiosInstance.get(`/places/${id}`);

        if (isMounted) {
          setPlace(data.place || null);
        }
      } catch (error) {
        console.error(
          'GET PLACE ERROR:',
          error.response?.data || error.message
        );

        if (isMounted) {
          setPlace(null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    getPlace();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return <Spinner />;
  }

  if (!place) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#F7F5EF] px-4 py-20">
        <div className="w-full max-w-lg rounded-2xl border border-[#E8E4D9] bg-white p-8 text-center shadow-sm sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF0EA] text-3xl text-[#164B36]">
            !
          </div>

          <h2 className="mt-5 text-2xl font-bold text-[#164B36]">
            Accommodation not found
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Sorry, we couldn't find this accommodation. It may have been
            removed or the link may be incorrect.
          </p>

          <Link
            to="/"
            className="mt-6 inline-flex rounded-xl bg-[#164B36] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0D3025]"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7F5EF] px-4 pb-12 pt-24 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Property Heading */}
        <section className="mb-6">
          <div className="mb-3 inline-flex items-center rounded-full border border-[#D6BC83]/50 bg-[#F2EBDD] px-4 py-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#164B36]">
              Nestopia Accommodation
            </span>
          </div>

          <h1 className="break-words text-2xl font-extrabold leading-tight text-[#164B36] sm:text-3xl lg:text-4xl">
            {place.title}
          </h1>

          <div className="mt-3">
            <AddressLink placeAddress={place.address} />
          </div>
        </section>

        {/* Property Gallery */}
        <section className="mb-10">
          <PlaceGallery place={place} />
        </section>

        {/* Main Details and Booking */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)]">

          {/* Left Content */}
          <div className="min-w-0 space-y-8">

            {/* Property Overview */}
            <section className="rounded-2xl border border-[#E8E4D9] bg-white p-5 shadow-sm sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#A17C43]">
                    About this property
                  </p>

                  <h2 className="mt-1 text-2xl font-bold text-[#164B36]">
                    Welcome to your stay
                  </h2>
                </div>

                <div className="rounded-xl bg-[#EAF0EA] px-5 py-3 text-center">
                  <p className="text-2xl font-extrabold text-[#164B36]">
                    {place.maxGuests}
                  </p>

                  <p className="text-xs font-medium text-gray-600">
                    Guests
                  </p>
                </div>
              </div>

              <div className="my-5 border-t border-[#EEEAE0]" />

              <h3 className="mb-3 text-lg font-bold text-[#164B36]">
                Description
              </h3>

              <p className="whitespace-pre-line break-words text-sm leading-7 text-gray-600 sm:text-base">
                {place.description || 'No description available.'}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-[#F7F5EF] p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                    Maximum Capacity
                  </p>

                  <p className="mt-1 font-bold text-[#164B36]">
                    {place.maxGuests} guests
                  </p>
                </div>

                <div className="rounded-xl bg-[#F7F5EF] p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                    Location
                  </p>

                  <p className="mt-1 break-words font-bold text-[#164B36]">
                    {place.address || 'Location not provided'}
                  </p>
                </div>
              </div>
            </section>

            {/* Amenities */}
            <section className="rounded-2xl border border-[#E8E4D9] bg-white p-5 shadow-sm sm:p-7">
              <PerksWidget perks={place.perks || []} />
            </section>

            {/* Extra Information */}
            <section className="rounded-2xl border border-[#E8E4D9] bg-white p-5 shadow-sm sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#A17C43]">
                Important details
              </p>

              <h2 className="mt-1 text-2xl font-bold text-[#164B36]">
                Extra Information
              </h2>

              <div className="mt-4 rounded-xl bg-[#F7F5EF] p-4 sm:p-5">
                <p className="whitespace-pre-line break-words text-sm leading-7 text-gray-600">
                  {place.extraInfo || 'No additional information provided.'}
                </p>
              </div>
            </section>
          </div>

          {/* Right Booking Section */}
          <aside className="min-w-0 lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-2xl border border-[#E4D8BD] bg-white shadow-md">
              <div className="bg-gradient-to-r from-[#164B36] to-[#0D3025] px-5 py-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D6BC83]">
                  Make yourself at home
                </p>

                <h2 className="mt-1 text-xl font-bold text-white">
                  Book Your Stay
                </h2>

                <p className="mt-1 text-sm text-white/75">
                  Your next comfortable stay starts here.
                </p>
              </div>

              <div className="p-4 sm:p-5">
                <BookingWidget place={place} />
              </div>
            </div>
          </aside>
        </div>

        {/* Reviews Section */}
        <section className="mt-10 rounded-2xl border border-[#E8E4D9] bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#A17C43]">
              Guest experiences
            </p>

            <h2 className="mt-1 text-2xl font-bold text-[#164B36]">
              Reviews and Ratings
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              See what other guests think about this accommodation.
            </p>
          </div>

          <ReviewSection placeId={place._id} />
        </section>
      </div>
    </div>
  );
};

export default PlacePage;
