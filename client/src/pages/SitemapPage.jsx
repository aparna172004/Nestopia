
import React from 'react';
import { Link } from 'react-router-dom';
import { Map, Home, User, ShieldCheck, HelpCircle } from 'lucide-react';

const sitemapSections = [
  {
    title: 'Explore Nestopia',
    icon: Home,
    links: [
      { label: 'Home', to: '/' },
      { label: 'Search Stays', to: '/search?keyword=all' },
      { label: 'List Your Property', to: '/account/places/new' },
    ],
  },
  {
    title: 'Your Account',
    icon: User,
    links: [
      { label: 'Login', to: '/login' },
      { label: 'Register', to: '/register' },
      { label: 'My Profile', to: '/account' },
      { label: 'My Trips', to: '/account/bookings' },
      { label: 'Wishlist', to: '/account/wishlist' },
    ],
  },
  {
    title: 'Support',
    icon: HelpCircle,
    links: [
      { label: 'Help Center', to: '/help-center' },
      { label: 'Safety Information', to: '/safety' },
      { label: 'Cancellation Policy', to: '/cancellation-policy' },
      { label: 'Guest Support', to: '/guest-support' },
      { label: 'Report an Issue', to: '/report-issue' },
    ],
  },
  {
    title: 'About and Policies',
    icon: ShieldCheck,
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Our Features', to: '/#features' },
      { label: 'Contact Us', to: '/contact' },
      { label: 'Privacy Policy', to: '/privacy-policy' },
      { label: 'Terms & Conditions', to: '/terms' },
    ],
  },
];

const SitemapPage = () => {
  return (
    <div className="min-h-screen bg-[#F7F5EF] px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-5xl">

        <div className="mb-10 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#164B36] text-[#D6BC83]">
            <Map size={30} />
          </div>

          <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-[#A17C43]">
            Discover Nestopia
          </p>

          <h1 className="text-3xl font-bold text-[#164B36] sm:text-4xl">
            Sitemap
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#6B746D] sm:text-base">
            Find your way around Nestopia. Explore our pages,
            account features, and helpful resources.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {sitemapSections.map((section) => {
            const Icon = section.icon;

            return (
              <section
                key={section.title}
                className="rounded-2xl border border-[#E8E1D2] bg-white p-6 shadow-sm"
              >
                <div className="mb-5 flex items-center gap-3 border-b border-[#EEEAE0] pb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF0EA] text-[#164B36]">
                    <Icon size={21} />
                  </div>

                  <h2 className="text-lg font-bold text-[#164B36]">
                    {section.title}
                  </h2>
                </div>

                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="inline-flex items-center text-sm font-medium text-[#536158] transition-colors hover:translate-x-1 hover:text-[#A17C43]"
                      >
                        {link.label}
                        <span className="ml-2">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl bg-[#164B36] px-7 py-3 font-semibold text-white transition hover:bg-[#0D3025]"
          >
            Back to Home
          </Link>
        </div>

      </div>
    </div>
  );
};

export default SitemapPage;
