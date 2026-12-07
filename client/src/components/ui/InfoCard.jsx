
import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Pencil, MapPin } from 'lucide-react';
import PlaceImg from './PlaceImg';
import axiosInstance from '@/utils/axios';

const InfoCard = ({ place, onDelete }) => {
  const handleDelete = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this accommodation?'
    );

    if (!confirmed) return;

    try {
      await axiosInstance.delete(`/places/${place._id}`);

      alert('Accommodation deleted successfully!');

      if (onDelete) {
        onDelete(place._id);
      }
    } catch (error) {
      console.error(
        'DELETE PLACE ERROR:',
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
        'Unable to delete accommodation. Please try again.'
      );
    }
  };

  return (
    <div className="my-4 flex flex-col gap-4 rounded-2xl border border-[#E7E1D5] bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:flex-row">

      {/* Accommodation image */}
      <Link
        to={`/account/places/${place._id}`}
        className="group flex flex-1 flex-col gap-4 md:flex-row"
      >
        <div className="h-48 w-full shrink-0 overflow-hidden rounded-xl bg-[#EAF0EA] sm:h-36 sm:w-36">
          <PlaceImg
            place={place}
            className="h-full w-full rounded-xl"
          />
        </div>

        {/* Accommodation details */}
        <div className="flex flex-1 flex-col justify-center py-1">
          <h2 className="text-lg font-bold text-[#164B36] transition-colors group-hover:text-[#A88A52] md:text-xl">
            {place.title}
          </h2>

          <div className="mt-2 flex items-center gap-1 text-sm text-[#8A806F]">
            <MapPin size={15} className="shrink-0 text-[#A88A52]" />
            <span className="line-clamp-1">
              {place.address}
            </span>
          </div>

          <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#6B716B]">
            {place.description}
          </p>

          <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#164B36]">
            <Pencil size={14} />
            Edit accommodation
          </span>
        </div>
      </Link>

      {/* Delete button */}
      <div className="flex items-center justify-end md:justify-center">
        <button
          type="button"
          onClick={handleDelete}
          className="flex items-center gap-2 rounded-full border border-red-200 bg-white px-5 py-2.5 text-sm font-semibold text-red-600 transition-all hover:border-red-600 hover:bg-red-600 hover:text-white"
        >
          <Trash2 size={16} />
          Delete
        </button>
      </div>

    </div>
  );
};

export default InfoCard;
