
import { useRef, useState, useEffect } from 'react';
import { toast } from 'react-toastify';

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

import { Loader2, PenSquare, Upload } from 'lucide-react';
import { useAuth } from '../../../hooks';

const EditProfileDialog = () => {
  const { user, setUser, uploadPicture, updateUser } = useAuth();

  const uploadRef = useRef(null);

  const [picture, setPicture] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const [userData, setUserData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    password: '',
    confirm_password: '',
  });

  useEffect(() => {
    setUserData({
      name: user?.name || '',
      phone: user?.phone || '',
      password: '',
      confirm_password: '',
    });
  }, [user]);

  // Create and clean up the selected image preview.
  useEffect(() => {
    if (!picture) {
      setPreviewUrl('');
      return;
    }

    const objectUrl = URL.createObjectURL(picture);
    setPreviewUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [picture]);

  const handleImageClick = () => {
    if (!loading) {
      uploadRef.current?.click();
    }
  };

  const handlePictureChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please select a valid image.');
      e.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image size must be less than 5 MB.');
      e.target.value = '';
      return;
    }

    setPicture(file);
  };

  const handleUserData = (e) => {
    const { name, value } = e.target;

    setUserData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSaveChanges = async () => {
    if (loading) return;

    const { name, phone, password, confirm_password } = userData;

    if (!name.trim()) {
      toast.error("Name can't be empty.");
      return;
    }

    if (password && password.length < 6) {
      toast.error('Password must contain at least 6 characters.');
      return;
    }

    if (password !== confirm_password) {
      toast.error("Passwords don't match.");
      return;
    }

    try {
      setLoading(true);

      let pictureUrl = user?.picture || '';

      if (picture) {
        pictureUrl = await uploadPicture(picture);

        if (!pictureUrl) {
          throw new Error('Profile picture upload failed.');
        }
      }

      const userDetails = {
        name: name.trim(),
        phone: phone.trim(),
        password,
        picture: pictureUrl,
      };

      const response = await updateUser(userDetails);

      if (response?.success) {
        setUser(response.user);
        setPicture(null);

        if (uploadRef.current) {
          uploadRef.current.value = '';
        }

        setUserData({
          name: response.user.name || '',
          phone: response.user.phone || '',
          password: '',
          confirm_password: '',
        });

        toast.success('Profile updated successfully!');
      } else {
        toast.error(response?.message || 'Unable to update profile.');
      }
    } catch (error) {
      console.error('Profile update error:', error);

      toast.error(
        error.response?.data?.message ||
          error.message ||
          'Something went wrong!'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          type="button"
          className="rounded-full border border-[#D6BC83] bg-[#164B36] px-6 text-white transition-all hover:bg-[#0D3025]"
        >
          <PenSquare className="mr-2 h-4 w-4" />
          Edit Profile
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-2xl border border-[#E8E4D9] bg-[#FFFDF8] p-5 sm:max-w-[500px] sm:p-6">
        {/* Dialog Heading */}
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A17C43]">
            Nestopia Account
          </p>

          <h2 className="mt-1 text-2xl font-bold text-[#164B36]">
            Edit Your Profile
          </h2>
        </div>

        {/* Profile Picture */}
        <div className="flex justify-center">
          <div
            role="button"
            tabIndex={0}
            aria-label="Change profile picture"
            onClick={handleImageClick}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleImageClick();
              }
            }}
            className="group relative h-36 w-36 cursor-pointer overflow-hidden rounded-full border-4 border-[#D6BC83] bg-[#EAF0EA] outline-none transition hover:border-[#A17C43] focus-visible:ring-2 focus-visible:ring-[#164B36] focus-visible:ring-offset-2"
          >
            <input
              type="file"
              accept="image/*"
              className="hidden"
              ref={uploadRef}
              onChange={handlePictureChange}
              aria-label="Upload profile picture"
            />

            <Avatar className="h-full w-full">
              <AvatarImage
                src={previewUrl || user?.picture || ''}
                alt="Profile preview"
                className="object-cover"
              />

              <AvatarFallback className="bg-[#164B36] text-3xl font-bold text-white">
                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
              </AvatarFallback>
            </Avatar>

            <div className="absolute inset-0 flex items-center justify-center bg-[#164B36]/65 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
              <div className="text-center text-white">
                <Upload size={28} className="mx-auto" />
                <span className="mt-1 block text-xs font-semibold">
                  Change Photo
                </span>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-gray-500">
          Select a profile picture (maximum 5 MB).
        </p>

        {/* Update Form */}
        <div className="grid gap-4 py-3">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-4 sm:items-center sm:gap-4">
            <Label htmlFor="name" className="font-semibold text-[#164B36] sm:text-right">
              Name
            </Label>

            <Input
              id="name"
              name="name"
              value={userData.name}
              className="sm:col-span-3"
              onChange={handleUserData}
              autoComplete="name"
              disabled={loading}
            />
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-4 sm:items-center sm:gap-4">
            <Label htmlFor="email" className="font-semibold text-[#164B36] sm:text-right">
              Email
            </Label>

            <Input
              id="email"
              type="email"
              value={user?.email || ''}
              className="sm:col-span-3"
              disabled
            />
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-4 sm:items-center sm:gap-4">
            <Label htmlFor="phone" className="font-semibold text-[#164B36] sm:text-right">
              Phone
            </Label>

            <Input
              id="phone"
              name="phone"
              type="tel"
              placeholder="Enter phone number"
              value={userData.phone}
              className="sm:col-span-3"
              onChange={handleUserData}
              autoComplete="tel"
              disabled={loading}
            />
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-4 sm:items-center sm:gap-4">
            <Label htmlFor="password" className="font-semibold text-[#164B36] sm:text-right">
              New Password
            </Label>

            <Input
              id="password"
              name="password"
              type="password"
              placeholder="Leave blank to keep current password"
              value={userData.password}
              className="sm:col-span-3"
              onChange={handleUserData}
              autoComplete="new-password"
              disabled={loading}
            />
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-4 sm:items-center sm:gap-4">
            <Label htmlFor="confirm_password" className="font-semibold text-[#164B36] sm:text-right">
              Confirm Password
            </Label>

            <Input
              id="confirm_password"
              name="confirm_password"
              type="password"
              value={userData.confirm_password}
              className="sm:col-span-3"
              onChange={handleUserData}
              autoComplete="new-password"
              disabled={loading}
            />
          </div>
        </div>

        {/* Save Changes */}
        <DialogFooter>
          <Button
            disabled={loading}
            type="button"
            className="w-full rounded-full border border-[#D6BC83] bg-[#164B36] py-5 font-bold text-white transition-all hover:bg-[#0D3025] disabled:cursor-not-allowed disabled:opacity-50"
            onClick={handleSaveChanges}
          >
            {loading && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            )}

            {loading ? 'Saving...' : 'Save Changes'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditProfileDialog;
