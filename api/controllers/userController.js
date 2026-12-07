
const User = require('../models/User');
const cookieToken = require('../utils/cookieToken');
const bcrypt = require('bcryptjs');
const cloudinary = require('cloudinary').v2;

// Register / Sign Up user
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: 'Name, email and password are required',
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: 'User already registered!',
      });
    }

    const user = await User.create({
      name,
      email,
      password,
    });

    return cookieToken(user, res);

  } catch (err) {
    console.error('REGISTER ERROR:', err);

    return res.status(500).json({
      message: 'Registration failed',
      error: err.message,
    });
  }
};

// Login / Sign In user
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and password are required!',
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: 'User does not exist!',
      });
    }

    const isPasswordCorrect =
      await user.isValidatedPassword(password);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        message: 'Email or password is incorrect!',
      });
    }

    return cookieToken(user, res);

  } catch (err) {
    console.error('LOGIN ERROR:', err);

    return res.status(500).json({
      message: 'Login failed',
      error: err.message,
    });
  }
};

// Google Login
exports.googleLogin = async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        message: 'Name and email are required',
      });
    }

    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        name,
        email,
        password: await bcrypt.hash(
          Math.random().toString(36).slice(-8),
          10
        ),
      });
    }

    return cookieToken(user, res);

  } catch (err) {
    console.error('GOOGLE LOGIN ERROR:', err);

    return res.status(500).json({
      message: 'Google login failed',
      error: err.message,
    });
  }
};

// Upload profile picture
exports.uploadPicture = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: 'Please select an image',
      });
    }

    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: 'Airbnb/Users',
    });

    return res.status(200).json(result.secure_url);

  } catch (err) {
    console.error('UPLOAD ERROR:', err);

    return res.status(500).json({
      message: 'Image upload failed',
      error: err.message,
    });
  }
};

// Update user details
exports.updateUserDetails = async (req, res) => {
  try {
    const { name, password, email, picture, phone } = req.body;

    if (!email) {
      return res.status(400).json({
        message: 'Email is required',
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      });
    }

    // Update name
    if (name !== undefined) {
      if (typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({
          message: 'Name cannot be empty',
        });
      }

      user.name = name.trim();
    }

    // Update phone number
    if (phone !== undefined) {
      if (typeof phone !== 'string') {
        return res.status(400).json({
          message: 'Invalid phone number',
        });
      }

      user.phone = phone.trim();
    }

    // Update password
    if (password) {
      if (typeof password !== 'string' || password.length < 6) {
        return res.status(400).json({
          message: 'Password must contain at least 6 characters',
        });
      }

      user.password = password;
    }

    // Update profile picture
    if (picture) {
      user.picture = picture;
    }

    const updatedUser = await user.save();

    return cookieToken(updatedUser, res);

  } catch (err) {
    console.error('UPDATE USER ERROR:', err);

    return res.status(500).json({
      message: 'User update failed',
      error: err.message,
    });
  }
};

// Logout
exports.logout = async (req, res) => {
  try {
    res.clearCookie('token', {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
    });

    return res.status(200).json({
      success: true,
      message: 'Logged out successfully',
    });

  } catch (err) {
    console.error('LOGOUT ERROR:', err);

    return res.status(500).json({
      message: 'Logout failed',
      error: err.message,
    });
  }
};
