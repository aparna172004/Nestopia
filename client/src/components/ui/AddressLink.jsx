
import React from 'react';

const AddressLink = ({ placeAddress, className = '' }) => {
  if (!placeAddress) {
    return null;
  }

  return (
    <a
      className={`group inline-flex items-center gap-2 rounded-xl text-sm font-semibold text-[#164B36] transition-colors hover:text-[#A88A52] ${className}`}
      href={`https://maps.google.com/?q=${encodeURIComponent(placeAddress)}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF0EA] text-[#A88A52] transition-colors group-hover:bg-[#164B36] group-hover:text-white">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.7}
          stroke="currentColor"
          className="h-5 w-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
          />
        </svg>
      </span>

      <span className="break-words underline decoration-[#D6BC83] underline-offset-4 group-hover:decoration-[#164B36]">
        {placeAddress}
      </span>
    </a>
  );
};

export default AddressLink;
