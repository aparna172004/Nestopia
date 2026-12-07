
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import axiosInstance from '@/utils/axios';

import AccountNav from '@/components/ui/AccountNav';
import InfoCard from '@/components/ui/InfoCard';
import Spinner from '@/components/ui/Spinner';

const PlacesPage = () => {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getPlaces = async () => {
      try {
        const { data } = await axiosInstance.get('/places/user-places');

        console.log('USER PLACES:', data);

        const placesData = Array.isArray(data)
          ? data
          : Array.isArray(data?.places)
            ? data.places
            : [];

        setPlaces(placesData);
      } catch (error) {
        console.error(
          'GET PLACES ERROR:',
          error.response?.data || error.message
        );
      } finally {
        setLoading(false);
      }
    };

    getPlaces();
  }, []);

  const handleDelete = (deletedId) => {
    setPlaces((currentPlaces) =>
      currentPlaces.filter((place) => place._id !== deletedId)
    );
  };

  if (loading) {
    return <Spinner />;
  }

  return (
    <div className="min-h-screen bg-[#F7F5EF] pb-12">
      <AccountNav />

      {/* Page Heading */}
      <div className="mx-auto mb-6 max-w-6xl px-4 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A17C43]">
          Your Hosting Space
        </p>

        <h1 className="mt-2 text-3xl font-extrabold text-[#164B36] sm:text-4xl">
          My Accommodations
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Manage your properties and create new stays on Nestopia.
        </p>
      </div>

      {/* Add New Place Button */}
      <div className="mb-8 flex justify-center px-4">
        <Link
          className="group inline-flex items-center gap-2 rounded-full border border-[#D6BC83] bg-[#164B36] px-7 py-3 font-semibold text-white shadow-md shadow-[#164B36]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#123D2F] hover:shadow-lg"
          to="/account/places/new"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.8}
            stroke="currentColor"
            className="h-5 w-5 transition-transform duration-300 group-hover:rotate-90"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 4.5v15m7.5-7.5h-15"
            />
          </svg>

          Add New Place
        </Link>
      </div>

      {/* Accommodation List */}
      <div className="mx-auto max-w-6xl px-4">
        {places.length > 0 ? (
          <div className="space-y-5">
            {places.map((place) => (
              <InfoCard
                place={place}
                key={place._id}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#E8E4D9] bg-white px-6 py-12 text-center shadow-sm">
            <h2 className="text-xl font-bold text-[#164B36]">
              No accommodations yet
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Add your first place and start welcoming guests!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlacesPage;
