
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ShieldCheck,
  Headphones,
  Home,
  Users,
  FileText,
  MessageCircle,
  AlertCircle,
  Heart,
  CalendarCheck,
  BookOpen,
  Info,
} from 'lucide-react';

const pageContent = {
  about: {
    title: 'About Nestopia',
    subtitle: 'Find Your Place. Feel at Home.',
    icon: Info,
    sections: [
      {
        heading: 'Welcome to Nestopia',
        text: 'Nestopia is an accommodation booking platform designed to help guests discover comfortable places to stay and help property owners showcase their properties.',
      },
      {
        heading: 'Our Mission',
        text: 'Our goal is to make discovering and booking accommodation simple, convenient and welcoming for everyone.',
      },
      {
        heading: 'What We Offer',
        text: 'Explore property listings, compare prices, read guest reviews, save favourite stays and manage your bookings in one place.',
      },
    ],
  },

  help: {
    title: 'Help Center',
    subtitle: 'Find answers to common questions.',
    icon: Headphones,
    sections: [
      {
        heading: 'Finding a Property',
        text: 'Use the search bar and filters to explore available properties based on location, price and guest capacity.',
      },
      {
        heading: 'Managing Bookings',
        text: 'Sign in and visit your account bookings section to view your booking information and available cancellation options.',
      },
      {
        heading: 'Account Assistance',
        text: 'Make sure you use the correct login details when accessing your Nestopia account.',
      },
    ],
  },

  safety: {
    title: 'Safety Information',
    subtitle: 'A comfortable stay starts with responsible choices.',
    icon: ShieldCheck,
    sections: [
      {
        heading: 'Before Booking',
        text: 'Read the property description, amenities, house rules and guest reviews before making a booking.',
      },
      {
        heading: 'During Your Stay',
        text: 'Follow the property rules, protect your personal belongings and communicate respectfully with the property host.',
      },
      {
        heading: 'Report Concerns',
        text: 'If you notice suspicious activity or a property-related safety concern, contact the appropriate local authorities when necessary and report the issue to Nestopia.',
      },
    ],
  },

  cancellation: {
    title: 'Cancellation Policy',
    subtitle: 'Understand your booking cancellation options.',
    icon: CalendarCheck,
    sections: [
      {
        heading: 'Cancelling a Booking',
        text: 'Guests can visit their bookings section and use the cancellation option when it is available.',
      },
      {
        heading: 'Cancellation Status',
        text: 'After submitting a cancellation request, check your booking details to see the updated booking status.',
      },
      {
        heading: 'Important Information',
        text: 'Cancellation eligibility, deadlines and any applicable charges should be checked against the terms shown for the particular booking. Contact Nestopia support if you need clarification.',
      },
    ],
  },

  'guest-support': {
    title: 'Guest Support',
    subtitle: 'We want your booking experience to be smooth.',
    icon: MessageCircle,
    sections: [
      {
        heading: 'Booking Questions',
        text: 'Review your booking details in your account before seeking assistance.',
      },
      {
        heading: 'Property Questions',
        text: 'Check the property description, amenities and address for information about your stay.',
      },
      {
        heading: 'Need More Help?',
        text: 'Use the Report an Issue page to describe a problem that needs attention.',
      },
    ],
  },

  'report-issue': {
    title: 'Report an Issue',
    subtitle: 'Help us improve the Nestopia experience.',
    icon: AlertCircle,
    sections: [
      {
        heading: 'What Can You Report?',
        text: 'You can report incorrect property information, technical problems, suspicious listings or other concerns related to the platform.',
      },
      {
        heading: 'What to Include',
        text: 'Describe the issue clearly and include the relevant property or booking information. Do not share passwords or sensitive payment details.',
      },
      {
        heading: 'Next Steps',
        text: 'Nestopia support arrangements should be used to review and address reported concerns. This page currently provides guidance and does not submit a report automatically.',
      },
    ],
  },

  'host-resources': {
    title: 'Host Resources',
    subtitle: 'Make your property listing stand out.',
    icon: BookOpen,
    sections: [
      {
        heading: 'Create Your Listing',
        text: 'Add a clear property title, accurate address, detailed description and useful amenities.',
      },
      {
        heading: 'Upload Quality Photos',
        text: 'Use bright, clear and genuine photographs that accurately represent your accommodation.',
      },
      {
        heading: 'Manage Your Property',
        text: 'Use your account section to review and update the properties you have listed.',
      },
    ],
  },

  'hosting-guidelines': {
    title: 'Hosting Guidelines',
    subtitle: 'Create a welcoming experience for guests.',
    icon: Home,
    sections: [
      {
        heading: 'Accurate Information',
        text: 'Provide correct details about property facilities, capacity, location and pricing.',
      },
      {
        heading: 'Cleanliness and Comfort',
        text: 'Keep the accommodation clean, safe and ready for guests.',
      },
      {
        heading: 'Respectful Communication',
        text: 'Communicate politely and provide clear information about check-in, check-out and house rules.',
      },
    ],
  },

  'property-management': {
    title: 'Property Management',
    subtitle: 'Keep your property information up to date.',
    icon: Home,
    sections: [
      {
        heading: 'Manage Listings',
        text: 'Visit the property management section of your account to view and edit your listings.',
      },
      {
        heading: 'Update Property Details',
        text: 'Keep your photographs, description, amenities, guest capacity and nightly price accurate.',
      },
      {
        heading: 'Manage Bookings',
        text: 'Review booking information regularly so you can plan your accommodation availability.',
      },
    ],
  },

  community: {
    title: 'Nestopia Community',
    subtitle: 'A welcoming experience for guests and hosts.',
    icon: Users,
    sections: [
      {
        heading: 'For Guests',
        text: 'Share honest reviews and treat properties and hosts respectfully.',
      },
      {
        heading: 'For Hosts',
        text: 'Provide accurate listings and create comfortable stays for your guests.',
      },
      {
        heading: 'Our Values',
        text: 'We encourage trust, transparency, respect and responsible participation across the platform.',
      },
    ],
  },

  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Your privacy matters to Nestopia.',
    icon: ShieldCheck,
    sections: [
      {
        heading: 'Information We Collect',
        text: 'The platform may process information you provide, such as account details, property information, bookings and reviews.',
      },
      {
        heading: 'How Information Is Used',
        text: 'Information may be used to provide platform features, manage accounts and bookings, maintain security and improve the service.',
      },
      {
        heading: 'Protecting Your Information',
        text: 'Keep your account credentials private. Do not share passwords or sensitive personal information in reviews or issue reports.',
      },
      {
        heading: 'Policy Notice',
        text: 'This is an introductory privacy notice, not a complete legal policy. The final policy must accurately describe the information collected, storage, sharing, retention and applicable privacy rights.',
      },
    ],
  },

  terms: {
    title: 'Terms & Conditions',
    subtitle: 'Guidelines for using the Nestopia platform.',
    icon: FileText,
    sections: [
      {
        heading: 'Using Nestopia',
        text: 'Users are expected to provide accurate information and use the platform responsibly.',
      },
      {
        heading: 'Bookings and Listings',
        text: 'Guests should review property information before booking. Hosts should ensure their listings and prices are accurate.',
      },
      {
        heading: 'Account Responsibility',
        text: 'Users are responsible for maintaining the confidentiality of their account credentials and activity.',
      },
      {
        heading: 'Terms Notice',
        text: 'This is a general introduction, not a complete legal agreement. Final terms should be reviewed and approved before the platform is publicly launched.',
      },
    ],
  },
};

