
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Heart, MapPin, Trash2 } from 'lucide-react';

import AccountNav from '@/components/ui/AccountNav';
import axiosInstance from '@/utils/axios';

const WishlistPage = () => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWishlist = async () => {
    try {
      const { data } = await axiosInstance.get('/api/wishlist');
      setWishlist(data.wishlist || []);
    } catch (error) {
      console.error(
        'Error fetching wishlist:',
        error.response?.data || error.message
      );

      toast.error(
        error.response?.data?.message || 'Unable to load your wishlist.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const handleRemove = async (placeId) => {
    try {
      await axiosInstance.delete(`/api/wishlist/remove/${placeId}`);

      setWishlist((previousWishlist) =>
        previousWishlist.filter((place) => place._id !== placeId)
      );

      toast.success('Removed from your wishlist.');
    } catch (error) {
      console.error(
        'Error removing wishlist item:',
        error.response?.data || error.message
      );

      toast.error(
        error.response?.data?.message ||
        'Unable to remove accommodation.'
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F5EF] pb-16">
      <AccountNav />

      <main className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">

        {/* Page Heading */}
        <div className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-[#A88A52]">
            YOUR SAVED COLLECTION
          </p>

          <div className="flex items-center gap-3">
            <Heart
              size={30}
              className="fill-[#D6BC83] text-[#A88A52]"
            />

            <h1 className="text-3xl font-bold text-[#164B36] sm:text-4xl">
              My Wishlist
            </h1>
          </div>

          <p className="mt-3 text-sm text-[#6B746D] sm:text-base">
            Your favourite accommodations, saved in one beautiful place.
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="rounded-2xl border border-[#E8E3D8] bg-white py-20 text-center shadow-sm">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#EAF0EA] border-t-[#164B36]" />

            <p className="mt-4 font-medium text-[#536158]">
              Loading your wishlist...
            </p>
          </div>
        ) : wishlist.length === 0 ? (

          /* Empty Wishlist */
          <div className="rounded-3xl border border-[#E8E3D8] bg-white px-5 py-16 text-center shadow-sm">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#EAF0EA]">
              <Heart
                size={38}
                className="text-[#164B36]"
                strokeWidth={1.5}
              />
            </div>

            <h2 className="mt-6 text-2xl font-bold text-[#164B36]">
              Your wishlist is empty
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#6B746D]">
              You haven't saved any accommodations yet. Explore beautiful
              stays and tap the heart icon to keep your favourites here.
            </p>

            <Link
              to="/"
              className="mt-7 inline-flex items-center justify-center rounded-xl bg-[#164B36] px-7 py-3 font-semibold text-white transition hover:bg-[#123D2F]"
            >
              Explore Accommodations
            </Link>
          </div>

        ) : (

          /* Wishlist Cards */
          <>
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm font-medium text-[#6B746D]">
                {wishlist.length} saved {wishlist.length === 1 ? 'stay' : 'stays'}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {wishlist.map((place) => (
                <article
                  key={place._id}
                  className="group overflow-hidden rounded-2xl border border-[#E8E3D8] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >

                  {/* Property Image */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#EAF0EA]">

                    <Link to={`/place/${place._id}`}>
                      {place.photos?.[0] ? (
                        <img
                          src={place.photos[0]}
                          alt={place.title || 'Accommodation'}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-sm font-medium text-[#164B36]">
                          No image available
                        </div>
                      )}
                    </Link>

                    <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md">
                      <Heart
                        size={20}
                        className="fill-red-500 text-red-500"
                      />
                    </div>
                  </div>

                  {/* Property Information */}
                  <div className="p-5">

                    <h2 className="truncate text-lg font-bold text-[#164B36]">
                      {place.title || 'Accommodation'}
                    </h2>

                    <div className="mt-2 flex items-start gap-2 text-sm text-[#6B746D]">
                      <MapPin
                        size={17}
                        className="mt-0.5 shrink-0 text-[#A88A52]"
                      />

                      <span className="line-clamp-2">
                        {place.address}
                      </span>
                    </div>

                    {/* Price */}
                    <div className="mt-5 border-t border-[#EEEAE1] pt-4">
                      <span className="text-xl font-bold text-[#164B36]">
                        ₹{Number(place.price || 0).toLocaleString('en-IN')}
                      </span>

                      <span className="ml-1 text-sm text-[#6B746D]">
                        / night
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="mt-5 flex items-center gap-3">

                      <Link
                        to={`/place/${place._id}`}
                        className="flex flex-1 items-center justify-center rounded-xl bg-[#164B36] px-3 py-3 text-sm font-semibold text-white transition hover:bg-[#123D2F]"
                      >
                        View Details
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleRemove(place._id)}
                        className="flex items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                      >
                        <Trash2 size={17} />
                        Remove
                      </button>

                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default WishlistPage;
