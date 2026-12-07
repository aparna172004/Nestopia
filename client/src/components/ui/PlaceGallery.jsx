
import React, { useEffect, useState } from 'react';
import { X, Image, ChevronLeft, ChevronRight } from 'lucide-react';

const PlaceGallery = ({ place }) => {
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [activePhoto, setActivePhoto] = useState(0);

  const photos = Array.isArray(place?.photos)
    ? place.photos.filter(
        (photo) => typeof photo === 'string' && photo.trim() !== ''
      )
    : [];

  useEffect(() => {
    setActivePhoto(0);
    setShowAllPhotos(false);
  }, [place?._id]);

  useEffect(() => {
    if (!showAllPhotos) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setShowAllPhotos(false);
      }

      if (event.key === 'ArrowLeft' && photos.length > 1) {
        setActivePhoto((current) =>
          current === 0 ? photos.length - 1 : current - 1
        );
      }

      if (event.key === 'ArrowRight' && photos.length > 1) {
        setActivePhoto((current) =>
          current === photos.length - 1 ? 0 : current + 1
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [showAllPhotos, photos.length]);

  const openGallery = (index = 0) => {
    setActivePhoto(index);
    setShowAllPhotos(true);
  };

  const closeGallery = () => {
    setShowAllPhotos(false);
  };

  const previousPhoto = () => {
    setActivePhoto((current) =>
      current === 0 ? photos.length - 1 : current - 1
    );
  };

  const nextPhoto = () => {
    setActivePhoto((current) =>
      current === photos.length - 1 ? 0 : current + 1
    );
  };

  if (!photos.length) {
    return (
      <div className="flex h-64 items-center justify-center rounded-2xl border border-[#DCE7DE] bg-[#EAF0EA] px-4 text-center text-sm font-medium text-[#164B36]">
        No photos available for this accommodation.
      </div>
    );
  }

  return (
    <>
      {/* Full Screen Gallery */}
      {showAllPhotos && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-[#0D3025] text-white"
          role="dialog"
          aria-modal="true"
          aria-label="Property photo gallery"
        >
          {/* Gallery Header */}
          <div className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-white/10 bg-[#0D3025]/95 px-4 py-4 backdrop-blur-md md:px-10">
            <div className="min-w-0">
              <h2 className="text-lg font-bold text-white">
                Property Gallery
              </h2>
              <p className="text-xs text-[#D6BC83]">
                Explore every corner of your stay
              </p>
            </div>

            <button
              type="button"
              onClick={closeGallery}
              aria-label="Close gallery"
              className="flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#164B36] transition hover:bg-[#D6BC83]"
            >
              <X size={18} />
              Close
            </button>
          </div>

          {/* Selected Photo */}
          <div className="mx-auto max-w-6xl px-4 py-6 md:px-8">
            <div className="relative flex min-h-[250px] items-center justify-center overflow-hidden rounded-2xl bg-black md:min-h-[500px]">
              <img
                src={photos[activePhoto]}
                alt={`${place?.title || 'Accommodation'} - Photo ${activePhoto + 1}`}
                className="max-h-[75vh] w-full object-contain"
              />

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={previousPhoto}
                    aria-label="Previous photo"
                    className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#164B36] shadow-lg transition hover:bg-[#D6BC83]"
                  >
                    <ChevronLeft size={24} />
                  </button>

                  <button
                    type="button"
                    onClick={nextPhoto}
                    aria-label="Next photo"
                    className="absolute right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#164B36] shadow-lg transition hover:bg-[#D6BC83]"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}
            </div>

            <p className="mt-4 text-center text-sm text-[#D6BC83]">
              Photo {activePhoto + 1} of {photos.length}
            </p>

            {/* Thumbnail Gallery */}
            <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5">
              {photos.map((photo, index) => (
                <button
                  key={`${photo}-${index}`}
                  type="button"
                  onClick={() => setActivePhoto(index)}
                  aria-label={`View photo ${index + 1}`}
                  aria-pressed={activePhoto === index}
                  className={`overflow-hidden rounded-xl border-2 transition ${
                    activePhoto === index
                      ? 'border-[#D6BC83] opacity-100'
                      : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <img
                    src={photo}
                    alt={`Property thumbnail ${index + 1}`}
                    loading="lazy"
                    className="h-24 w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Gallery */}
      <div className="relative min-w-0">

        {/* Desktop Gallery */}
        <div className="hidden h-[430px] grid-cols-4 gap-3 overflow-hidden rounded-2xl md:grid">

          {/* Main Image */}
          <button
            type="button"
            onClick={() => openGallery(0)}
            aria-label="Open main property photo"
            className="group relative col-span-2 overflow-hidden rounded-l-2xl bg-[#EAF0EA]"
          >
            <img
              src={photos[0]}
              alt={`${place?.title || 'Accommodation'} main photo`}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent opacity-70" />
          </button>

          {/* Smaller Images */}
          <div className="col-span-2 grid grid-cols-2 grid-rows-2 gap-3">
            {photos.slice(1, 5).map((photo, index) => (
              <button
                key={`${photo}-${index}`}
                type="button"
                onClick={() => openGallery(index + 1)}
                aria-label={`Open property photo ${index + 2}`}
                className={`group relative overflow-hidden bg-[#EAF0EA] ${
                  index === 1 ? 'rounded-tr-2xl' : ''
                } ${index === 3 ? 'rounded-br-2xl' : ''}`}
              >
                <img
                  src={photo}
                  alt={`${place?.title || 'Accommodation'} photo ${index + 2}`}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-black/5 transition group-hover:bg-black/20" />
              </button>
            ))}

            {/* Empty Image Placeholders */}
            {Array.from({
              length: Math.max(0, 4 - photos.slice(1, 5).length),
            }).map((_, index) => (
              <div
                key={`empty-${index}`}
                aria-hidden="true"
                className="rounded-lg bg-[#EAF0EA]"
              />
            ))}
          </div>
        </div>

        {/* Mobile Gallery */}
        <button
          type="button"
          onClick={() => openGallery(0)}
          aria-label="Open property photo gallery"
          className="group relative block h-[280px] w-full overflow-hidden rounded-2xl bg-[#EAF0EA] md:hidden"
        >
          <img
            src={photos[0]}
            alt={`${place?.title || 'Accommodation'} main photo`}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

          <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#164B36]">
            {photos.length} photos
          </span>
        </button>

        {/* Show All Photos Button */}
        <button
          type="button"
          onClick={() => openGallery(0)}
          className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-[#D6BC83] bg-white px-4 py-2.5 text-sm font-semibold text-[#164B36] shadow-lg transition hover:bg-[#D6BC83]"
        >
          <Image size={18} />
          Show all {photos.length} photos
        </button>
      </div>
    </>
  );
};

export default PlaceGallery;
