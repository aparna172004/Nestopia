
import React, { useCallback, useEffect, useState } from 'react';
import {
  Star,
  MessageSquare,
  Send,
  User,
  RefreshCw,
} from 'lucide-react';

import axiosInstance from '@/utils/axios';

const ReviewSection = ({ placeId }) => {
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [fetchError, setFetchError] = useState('');

  const fetchReviews = useCallback(async () => {
    if (!placeId) {
      setReviews([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setFetchError('');

      const { data } = await axiosInstance.get(
        `/api/reviews/${placeId}`
      );

      setReviews(
        Array.isArray(data.reviews) ? data.reviews : []
      );
    } catch (error) {
      console.error(
        'Error fetching reviews:',
        error.response?.data || error.message
      );

      setFetchError('Unable to load reviews. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [placeId]);

  useEffect(() => {
    let isMounted = true;

    const loadReviews = async () => {
      if (!placeId) {
        setReviews([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setFetchError('');

        const { data } = await axiosInstance.get(
          `/api/reviews/${placeId}`
        );

        if (isMounted) {
          setReviews(
            Array.isArray(data.reviews) ? data.reviews : []
          );
        }
      } catch (error) {
        console.error(
          'Error fetching reviews:',
          error.response?.data || error.message
        );

        if (isMounted) {
          setFetchError('Unable to load reviews. Please try again.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadReviews();

    return () => {
      isMounted = false;
    };
  }, [placeId]);

  const totalReviews = reviews.length;

  const averageRating =
    totalReviews > 0
      ? (
          reviews.reduce(
            (total, review) =>
              total + Number(review.rating || 0),
            0
          ) / totalReviews
        ).toFixed(1)
      : '0.0';

  const ratingCounts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter(
      (review) => Number(review.rating) === star
    ).length,
  }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submitting) return;

    setMessage('');

    if (!placeId) {
      setMessage('Property information is missing.');
      return;
    }

    if (!comment.trim()) {
      setMessage('Please write your review before submitting.');
      return;
    }

    if (comment.trim().length > 2000) {
      setMessage('Your review must be under 2000 characters.');
      return;
    }

    try {
      setSubmitting(true);

      await axiosInstance.post('/api/reviews', {
        place: placeId,
        rating,
        comment: comment.trim(),
      });

      setComment('');
      setRating(5);
      setMessage('Review added successfully!');

      await fetchReviews();
    } catch (error) {
      console.error(
        'Review submission error:',
        error.response?.data || error.message
      );

      setMessage(
        error.response?.data?.message ||
          'Unable to submit your review. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full min-w-0 space-y-6 sm:space-y-8">

      {/* Rating Summary */}
      <section className="grid min-w-0 grid-cols-1 gap-6 rounded-2xl border border-[#E8E1D2] bg-[#F7F5EF] p-4 sm:grid-cols-[0.8fr_1.2fr] sm:p-7">

        <div className="flex flex-col justify-center">
          <p className="text-xs font-bold uppercase tracking-[2px] text-[#A17C43]">
            Guest satisfaction
          </p>

          <div className="mt-3 flex items-center gap-2">
            <Star size={30} fill="#D6BC83" color="#A17C43" />

            <span className="text-4xl font-extrabold text-[#164B36]">
              {averageRating}
            </span>

            <span className="mt-3 text-sm text-gray-500">
              / 5
            </span>
          </div>

          <p className="mt-2 text-sm text-gray-600">
            Based on {totalReviews}{' '}
            {totalReviews === 1 ? 'review' : 'reviews'}
          </p>

          <div className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2">
            <MessageSquare size={15} className="text-[#A17C43]" />

            <span className="text-xs font-semibold text-[#164B36]">
              Guest feedback
            </span>
          </div>
        </div>

        {/* Rating Breakdown */}
        <div className="min-w-0 space-y-3">
          <p className="mb-4 text-sm font-bold text-[#164B36]">
            Rating Breakdown
          </p>

          {ratingCounts.map((item) => (
            <div key={item.star} className="flex items-center gap-3">
              <span className="w-10 shrink-0 text-sm font-semibold text-[#164B36]">
                {item.star} ★
              </span>

              <div className="h-2.5 min-w-0 flex-1 overflow-hidden rounded-full bg-[#E5E0D5]">
                <div
                  className="h-full rounded-full bg-[#164B36] transition-all duration-500"
                  style={{
                    width: `${
                      totalReviews > 0
                        ? (item.count / totalReviews) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>

              <span className="w-6 shrink-0 text-right text-xs font-medium text-gray-500">
                {item.count}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Add Review */}
      <section className="min-w-0 rounded-2xl border border-[#E8E1D2] bg-white p-4 shadow-sm sm:p-7">
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-[2px] text-[#A17C43]">
            Share your experience
          </p>

          <h3 className="mt-1 text-xl font-bold text-[#164B36]">
            Write a Review
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Tell other guests about your stay at this accommodation.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <label className="mb-3 block text-sm font-semibold text-[#164B36]">
            Your Rating
          </label>

          <div className="mb-5 flex flex-wrap items-center gap-1 sm:gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                aria-label={`Rate ${star} out of 5 stars`}
                aria-pressed={rating === star}
                className="rounded-lg bg-transparent p-1 transition hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164B36]"
              >
                <Star
                  size={28}
                  fill={star <= rating ? '#D6BC83' : 'none'}
                  color={star <= rating ? '#A17C43' : '#D1D5DB'}
                />
              </button>
            ))}

            <span className="ml-2 text-sm font-semibold text-[#164B36]">
              {rating}/5
            </span>
          </div>

          <label
            htmlFor="reviewComment"
            className="mb-2 block text-sm font-semibold text-[#164B36]"
          >
            Your Experience
          </label>

          <textarea
            id="reviewComment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share what you liked about your stay..."
            disabled={submitting}
            maxLength={2000}
            className="!my-0 min-h-[120px] w-full min-w-0 resize-y rounded-xl border border-[#DED8CA] bg-[#FFFDF8] p-4 text-base outline-none transition focus:border-[#164B36] focus:ring-2 focus:ring-[#164B36]/10 disabled:opacity-60"
            rows={4}
            required
          />

          <p className="mt-1 text-right text-xs text-gray-400">
            {comment.length}/2000 characters
          </p>

          <button
            type="submit"
            disabled={submitting || !comment.trim()}
            className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#164B36] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0D3025] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            <Send size={16} />

            {submitting ? 'Submitting...' : 'Submit Review'}
          </button>

          {message && (
            <p
              role="status"
              aria-live="polite"
              className={`mt-3 break-words text-sm font-medium ${
                message.includes('successfully')
                  ? 'text-[#164B36]'
                  : 'text-red-600'
              }`}
            >
              {message}
            </p>
          )}
        </form>
      </section>

      {/* Customer Reviews */}
      <section className="min-w-0">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[2px] text-[#A17C43]">
              Guest experiences
            </p>

            <h3 className="mt-1 text-xl font-bold text-[#164B36]">
              Customer Reviews
            </h3>
          </div>

          <span className="rounded-full bg-[#EAF0EA] px-4 py-2 text-sm font-bold text-[#164B36]">
            {totalReviews} Reviews
          </span>
        </div>

        {loading ? (
          <div className="rounded-xl bg-[#F7F5EF] p-6 text-center text-sm text-gray-500">
            Loading reviews...
          </div>
        ) : fetchError ? (
          <div className="rounded-xl border border-[#E8E1D2] bg-[#FFFDF8] p-6 text-center">
            <p className="text-sm text-gray-600">
              {fetchError}
            </p>

            <button
              type="button"
              onClick={fetchReviews}
              className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#164B36] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0D3025]"
            >
              <RefreshCw size={15} />
              Try Again
            </button>
          </div>
        ) : totalReviews === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#D6BC83] bg-[#FFFDF8] p-6 text-center sm:p-8">
            <MessageSquare
              size={32}
              className="mx-auto text-[#A17C43]"
            />

            <h4 className="mt-3 font-bold text-[#164B36]">
              No reviews yet
            </h4>

            <p className="mt-1 text-sm text-gray-500">
              Be the first guest to share your experience!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {reviews.map((review, index) => (
              <article
                key={review._id || index}
                className="min-w-0 rounded-2xl border border-[#E8E1D2] bg-white p-4 shadow-sm transition hover:shadow-md sm:p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAF0EA]">
                      <User size={21} className="text-[#164B36]" />
                    </div>

                    <div className="min-w-0">
                      <p className="break-words font-bold text-[#164B36]">
                        {review.user?.name || 'User'}
                      </p>

                      <p className="text-xs text-gray-500">
                        Guest Review
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1 rounded-full bg-[#F7F5EF] px-3 py-1.5">
                    <Star
                      size={14}
                      fill="#D6BC83"
                      color="#A17C43"
                    />

                    <span className="text-sm font-bold text-[#164B36]">
                      {review.rating}/5
                    </span>
                  </div>
                </div>

                <div className="my-3 flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={15}
                      fill={
                        star <= Number(review.rating)
                          ? '#D6BC83'
                          : 'none'
                      }
                      color={
                        star <= Number(review.rating)
                          ? '#A17C43'
                          : '#D1D5DB'
                      }
                    />
                  ))}
                </div>

                <p className="break-words text-sm leading-7 text-gray-600">
                  {review.comment}
                </p>

                <p className="mt-4 border-t border-[#EEEAE0] pt-3 text-xs text-gray-400">
                  {review.createdAt &&
                  !Number.isNaN(new Date(review.createdAt).getTime())
                    ? new Date(review.createdAt).toLocaleDateString()
                    : ''}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default ReviewSection;
