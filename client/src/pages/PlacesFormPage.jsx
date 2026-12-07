
import React, { useEffect, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

import axiosInstance from '@/utils/axios';

import AccountNav from '@/components/ui/AccountNav';
import Perks from '@/components/ui/Perks';
import PhotosUploader from '@/components/ui/PhotosUploader';
import Spinner from '@/components/ui/Spinner';

const PlacesFormPage = () => {
  const { id } = useParams();

  const [redirect, setRedirect] = useState(false);
  const [loading, setLoading] = useState(false);
  const [addedPhotos, setAddedPhotos] = useState([]);

  const [formData, setFormData] = useState({
    title: '',
    address: '',
    description: '',
    perks: [],
    extraInfo: '',
    checkIn: '',
    checkOut: '',
    maxGuests: 10,
    price: 500,
  });

  const {
    title,
    address,
    description,
    perks,
    extraInfo,
    maxGuests,
    price,
  } = formData;

  const isValidPlaceData = () => {
    if (!title.trim()) {
      toast.error("Title can't be empty!");
      return false;
    }

    if (!address.trim()) {
      toast.error("Address can't be empty!");
      return false;
    }

    if (addedPhotos.length < 5) {
      toast.error('Upload at least 5 photos!');
      return false;
    }

    if (!description.trim()) {
      toast.error("Description can't be empty!");
      return false;
    }

    if (Number(maxGuests) < 1 || Number(maxGuests) > 10) {
      toast.error('Guests must be between 1 and 10!');
      return false;
    }

    if (!Number.isFinite(Number(price)) || Number(price) <= 0) {
      toast.error('Please enter a valid price!');
      return false;
    }

    return true;
  };

  const handleFormData = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === 'checkbox') {
      const updatedPerks = checked
        ? [...perks, name]
        : perks.filter((perk) => perk !== name);

      setFormData((prev) => ({
        ...prev,
        perks: updatedPerks,
      }));

      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    if (!id) return;

    const fetchPlace = async () => {
      try {
        setLoading(true);

        const { data } = await axiosInstance.get(`/places/${id}`);
        const place = data.place;

        if (!place) {
          toast.error('Accommodation not found!');
          return;
        }

        setFormData((prev) => ({
          ...prev,
          title: place.title || '',
          address: place.address || '',
          description: place.description || '',
          perks: place.perks || [],
          extraInfo: place.extraInfo || '',
          checkIn: place.checkIn || '',
          checkOut: place.checkOut || '',
          maxGuests: place.maxGuests || 10,
          price: place.price || 500,
        }));

        setAddedPhotos(place.photos || place.addedPhotos || []);
      } catch (error) {
        console.error('Fetch place error:', error.response?.data || error);
        toast.error('Unable to load accommodation details!');
      } finally {
        setLoading(false);
      }
    };

    fetchPlace();
  }, [id]);

  const preInput = (header, description) => (
    <>
      <h2 className="mt-6 text-xl font-bold text-[#164B36] sm:text-2xl">
        {header}
      </h2>
      <p className="mt-1 text-sm text-gray-500">
        {description}
      </p>
    </>
  );

  const savePlace = async (e) => {
    e.preventDefault();

    if (!isValidPlaceData()) return;

    try {
      setLoading(true);

      const placeData = {
        ...formData,
        maxGuests: Number(formData.maxGuests),
        price: Number(formData.price),
        addedPhotos,
      };

      if (id) {
        await axiosInstance.put('/places/update-place', {
          id,
          ...placeData,
        });
      } else {
        await axiosInstance.post('/places/add-places', placeData);
      }

      toast.success('Your accommodation has been saved!');
      setRedirect(true);
    } catch (error) {
      console.error('Save place error:', error.response?.data || error);

      toast.error(
        error.response?.data?.message ||
          'Unable to save your accommodation. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  if (redirect) {
    return <Navigate to="/account/places" />;
  }

  if (loading) {
    return <Spinner />;
  }

  return (
    <div className="min-h-screen bg-[#F7F5EF] px-4 pb-12">
      <AccountNav />

      <div className="mx-auto max-w-4xl">
        <div className="mb-7 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A17C43]">
            Nestopia Hosting
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-[#164B36] sm:text-4xl">
            {id ? 'Edit Your Accommodation' : 'Add a New Place'}
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Share your space and create a comfortable stay for your guests.
          </p>
        </div>

        <form
          onSubmit={savePlace}
          className="rounded-2xl border border-[#E8E4D9] bg-white p-5 shadow-sm sm:p-8"
        >
          {preInput(
            'Title',
            'Give your accommodation a short and attractive title.'
          )}

          <input
            type="text"
            name="title"
            value={title}
            onChange={handleFormData}
            placeholder="For example: My lovely apartment"
          />

          {preInput('Address', 'Enter the complete address of your place.')}

          <input
            type="text"
            name="address"
            value={address}
            onChange={handleFormData}
            placeholder="Enter property address"
          />

          {preInput('Photos', 'Upload at least 5 photos of your property.')}

          <PhotosUploader
            addedPhotos={addedPhotos}
            setAddedPhotos={setAddedPhotos}
          />

          {preInput('Description', 'Tell guests about your accommodation.')}

          <textarea
            value={description}
            name="description"
            onChange={handleFormData}
            placeholder="Describe your place..."
          />

          {preInput('Amenities', 'Select all the facilities available.')}

          <Perks
            selected={perks}
            handleFormData={handleFormData}
          />

          {preInput('Extra Information', 'Add house rules and other details.')}

          <textarea
            value={extraInfo}
            name="extraInfo"
            onChange={handleFormData}
            placeholder="Enter house rules or additional information..."
          />

          {preInput(
            'Guests & Pricing',
            'Specify the maximum number of guests and price per night.'
          )}

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="font-semibold text-[#164B36]">
                Maximum number of guests
              </label>

              <input
                type="number"
                name="maxGuests"
                min="1"
                max="10"
                value={maxGuests}
                onChange={handleFormData}
                placeholder="1"
              />
            </div>

            <div>
              <label className="font-semibold text-[#164B36]">
                Price per night (₹)
              </label>

              <input
                type="number"
                name="price"
                min="1"
                value={price}
                onChange={handleFormData}
                placeholder="500"
              />
            </div>
          </div>

          {/* Save Button */}
          <div className="mt-8 flex justify-center">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex min-w-48 items-center justify-center rounded-full border border-[#D6BC83] bg-[#164B36] px-12 py-3 text-lg font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#123D2F] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? 'Saving...' : id ? 'Update Place' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PlacesFormPage;