const FooterInfoPage = ({ page }) => {
  const navigate = useNavigate();
  const content = pageContent[page];

  if (!content) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F5EF] px-5">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#164B36]">
            Page not found
          </h1>
          <Link
            to="/"
            className="mt-4 inline-block text-[#A17C43] underline"
          >
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  const PageIcon = content.icon;

  return (
    <div className="min-h-screen bg-[#F7F5EF] px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-4xl">

        {/* Back button */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#D6BC83] bg-white px-4 py-2 text-sm font-semibold text-[#164B36] transition hover:bg-[#EAF0EA]"
        >
          <ArrowLeft size={17} />
          Go Back
        </button>

        {/* Main heading */}
        <div className="rounded-3xl bg-[#0D3025] px-6 py-10 text-center shadow-lg sm:px-12 sm:py-14">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D6BC83] text-[#0D3025]">
            <PageIcon size={32} />
          </div>

          <h1 className="mt-5 text-3xl font-bold text-white sm:text-4xl">
            {content.title}
          </h1>

          <p className="mt-3 text-sm leading-7 text-[#E1E9E2] sm:text-base">
            {content.subtitle}
          </p>
        </div>

        {/* Information sections */}
        <div className="mt-8 space-y-5">
          {content.sections.map((section, index) => (
            <section
              key={section.heading}
              className="rounded-2xl border border-[#E8E2D5] bg-white p-5 shadow-sm sm:p-7"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF0EA] text-sm font-bold text-[#164B36]">
                  {index + 1}
                </span>

                <div className="min-w-0">
                  <h2 className="text-lg font-bold text-[#164B36]">
                    {section.heading}
                  </h2>

                  <p className="mt-2 break-words text-sm leading-7 text-gray-600 sm:text-base">
                    {section.text}
                  </p>
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* Bottom navigation */}
        <div className="mt-8 rounded-2xl border border-[#D6BC83] bg-[#EAF0EA] p-6 text-center">
          <Heart className="mx-auto text-[#A17C43]" size={25} />

          <p className="mt-3 font-semibold text-[#164B36]">
            Nestopia – Find Your Place. Feel at Home.
          </p>

          <Link
            to="/"
            className="mt-4 inline-flex rounded-full bg-[#164B36] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0D3025]"
          >
            Explore Nestopia
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FooterInfoPage;
