
import React from 'react';

const amenities = [
  { name: 'High-speed Wi-Fi', value: 'wifi', icon: '⌁' },
  { name: 'Free parking', value: 'parking', icon: 'P' },
  { name: 'Air conditioning', value: 'ac', icon: '❄' },
  { name: 'Fully equipped kitchen', value: 'kitchen', icon: '♨' },
  { name: 'Private balcony', value: 'balcony', icon: '⌂' },
  { name: 'Smart TV', value: 'smartTv', legacy: 'tv', icon: '▣' },
  { name: 'Premium king-size bed', value: 'kingBed', icon: '▤' },
  { name: 'Rainfall shower', value: 'rainfallShower', icon: '♧' },
  { name: 'Washing machine', value: 'washingMachine', icon: '◉' },
  { name: '24/7 security', value: 'security', icon: '♙' },
  { name: 'Dedicated workspace', value: 'workspace', icon: '▥' },
  { name: 'Pets allowed', value: 'pets', icon: '♡' },
  { name: 'Private entrance', value: 'enterence', icon: '↗' },
  { name: 'Radio', value: 'radio', icon: '♫' },
];

const PerksWidget = ({ perks = [] }) => {
  const selectedPerks = Array.isArray(perks) ? perks : [];

  const availableCount = amenities.filter(
    (amenity) =>
      selectedPerks.includes(amenity.value) ||
      (amenity.legacy && selectedPerks.includes(amenity.legacy))
  ).length;

  return (
    <section className="mt-8 min-w-0 border-t border-[#E8E1D3] pt-7">
      {/* Heading */}
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A17C43]">
          Comfort & convenience
        </p>

        <h2 className="mt-2 text-2xl font-bold text-[#164B36] sm:text-3xl">
          What this place offers
        </h2>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          Explore the amenities available during your stay.
        </p>

        <p className="mt-3 inline-flex items-center rounded-full border border-[#DCE7DE] bg-[#F2F6F1] px-3 py-1.5 text-xs font-semibold text-[#164B36]">
          {availableCount} of {amenities.length} amenities available
        </p>
      </div>

      {/* Amenities Grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {amenities.map((amenity) => {
          const available =
            selectedPerks.includes(amenity.value) ||
            (amenity.legacy &&
              selectedPerks.includes(amenity.legacy));

          return (
            <div
              key={amenity.value}
              className={`flex min-w-0 items-center gap-3 rounded-xl border p-3 transition-all duration-200 sm:gap-4 sm:p-4 ${
                available
                  ? 'border-[#DCE7DE] bg-[#F2F6F1] hover:border-[#164B36]'
                  : 'border-[#EAE6DE] bg-[#FAF9F6]'
              }`}
            >
              {/* Icon */}
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xl font-semibold sm:h-11 sm:w-11 ${
                  available
                    ? 'bg-[#164B36] text-[#D6BC83]'
                    : 'bg-[#EAE8E2] text-gray-400'
                }`}
              >
                {amenity.icon}
              </div>

              {/* Amenity Details */}
              <div className="min-w-0 flex-1">
                <p
                  className={`break-words text-sm font-semibold sm:text-base ${
                    available
                      ? 'text-[#164B36]'
                      : 'text-gray-500'
                  }`}
                >
                  {amenity.name}
                </p>

                <p className="mt-0.5 text-xs text-gray-500">
                  {available ? 'Available at this stay' : 'Not available'}
                </p>
              </div>

              {/* Availability Indicator */}
              {available ? (
                <span
                  aria-label="Available"
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#DCE7DE] text-sm font-bold text-[#164B36]"
                >
                  ✓
                </span>
              ) : (
                <span
                  aria-label="Unavailable"
                  className="h-2 w-2 shrink-0 rounded-full bg-gray-300"
                />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default PerksWidget;
