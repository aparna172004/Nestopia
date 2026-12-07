
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Star } from 'lucide-react';

import axiosInstance from '@/utils/axios';

const PlaceCard = ({ place }) => {
  const {
    _id: placeId,
    photos,
    address,
    title,
    price,
  } = place;

  const [averageRating, setAverageRating] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const fetchRating = async () => {
      try {
        const { data } = await axiosInstance.get(
          `/api/reviews/${placeId}`
        );

        const reviews = data.reviews || [];
        setReviewCount(reviews.length);

        if (reviews.length > 0) {
          const totalRating = reviews.reduce(
            (total, review) => total + Number(review.rating),
            0
          );

          setAverageRating(
            Number((totalRating / reviews.length).toFixed(1))
          );
        } else {
          setAverageRating(0);
        }
      } catch (error) {
        console.error(
          'Error fetching accommodation ratings:',
          error.response?.data || error.message
        );
      }
    };

    if (placeId) fetchRating();
  }, [placeId]);

  useEffect(() => {
    const checkWishlist = async () => {
      try {
        const { data } = await axiosInstance.get('/api/wishlist');
        const wishlist = data.wishlist || [];

        const alreadySaved = wishlist.some((item) => {
          const savedPlaceId =
            typeof item === 'string' ? item : item._id;

          return savedPlaceId === placeId;
        });

        setIsWishlisted(alreadySaved);
      } catch {
        setIsWishlisted(false);
      }
    };

    if (placeId) checkWishlist();
  }, [placeId]);

  useEffect(() => {
    setImageError(false);
  }, [photos?.[0]]);

  const handleWishlist = async (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (wishlistLoading) return;

    setWishlistLoading(true);

    try {
      if (isWishlisted) {
        await axiosInstance.delete(
          `/api/wishlist/remove/${placeId}`
        );
        setIsWishlisted(false);
      } else {
        await axiosInstance.post('/api/wishlist/add', {
          placeId,
        });
        setIsWishlisted(true);
      }
    } catch (error) {
      console.error(
        'Wishlist error:',
        error.response?.data || error.message
      );

      if (error.response?.status === 401) {
        alert('Please login to save your favourite accommodations.');
      } else {
        alert(
          error.response?.data?.message ||
          'Unable to update wishlist. Please try again.'
        );
      }
    } finally {
      setWishlistLoading(false);
    }
  };

  return (
    <div className="group relative flex h-full w-full min-w-0 max-w-sm flex-col overflow-hidden rounded-2xl border border-[#E8E4D9] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D6BC83] hover:shadow-xl">

      {/* Property Image */}
      <Link to={`/place/${placeId}`} className="block">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAF0EA]">
          {photos?.[0] && !imageError ? (
            <img
              src={photos[0]}
              alt={title || 'Nestopia accommodation'}
              loading="lazy"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-sm font-medium text-[#164B36]">
              <MapPin size={26} className="text-[#A17C43]" />
              No image available
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-70" />

          <span className="absolute bottom-3 left-3 rounded-full border border-white/40 bg-white/90 px-3 py-1 text-xs font-semibold text-[#164B36] backdrop-blur-sm">
            Nestopia Stay
          </span>
        </div>
      </Link>

      {/* Wishlist Button */}
      <button
        type="button"
        onClick={handleWishlist}
        disabled={wishlistLoading}
        aria-busy={wishlistLoading}
        aria-label={
          isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'
        }
        title={
          isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'
        }
        className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/95 shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:bg-[#F7F5EF] disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Heart
          size={21}
          strokeWidth={2}
          className={
            isWishlisted
              ? 'fill-[#A17C43] text-[#A17C43]'
              : 'text-[#164B36]'
          }
        />
      </button>

      {/* Property Details */}
      <div className="flex min-w-0 flex-1 flex-col p-4">
        <Link to={`/place/${placeId}`} className="block min-w-0">
          <div className="flex min-w-0 items-start gap-1.5">
            <MapPin
              size={16}
              className="mt-0.5 shrink-0 text-[#A17C43]"
            />
            <h2 className="line-clamp-1 min-w-0 break-words text-sm font-semibold text-[#164B36]">
              {address}
            </h2>
          </div>

          <h3 className="mt-2 line-clamp-1 break-words text-lg font-bold text-[#183D30] transition-colors group-hover:text-[#A17C43]">
            {title}
          </h3>
        </Link>

        {/* Rating */}
        <div className="mt-3 flex min-h-6 items-center gap-1.5 text-sm">
          {reviewCount > 0 ? (
            <>
              <Star
                size={17}
                className="shrink-0 fill-[#D6BC83] text-[#A17C43]"
              />
              <span className="font-bold text-[#183D30]">
                {averageRating.toFixed(1)}
              </span>
              <span className="text-gray-400">·</span>
              <span className="text-gray-500">
                {reviewCount}{' '}
                {reviewCount === 1 ? 'review' : 'reviews'}
              </span>
            </>
          ) : (
            <span className="text-sm text-gray-400">
              No ratings yet
            </span>
          )}
        </div>

        <div className="my-3 border-t border-[#EEEAE0]" />

        {/* Price */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0">
            <span className="text-xl font-extrabold text-[#164B36]">
              ₹{Number(price || 0).toLocaleString('en-IN')}
            </span>
            <span className="ml-1 text-sm text-gray-500">
              / night
            </span>
          </div>

          <Link
            to={`/place/${placeId}`}
            className="shrink-0 rounded-full bg-[#164B36] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0D3025]"
          >
            View Stay
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PlaceCard;
