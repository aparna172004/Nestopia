
import React, { useEffect, useState } from 'react';

const PlaceImg = ({
  place,
  index = 0,
  className = '',
}) => {
  const [imageError, setImageError] = useState(false);

  const photo = place?.photos?.[index];

  useEffect(() => {
    setImageError(false);
  }, [photo]);

  if (!photo || imageError) {
    return (
      <div
        className={`flex items-center justify-center overflow-hidden rounded-xl bg-[#EAF0EA] text-sm font-medium text-[#164B36] ${className}`}
      >
        No image available
      </div>
    );
  }

  return (
    <div
      className={`group relative overflow-hidden rounded-xl bg-[#EAF0EA] ${className}`}
    >
      <img
        src={photo}
        alt={place?.title || 'Nestopia accommodation'}
        loading="lazy"
        onError={() => setImageError(true)}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>
  );
};

export default PlaceImg;
