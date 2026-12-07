
import { Link, useLocation } from 'react-router-dom';

const AccountNav = () => {
  const { pathname } = useLocation();

  const subpage = pathname.split('/')[2] || 'profile';

  const linkClasses = (type) => {
    const baseClasses =
      'flex min-w-0 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 py-3 text-xs font-semibold transition-all duration-300 sm:flex-none sm:px-5 sm:text-sm';

    if (type === subpage) {
      return `${baseClasses} bg-[#164B36] text-white shadow-md shadow-[#164B36]/20`;
    }

    return `${baseClasses} border border-[#E5E0D5] bg-white text-[#536158] hover:border-[#164B36] hover:bg-[#EAF0EA] hover:text-[#164B36]`;
  };

  const iconClass = 'h-5 w-5 shrink-0';

  const links = [
    {
      id: 'profile',
      label: 'My Profile',
      to: '/account',
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
        />
      ),
    },
    {
      id: 'bookings',
      label: 'My Bookings',
      to: '/account/bookings',
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
        />
      ),
    },
    {
      id: 'places',
      label: 'My Accommodations',
      to: '/account/places',
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205l3 1m1.5.5l-1.5-.5M6.75 7.364V3h-3v18m3-13.636l10.5-3.819"
        />
      ),
    },
    {
      id: 'wishlist',
      label: 'My Wishlist',
      to: '/account/wishlist',
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21.435 6.582a5.5 5.5 0 00-7.778 0L12 8.239l-1.657-1.657a5.5 5.5 0 00-7.778 7.778l1.657 1.657L12 21.795l7.778-7.778 1.657-1.657a5.5 5.5 0 000-7.778z"
        />
      ),
    },
  ];

  return (
    <div className="mx-auto mb-8 mt-24 w-full max-w-6xl px-3 sm:px-6 lg:px-8">
      <nav
        aria-label="Account navigation"
        className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-[#E8E3D8] bg-[#FFFDF8] p-3 shadow-sm sm:gap-3 sm:p-5"
      >
        {links.map((link) => {
          const isActive = subpage === link.id;

          return (
            <Link
              key={link.id}
              to={link.to}
              aria-current={isActive ? 'page' : undefined}
              className={linkClasses(link.id)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.7}
                stroke="currentColor"
                className={iconClass}
                aria-hidden="true"
              >
                {link.icon}
              </svg>

              {link.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default AccountNav;
