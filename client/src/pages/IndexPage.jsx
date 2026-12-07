
import { useMemo, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

import { usePlaces } from '../../hooks';

import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import Spinner from '@/components/ui/Spinner';
import PlaceCard from '@/components/ui/PlaceCard';
import SearchBar from '@/components/ui/SearchBar';

const IndexPage = () => {
  const { places = [], loading } = usePlaces();
  const navigate = useNavigate();
  const location = useLocation();

  // Scroll to the requested homepage section
  useEffect(() => {
    if (location.hash === '#features' && !loading) {
      const timer = setTimeout(() => {
        const featuresSection = document.getElementById('features');

        if (featuresSection) {
          featuresSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [location.hash, loading]);

  const featuredPlaces = useMemo(() => {
  return [...places].sort(
    (a, b) =>
      new Date(b.createdAt || 0) -
      new Date(a.createdAt || 0)
  );
}, [places]);

  const exploreStays = () => {
    navigate('/search?keyword=all');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F7F5EF] pt-24">
        <Header />
        <div className="flex justify-center py-24">
          <Spinner />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F5EF] pt-20">
      <Header />

      <main>

        {/* HERO SECTION */}
        <section className="mx-auto max-w-screen-2xl px-4 pt-8 md:px-8">
          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#164B36] via-[#123D2F] to-[#0D3025] px-5 py-16 shadow-xl shadow-[#164B36]/10 md:px-12 md:py-24">

            <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full border border-[#D6BC83]/20" />
            <div className="pointer-events-none absolute -right-10 -top-14 h-60 w-60 rounded-full border border-[#D6BC83]/20" />
            <div className="pointer-events-none absolute -bottom-36 -left-20 h-72 w-72 rounded-full bg-[#D6BC83]/5" />

            <div className="relative z-10 mx-auto max-w-4xl text-center">

              <span className="inline-flex items-center gap-2 rounded-full border border-[#D6BC83]/40 bg-white/10 px-5 py-2 text-sm font-semibold tracking-wide text-[#E8D7AE] backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-[#D6BC83]" />
                WELCOME TO NESTOPIA
              </span>

              <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
                Find Your Place.
                <br />
                <span className="font-serif font-medium italic text-[#D6BC83]">
                  Feel at Home.
                </span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#E4EAE4] md:text-xl">
                Discover beautiful accommodations, explore
                wonderful destinations and find a stay that
                feels just like home.
              </p>

              <div className="mx-auto mt-10 max-w-3xl rounded-2xl bg-white p-2 shadow-2xl shadow-black/20">
                <SearchBar compact />
              </div>

              <p className="mt-5 text-sm text-[#D5DED6]">
                Search by destination or accommodation name
              </p>
            </div>
          </div>
        </section>

        {/* FEATURED STAYS */}
        <section className="mx-auto max-w-screen-2xl px-4 py-20 md:px-8">

          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#A17C43]">
                EXPLORE NESTOPIA
              </p>

              <h2 className="text-3xl font-bold tracking-tight text-[#193C2E] md:text-4xl">
                Featured Stays
              </h2>

              <p className="mt-3 max-w-xl leading-relaxed text-[#68766D]">
                Discover handpicked accommodations for
                comfortable and memorable journeys.
              </p>
            </div>

            <button
              type="button"
              onClick={exploreStays}
              className="w-fit rounded-full border border-[#164B36] px-7 py-3 text-sm font-semibold text-[#164B36] transition-all duration-300 hover:bg-[#164B36] hover:text-white"
            >
              View All Stays →
            </button>
          </div>

          {featuredPlaces.length > 0 ? (
            <div className="grid grid-cols-1 justify-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {featuredPlaces.map((place) => (
                <PlaceCard
                  place={place}
                  key={place._id}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-[#D9D4C5] bg-white px-5 py-20 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF0EA] text-3xl">
                🏡
              </div>

              <h3 className="mt-5 text-xl font-semibold text-[#193C2E]">
                No stays available yet
              </h3>

              <p className="mx-auto mt-3 max-w-md text-[#68766D]">
                New accommodations will appear here when
                hosts add their properties.
              </p>
            </div>
          )}
        </section>

        {/* WHY CHOOSE NESTOPIA */}
        <section
          id="features"
          className="scroll-mt-24 border-y border-[#E9E4D8] bg-[#F0EEE5] py-20"
        >
          <div className="mx-auto max-w-screen-2xl px-4 md:px-8">

            <div className="mb-12 text-center">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#A17C43]">
                THE NESTOPIA EXPERIENCE
              </p>

              <h2 className="text-3xl font-bold tracking-tight text-[#193C2E] md:text-4xl">
                More Than Just a Stay
              </h2>

              <p className="mt-4 text-[#68766D]">
                Everything you need for a comfortable journey.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 md:grid-cols-3">

              {/* Feature 1 */}
              <div className="group rounded-3xl border border-[#EAE5D9] bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#164B36]/10">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF0EA] text-3xl transition group-hover:bg-[#164B36]">
                  <span className="transition group-hover:scale-110 group-hover:grayscale">
                    🏡
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#193C2E]">
                  Comfortable Stays
                </h3>

                <p className="mt-4 leading-relaxed text-[#748077]">
                  Explore accommodations designed to make
                  you feel comfortable wherever you travel.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="group rounded-3xl border border-[#EAE5D9] bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#164B36]/10">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F4EEDC] text-3xl transition group-hover:bg-[#D6BC83]">
                  <span className="transition group-hover:scale-110">
                    🔍
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#193C2E]">
                  Easy Discovery
                </h3>

                <p className="mt-4 leading-relaxed text-[#748077]">
                  Find suitable stays using location search,
                  price filters and guest preferences.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="group rounded-3xl border border-[#EAE5D9] bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#164B36]/10">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF0EA] text-3xl transition group-hover:bg-[#164B36]">
                  <span className="transition group-hover:scale-110">
                    ⭐
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#193C2E]">
                  Trusted Reviews
                </h3>

                <p className="mt-4 leading-relaxed text-[#748077]">
                  Read guest reviews and ratings to help
                  choose your next accommodation.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* FINAL CALL TO ACTION */}
        <section className="mx-auto max-w-screen-2xl px-4 py-20 md:px-8">
          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-[#164B36] to-[#0D3025] px-6 py-16 text-center shadow-xl shadow-[#164B36]/10 md:px-12">

            <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border border-[#D6BC83]/20" />
            <div className="pointer-events-none absolute -bottom-32 -left-16 h-64 w-64 rounded-full bg-[#D6BC83]/5" />

            <div className="relative z-10">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#D6BC83]">
                YOUR JOURNEY BEGINS HERE
              </p>

              <h2 className="text-3xl font-bold text-white md:text-5xl">
                Your Next Stay Starts Here
              </h2>

              <p className="mx-auto mt-5 max-w-xl leading-relaxed text-[#E1E9E2]">
                Explore available accommodations and discover
                the perfect place for your next journey.
              </p>

              <button
                type="button"
                onClick={exploreStays}
                className="mt-9 rounded-full bg-[#D6BC83] px-9 py-4 font-bold text-[#193C2E] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#E5D1A4] hover:shadow-xl"
              >
                Explore All Stays →
              </button>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default IndexPage;
