
import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

import axiosInstance from '@/utils/axios';
import { usePlaces } from '../../hooks';

import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import Spinner from '@/components/ui/Spinner';
import PlaceCard from '@/components/ui/PlaceCard';
import SearchBar from '@/components/ui/SearchBar';

const SearchResultsPage = () => {
  const location = useLocation();
  const { setPlaces } = usePlaces();

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('newest');
  const [ratings, setRatings] = useState({});

  // Read search filters from URL
  const searchParams = new URLSearchParams(location.search);

  const keyword = searchParams.get('keyword') || 'all';
  const minPrice = searchParams.get('minPrice');
  const maxPrice = searchParams.get('maxPrice');
  const guests = searchParams.get('guests');

  // Fetch search results
  useEffect(() => {
    let cancelled = false;

    const fetchResults = async () => {
      setLoading(true);

      try {
        const params = {};

        if (minPrice !== null) params.minPrice = minPrice;
        if (maxPrice !== null) params.maxPrice = maxPrice;
        if (guests !== null) params.guests = guests;

        const { data } = await axiosInstance.get(
          `/places/search/${encodeURIComponent(keyword)}`,
          { params }
        );

        const placesData = data?.places;

        if (!Array.isArray(placesData)) {
          throw new Error('Invalid search response from server.');
        }

        if (!cancelled) {
          setResults(placesData);
          setPlaces(placesData);
        }
      } catch (error) {
        console.error('Search results error:', error);

        if (!cancelled) {
          setResults([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchResults();

    return () => {
      cancelled = true;
    };
  }, [keyword, minPrice, maxPrice, guests, setPlaces]);

  // Fetch accommodation ratings
  useEffect(() => {
    let cancelled = false;

    const fetchRatings = async () => {
      try {
        const ratingResults = await Promise.all(
          results.map(async (place) => {
            try {
              const { data } = await axiosInstance.get(
                `/api/reviews/${place._id}`
              );

              const reviews = data.reviews || [];

              const totalRating = reviews.reduce(
                (total, review) => total + Number(review.rating),
                0
              );

              return [
                place._id,
                {
                  averageRating:
                    reviews.length > 0
                      ? totalRating / reviews.length
                      : 0,
                  reviewCount: reviews.length,
                },
              ];
            } catch (error) {
              console.error('Rating fetch error:', error);

              return [
                place._id,
                {
                  averageRating: 0,
                  reviewCount: 0,
                },
              ];
            }
          })
        );

        if (!cancelled) {
          setRatings(Object.fromEntries(ratingResults));
        }
      } catch (error) {
        console.error('Unable to fetch ratings:', error);
      }
    };

    if (results.length > 0) {
      fetchRatings();
    } else {
      setRatings({});
    }

    return () => {
      cancelled = true;
    };
  }, [results]);

  // Sort search results
  const sortedPlaces = useMemo(() => {
    const sorted = [...results];

    switch (sortBy) {
      case 'price-low':
        return sorted.sort(
          (a, b) => Number(a.price || 0) - Number(b.price || 0)
        );

      case 'price-high':
        return sorted.sort(
          (a, b) => Number(b.price || 0) - Number(a.price || 0)
        );

      case 'rating':
        return sorted.sort((a, b) => {
          const ratingA = ratings[a._id]?.averageRating || 0;
          const ratingB = ratings[b._id]?.averageRating || 0;

          if (ratingA !== ratingB) {
            return ratingB - ratingA;
          }

          return (
            (ratings[b._id]?.reviewCount || 0) -
            (ratings[a._id]?.reviewCount || 0)
          );
        });

      case 'newest':
      default:
        return sorted.sort(
          (a, b) =>
            new Date(b.createdAt || 0) -
            new Date(a.createdAt || 0)
        );
    }
  }, [results, sortBy, ratings]);

  return (
    <div className="min-h-screen bg-[#F7F5EF] pt-24">
      <Header />

      <main className="mx-auto max-w-screen-2xl px-4 py-8 md:px-8">

        {/* Page heading */}
        <div className="mb-8">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D6BC83] bg-[#EAF0EA] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#164B36]">
            <Search size={14} />
            Explore Nestopia
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-[#164B36] md:text-4xl">
            Find Your Perfect Stay
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#777264] md:text-base">
            Discover comfortable places, explore beautiful destinations
            and find a stay that feels like home.
          </p>
        </div>

        {/* Search and filters */}
        <section className="mb-10 rounded-2xl border border-[#E7E1D5] bg-white p-4 shadow-sm md:p-6">
          <div className="mb-4 flex items-center gap-2">
            <SlidersHorizontal
              size={19}
              className="text-[#A88A52]"
            />
            <h2 className="font-semibold text-[#164B36]">
              Search and Filter Stays
            </h2>
          </div>

          <SearchBar />
        </section>

        {/* Results section */}
        <section>
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

            <div>
              <h2 className="text-2xl font-bold text-[#164B36]">
                Available Stays
              </h2>

              <p className="mt-2 text-sm text-[#777264]">
                {loading
                  ? 'Finding accommodations...'
                  : `${sortedPlaces.length} accommodation(s) found`}
              </p>
            </div>

            {/* Sorting */}
            <div className="flex items-center gap-3">
              <ArrowUpDown
                size={17}
                className="text-[#A88A52]"
              />

              <label
                htmlFor="sort-places"
                className="whitespace-nowrap text-sm font-semibold text-[#164B36]"
              >
                Sort by:
              </label>

              <select
                id="sort-places"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="my-0 rounded-xl border border-[#DED8CC] bg-white px-3 py-2.5 text-sm text-[#164B36] outline-none transition focus:border-[#164B36] focus:ring-2 focus:ring-[#164B36]/10"
              >
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {/* Loading */}
          {loading ? (
            <div className="relative min-h-[250px] py-16">
              <Spinner />
            </div>

          ) : sortedPlaces.length > 0 ? (

            /* Accommodation cards */
            <div className="grid grid-cols-1 justify-items-center gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {sortedPlaces.map((place) => (
                <PlaceCard
                  place={place}
                  key={place._id}
                />
              ))}
            </div>

          ) : (

            /* No results */
            <div className="rounded-2xl border border-[#E7E1D5] bg-white px-5 py-20 text-center shadow-sm">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF0EA]">
                <Search
                  size={30}
                  className="text-[#164B36]"
                />
              </div>

              <h2 className="text-2xl font-bold text-[#164B36]">
                No Stays Found
              </h2>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#777264]">
                We couldn't find any accommodations matching your
                search. Try another location or adjust your price
                and guest filters.
              </p>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default SearchResultsPage;
