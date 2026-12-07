
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const SearchBar = ({ compact = false }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const currentParams = new URLSearchParams(location.search);

  const [searchText, setSearchText] = useState(
    currentParams.get('keyword') || ''
  );
  const [minPrice, setMinPrice] = useState(
    currentParams.get('minPrice') || ''
  );
  const [maxPrice, setMaxPrice] = useState(
    currentParams.get('maxPrice') || ''
  );
  const [guests, setGuests] = useState(
    currentParams.get('guests') || ''
  );

  const handleSearch = (event) => {
    event.preventDefault();

    if (
      minPrice !== '' &&
      maxPrice !== '' &&
      Number(minPrice) > Number(maxPrice)
    ) {
      alert('Minimum price cannot be greater than maximum price.');
      return;
    }

    if (Number(minPrice) < 0 || Number(maxPrice) < 0) {
      alert('Price cannot be negative.');
      return;
    }

    if (guests !== '' && Number(guests) < 1) {
      alert('Number of guests must be at least 1.');
      return;
    }

    const params = new URLSearchParams();

    params.set('keyword', searchText.trim() || 'all');

    if (minPrice !== '') params.set('minPrice', minPrice);
    if (maxPrice !== '') params.set('maxPrice', maxPrice);
    if (guests !== '') params.set('guests', guests);

    navigate(`/search?${params.toString()}`);
  };

  const handleReset = () => {
    setSearchText('');
    setMinPrice('');
    setMaxPrice('');
    setGuests('');

    navigate('/search?keyword=all');
  };

  const inputStyle =
    'w-full rounded-xl border border-[#E5E0D5] bg-[#FFFDF8] px-4 py-3 text-sm text-[#164B36] outline-none transition focus:border-[#164B36] focus:ring-2 focus:ring-[#164B36]/10';

  const labelStyle =
    'mb-2 block text-sm font-semibold text-[#164B36]';

  return (
    <form
      onSubmit={handleSearch}
      className={`mx-auto w-full border border-[#E8E1D3] bg-white ${
        compact
          ? 'max-w-3xl rounded-full p-2 shadow-xl'
          : 'max-w-5xl rounded-2xl p-5 shadow-lg sm:p-7'
      }`}
    >
      {compact ? (
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF0EA] text-[#A88A52]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="h-5 w-5"
            >
              <circle cx="11" cy="11" r="7" />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m20 20-4-4"
              />
            </svg>
          </div>

          <input
            type="search"
            placeholder="Search accommodation or location..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="min-w-0 flex-1 rounded-full border-0 bg-transparent px-2 py-3 text-sm text-[#164B36] outline-none focus:ring-0 md:text-base"
          />

          <button
            type="submit"
            className="shrink-0 rounded-full bg-[#164B36] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#123D2F] sm:px-7"
          >
            Search
          </button>
        </div>
      ) : (
        <>
          <div className="mb-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#A88A52]">
              Discover your next destination
            </p>

            <h2 className="text-2xl font-bold text-[#164B36]">
              Find your perfect stay
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Search comfortable accommodations that suit your needs.
            </p>
          </div>

          <div className="mb-5">
            <label className={labelStyle}>
              Destination or accommodation name
            </label>

            <input
              type="search"
              placeholder="Where would you like to stay?"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className={inputStyle}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div>
              <label className={labelStyle}>
                Minimum Price (₹)
              </label>

              <input
                type="number"
                min="0"
                placeholder="Minimum price"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className={inputStyle}
              />
            </div>

            <div>
              <label className={labelStyle}>
                Maximum Price (₹)
              </label>

              <input
                type="number"
                min="0"
                placeholder="Maximum price"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className={inputStyle}
              />
            </div>

            <div>
              <label className={labelStyle}>
                Number of Guests
              </label>

              <input
                type="number"
                min="1"
                placeholder="Enter guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className={inputStyle}
              />
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-full bg-[#164B36] px-8 py-3 font-semibold text-white shadow-md transition hover:bg-[#123D2F]"
            >
              Search Accommodations
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="rounded-full border border-[#D6BC83] bg-[#FFFDF8] px-8 py-3 font-semibold text-[#164B36] transition hover:bg-[#F2EBDD]"
            >
              Reset Filters
            </button>
          </div>
        </>
      )}
    </form>
  );
};

export default SearchBar;
