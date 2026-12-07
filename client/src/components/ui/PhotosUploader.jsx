
import { useRef, useState } from 'react';
import { toast } from 'react-toastify';
import {
  Upload,
  Link as LinkIcon,
  Trash2,
  Star,
  ImagePlus,
  Loader2,
} from 'lucide-react';

import Image from './Image';
import axiosInstance from '../../utils/axios';

const MAX_FILE_SIZE = 10 * 1024 * 1024;

const PhotosUploader = ({ addedPhotos = [], setAddedPhotos }) => {
  const [photoLink, setPhotoLink] = useState('');
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  // Add photo using image URL
  const addPhotoByLink = async () => {
    const trimmedLink = photoLink.trim();

    if (!trimmedLink) {
      toast.error('Please enter an image URL!');
      return;
    }

    if (uploading) return;

    try {
      setUploading(true);

      const { data } = await axiosInstance.post('/upload-by-link', {
        link: trimmedLink,
      });

      if (typeof data !== 'string' || !data.trim()) {
        throw new Error('Invalid image response from server.');
      }

      setAddedPhotos((prev) =>
        prev.includes(data) ? prev : [...prev, data]
      );

      setPhotoLink('');
      toast.success('Photo added successfully!');
    } catch (error) {
      console.error('Photo link error:', error);

      toast.error(
        error.response?.data?.message ||
          error.message ||
          'Unable to add photo. Check the image URL.'
      );
    } finally {
      setUploading(false);
    }
  };

  // Upload photos from computer
  const uploadPhoto = async (e) => {
    const files = Array.from(e.target.files || []);

    if (files.length === 0) return;

    if (uploading) {
      e.target.value = '';
      return;
    }

    const invalidFiles = files.filter(
      (file) => !file.type.startsWith('image/')
    );

    if (invalidFiles.length > 0) {
      toast.error('Please select image files only!');
      e.target.value = '';
      return;
    }

    const oversizedFiles = files.filter(
      (file) => file.size > MAX_FILE_SIZE
    );

    if (oversizedFiles.length > 0) {
      toast.error('Each image must be smaller than 10 MB!');
      e.target.value = '';
      return;
    }

    const data = new FormData();

    files.forEach((file) => {
      data.append('photos', file);
    });

    try {
      setUploading(true);

      const response = await axiosInstance.post('/upload', data);
      const filenames = response.data;

      if (
        !Array.isArray(filenames) ||
        !filenames.every(
          (filename) =>
            typeof filename === 'string' && filename.trim()
        )
      ) {
        throw new Error('Unexpected response from upload server.');
      }

      setAddedPhotos((prev) => [
        ...prev,
        ...filenames.filter((filename) => !prev.includes(filename)),
      ]);

      toast.success('Photos uploaded successfully!');
    } catch (error) {
      console.error('Photo upload error:', error);

      toast.error(
        error.response?.data?.message ||
          error.message ||
          'Photo upload failed!'
      );
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  // Remove photo
  const removePhoto = (filename) => {
    setAddedPhotos((prev) =>
      prev.filter((photo) => photo !== filename)
    );
  };

  // Select main photo
  const selectAsMainPhoto = (e, filename) => {
    e.preventDefault();

    setAddedPhotos((prev) => [
      filename,
      ...prev.filter((photo) => photo !== filename),
    ]);
  };

  return (
    <div className="space-y-5">

      {/* Add photo using URL */}
      <div>
        <label
          htmlFor="photo-url"
          className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#164B36]"
        >
          <LinkIcon size={17} className="text-[#A88A52]" />
          Add photos using image URL
        </label>

        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            id="photo-url"
            type="url"
            value={photoLink}
            onChange={(e) => setPhotoLink(e.target.value)}
            placeholder="Paste image URL here..."
            disabled={uploading}
            className="my-0 min-w-0 w-full rounded-xl border border-[#DED8CC] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#164B36] focus:ring-2 focus:ring-[#164B36]/10 disabled:opacity-60"
          />

          <button
            type="button"
            onClick={addPhotoByLink}
            disabled={uploading || !photoLink.trim()}
            className="flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#D6BC83] bg-[#164B36] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#123D2F] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {uploading ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <LinkIcon size={16} />
            )}
            Add Photo
          </button>
        </div>
      </div>

      {/* Photo count and instructions */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-semibold text-[#164B36]">
            Accommodation Photos
          </h3>

          <p className="mt-1 text-xs text-[#898273]">
            First photo will be your main accommodation image.
          </p>
        </div>

        <span className="rounded-full bg-[#EAF0EA] px-3 py-1.5 text-xs font-semibold text-[#164B36]">
          {addedPhotos.length} photos added
        </span>
      </div>

      {/* Photo previews */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">

        {addedPhotos.map((link, index) => (
          <div
            className="group relative h-32 min-w-0 overflow-hidden rounded-xl border border-[#E7E1D5] bg-[#EAF0EA] shadow-sm"
            key={`${link}-${index}`}
          >
            <Image
              className="h-full w-full rounded-xl object-cover transition-transform duration-300 group-hover:scale-105"
              src={link}
              alt={`Accommodation photo ${index + 1}`}
            />

            {/* Main photo label */}
            {index === 0 && (
              <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-[#164B36] px-2 py-1 text-[10px] font-semibold text-white shadow">
                <Star size={11} fill="currentColor" />
                Main Photo
              </div>
            )}

            {/* Remove photo */}
            <button
              type="button"
              onClick={() => removePhoto(link)}
              className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-red-600 shadow-md transition hover:bg-red-600 hover:text-white"
              title="Remove photo"
              aria-label={`Remove photo ${index + 1}`}
            >
              <Trash2 size={15} />
            </button>

            {/* Set as main photo */}
            {index !== 0 && (
              <button
                type="button"
                onClick={(e) => selectAsMainPhoto(e, link)}
                className="absolute bottom-2 left-2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#A88A52] shadow-md transition hover:bg-[#D6BC83] hover:text-white"
                title="Set as main photo"
                aria-label={`Set photo ${index + 1} as main photo`}
              >
                <Star size={15} />
              </button>
            )}
          </div>
        ))}

        {/* Upload button */}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="flex h-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#C9B98F] bg-[#F7F5EF] text-[#164B36] transition hover:border-[#164B36] hover:bg-[#EAF0EA] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {uploading ? (
            <Loader2 size={27} className="animate-spin" />
          ) : (
            <ImagePlus size={27} className="text-[#A88A52]" />
          )}

          <span className="text-xs font-semibold">
            {uploading ? 'Uploading...' : 'Upload Photos'}
          </span>
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={uploadPhoto}
          disabled={uploading}
          aria-label="Choose accommodation photos"
        />
      </div>

      {/* Upload instructions */}
      <div className="rounded-xl border border-[#E7E1D5] bg-[#F7F5EF] p-3 text-xs leading-5 text-[#777264]">
        <div className="flex items-start gap-2">
          <Upload
            size={16}
            className="mt-0.5 shrink-0 text-[#A88A52]"
          />

          <p>
            Upload clear photos of your accommodation. Each image
            must be under 10 MB. You can add multiple images, remove
            unwanted photos, and select which photo appears first.
          </p>
        </div>
      </div>

    </div>
  );
};

export default PhotosUploader;
