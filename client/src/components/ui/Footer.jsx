
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const footerSections = [
    {
      title: 'Support',
      links: [
        { label: 'Help Center', to: '/help-center' },
        { label: 'Safety Information', to: '/safety' },
        { label: 'Cancellation Policy', to: '/cancellation-policy' },
        { label: 'Guest Support', to: '/guest-support' },
        { label: 'Report an Issue', to: '/report-issue' },
      ],
    },
    {
      title: 'Hosting',
      links: [
        { label: 'List Your Property', to: '/account/places/new' },
        { label: 'Host Resources', to: '/host-resources' },
        { label: 'Hosting Guidelines', to: '/hosting-guidelines' },
        { label: 'Property Management', to: '/property-management' },
        { label: 'Community', to: '/community' },
      ],
    },
    {
      title: 'Nestopia',
      links: [
        { label: 'About Us', to: '/about' },
        { label: 'Our Features', href: '/#features' },
        { label: 'Contact Us', to: '/contact' },
        { label: 'Privacy Policy', to: '/privacy-policy' },
        { label: 'Terms & Conditions', to: '/terms' },
      ],
    },
  ];

  return (
    <footer className="w-full bg-[#0D3025] text-[#FFFDF8]">
      <div className="mx-auto max-w-screen-xl px-5 pb-7 pt-10 sm:px-6 sm:pt-12">

        {/* Brand */}
        <div className="mb-9">
          <Link to="/" className="flex w-fit items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D6BC83] text-xl font-bold text-[#0D3025] shadow-sm">
              N
            </div>

            <span className="text-2xl font-bold tracking-wide">
              Nestopia
            </span>
          </Link>

          <p className="mt-4 max-w-md text-sm leading-7 text-[#D8E3DA]">
            Discover beautiful places, enjoy comfortable stays, and
            feel at home wherever your journey takes you.
          </p>
        </div>

        {/* Footer links */}
        <div className="grid grid-cols-1 gap-8 border-t border-[#426354] py-8 sm:grid-cols-2 md:grid-cols-3 md:gap-10">

          {footerSections.map((section) => (
            <div key={section.title} className="flex flex-col gap-3">
              <h3 className="mb-1 text-base font-bold text-[#D6BC83]">
                {section.title}
              </h3>

              {section.links.map((link) =>
                link.href ? (
                  <a
                    key={link.label}
                    href={link.href}
                    className="w-fit text-sm text-[#E5EAE5] transition-colors duration-200 hover:text-[#D6BC83]"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.label}
                    to={link.to}
                    className="w-fit text-sm text-[#E5EAE5] transition-colors duration-200 hover:text-[#D6BC83]"
                  >
                    {link.label}
                  </Link>
                )
              )}
            </div>
          ))}

        </div>

        {/* Bottom section */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-[#426354] pt-7 md:flex-row">

          <div className="flex flex-wrap items-center justify-center gap-5 text-sm font-medium text-[#F5EBD6]">
            <span>English (IN)</span>
            <span className="text-[#D6BC83]">₹ INR</span>
          </div>

          <div className="flex flex-col items-center gap-4 text-center md:flex-row md:gap-7">
            <p className="text-sm text-[#D8E3DA]">
              © 2026 Nestopia. All rights reserved.
            </p>

            <Link
  to="/sitemap"
  className="text-sm text-[#D8E3DA] transition-colors hover:text-[#D6BC83]"
>
  Sitemap
</Link>
          </div>
        </div>

        {/* Tagline */}
        <div className="mt-8 border-t border-[#426354]/60 pt-6 text-center">
          <p className="text-sm font-medium tracking-wide text-[#D6BC83]">
            Nestopia – Find Your Place. Feel at Home.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
