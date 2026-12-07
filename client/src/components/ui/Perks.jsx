
import React from 'react';

const perkOptions = [
  { name: 'wifi', label: 'High-speed Wi-Fi', icon: '⌁', description: 'Fast internet access' },
  { name: 'parking', label: 'Free parking', icon: 'P', description: 'Dedicated parking space' },
  { name: 'ac', label: 'Air conditioning', icon: '❄', description: 'Cool and comfortable rooms' },
  { name: 'kitchen', label: 'Fully equipped kitchen', icon: '♨', description: 'Cook your own meals' },
  { name: 'balcony', label: 'Private balcony', icon: '⌂', description: 'Enjoy outdoor space' },
  { name: 'smartTv', label: 'Smart TV', icon: '▣', description: 'Entertainment and OTT' },
  { name: 'kingBed', label: 'Premium king-size bed', icon: '▤', description: 'Comfortable sleeping space' },
  { name: 'rainfallShower', label: 'Rainfall shower', icon: '♧', description: 'Modern bathroom facility' },
  { name: 'washingMachine', label: 'Washing machine', icon: '◉', description: 'Laundry facilities' },
  { name: 'security', label: '24/7 security', icon: '♙', description: 'Secure property access' },
  { name: 'workspace', label: 'Dedicated workspace', icon: '▥', description: 'Work-friendly setup' },
  { name: 'pets', label: 'Pets allowed', icon: '♡', description: 'Pet-friendly accommodation' },
  { name: 'enterence', label: 'Private entrance', icon: '↗', description: 'Independent entry' },
  { name: 'radio', label: 'Radio', icon: '♫', description: 'Music and audio' },
];

const Perks = ({ selected = [], handleFormData }) => {
  const selectedPerks = Array.isArray(selected) ? selected : [];

  return (
    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {perkOptions.map((perk) => {
        const isSelected = selectedPerks.includes(perk.name);

        return (
          <label
            key={perk.name}
            className={`group flex min-w-0 cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-all duration-200 ${
              isSelected
                ? 'border-[#164B36] bg-[#EAF0EA] shadow-sm'
                : 'border-[#E8E4D9] bg-white hover:border-[#D6BC83] hover:bg-[#F7F5EF]'
            }`}
          >
            <input
              type="checkbox"
              name={perk.name}
              checked={isSelected}
              onChange={handleFormData}
              className="mt-1 h-4 w-4 shrink-0 accent-[#164B36]"
            />

            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg font-bold transition-colors ${
                isSelected
                  ? 'bg-[#164B36] text-white'
                  : 'bg-[#F7F5EF] text-[#A17C43] group-hover:bg-[#EAF0EA]'
              }`}
            >
              {perk.icon}
            </span>

            <span className="min-w-0">
              <span className="block text-sm font-bold text-[#164B36]">
                {perk.label}
              </span>
              <span className="mt-1 block text-xs text-gray-500">
                {perk.description}
              </span>
            </span>
          </label>
        );
      })}
    </div>
  );
};

export default Perks;
