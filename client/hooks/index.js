
import { useState, useEffect, useContext } from 'react';
import jwt_decode from 'jwt-decode';

import { UserContext } from '@/providers/UserProvider';
import { PlaceContext } from '@/providers/PlaceProvider';

import {
    getItemFromLocalStorage,
    setItemsInLocalStorage,
    removeItemFromLocalStorage,
} from '@/utils';

import axiosInstance from '@/utils/axios';

// ========================
// USER AUTHENTICATION
// ========================

export const useAuth = () => {
    return useContext(UserContext);
};

export const useProvideAuth = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        try {
            const storedUser = getItemFromLocalStorage('user');

            if (storedUser) {
                setUser(
                    typeof storedUser === 'string'
                        ? JSON.parse(storedUser)
                        : storedUser
                );
            }
        } catch (error) {
            console.error('Error loading stored user:', error);
            setUser(null);
        } finally {
            setLoading(false);
        }
    }, []);

    const register = async (formData) => {
        const { name, email, password } = formData;

        try {
            const { data } = await axiosInstance.post('/user/register', {
                name,
                email,
                password,
            });

            if (data.user && data.token) {
                setUser(data.user);
                setItemsInLocalStorage('user', data.user);
                setItemsInLocalStorage('token', data.token);
            }

            return {
                success: true,
                message: 'Registration successful',
            };
        } catch (error) {
            console.error('Registration error:', error);

            return {
                success: false,
                message:
                    error.response?.data?.message ||
                    'Registration failed. Please try again.',
            };
        }
    };

    const login = async (formData) => {
        const { email, password } = formData;

        try {
            const { data } = await axiosInstance.post('/user/login', {
                email,
                password,
            });

            if (data.user && data.token) {
                setUser(data.user);
                setItemsInLocalStorage('user', data.user);
                setItemsInLocalStorage('token', data.token);
            }

            return {
                success: true,
                message: 'Login successful',
            };
        } catch (error) {
            console.error('Login error:', error);

            return {
                success: false,
                message:
                    error.response?.data?.message ||
                    'Login failed. Please check your details.',
            };
        }
    };

    const googleLogin = async (credential) => {
        try {
            const decoded = jwt_decode(credential);

            const { data } = await axiosInstance.post('/user/google/login', {
                name: `${decoded.given_name || ''} ${decoded.family_name || ''}`.trim(),
                email: decoded.email,
            });

            if (data.user && data.token) {
                setUser(data.user);
                setItemsInLocalStorage('user', data.user);
                setItemsInLocalStorage('token', data.token);
            }

            return {
                success: true,
                message: 'Login successful',
            };
        } catch (error) {
            console.error('Google login error:', error);

            return {
                success: false,
                message:
                    error.response?.data?.message ||
                    'Google login failed. Please try again.',
            };
        }
    };

    const logout = async () => {
        try {
            const { data } = await axiosInstance.get('/user/logout');

            if (data.success) {
                setUser(null);
                removeItemFromLocalStorage('user');
                removeItemFromLocalStorage('token');
            }

            return {
                success: true,
                message: 'Logout successful',
            };
        } catch (error) {
            console.error('Logout error:', error);

            return {
                success: false,
                message: 'Something went wrong!',
            };
        }
    };

    const uploadPicture = async (picture) => {
        try {
            const formData = new FormData();
            formData.append('picture', picture);

            const { data } = await axiosInstance.post(
                '/user/upload-picture',
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                }
            );

            return data;
        } catch (error) {
            console.error('Picture upload error:', error);
            return null;
        }
    };

    const updateUser = async (userDetails) => {
        const { name, password, picture } = userDetails;

        try {
            const storedUser = getItemFromLocalStorage('user');
            const parsedUser =
                typeof storedUser === 'string'
                    ? JSON.parse(storedUser)
                    : storedUser;

            const email = parsedUser?.email;

            if (!email) {
                return {
                    success: false,
                    message: 'Please log in again.',
                };
            }

            const { data } = await axiosInstance.put('/user/update-user', {
                name,
                password,
                email,
                picture,
            });

            if (data.user) {
                setUser(data.user);
                setItemsInLocalStorage('user', data.user);
            }

            return data;
        } catch (error) {
            console.error('Update user error:', error);

            return {
                success: false,
                message:
                    error.response?.data?.message ||
                    'Unable to update profile.',
            };
        }
    };

    return {
        user,
        setUser,
        register,
        login,
        googleLogin,
        logout,
        loading,
        uploadPicture,
        updateUser,
    };
};

// ========================
// PLACES / ACCOMMODATIONS
// ========================

export const usePlaces = () => {
    return useContext(PlaceContext);
};

export const useProvidePlaces = () => {
    const [places, setPlaces] = useState([]);
    const [loading, setLoading] = useState(true);

    const getPlaces = async () => {
        try {
            const { data } = await axiosInstance.get('/places');

            const placesData = Array.isArray(data)
                ? data
                : Array.isArray(data?.places)
                    ? data.places
                    : [];

            console.log('Places received from API:', placesData);

            setPlaces(placesData);
        } catch (error) {
            console.error('Error fetching places:', error);
            setPlaces([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getPlaces();
    }, []);

    return {
        places,
        setPlaces,
        loading,
        setLoading,
        getPlaces,
    };
};
