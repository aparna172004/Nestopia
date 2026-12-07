
const express = require('express');
const router = express.Router();
const cloudinary = require('cloudinary').v2;
const multer = require('multer');
const os = require('os');

// Temporary storage for uploaded images
const upload = multer({
  dest: os.tmpdir(),
  limits: {
    fileSize: 10 * 1024 * 1024,
    files: 100,
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed.'));
    }
  },
});

// API home route
router.get('/', (req, res) => {
  res.status(200).json({
    greeting: 'Welcome to Nestopia API',
  });
});

// Upload photo using image URL
router.post('/upload-by-link', async (req, res) => {
  try {
    const { link } = req.body;

    if (!link || typeof link !== 'string') {
      return res.status(400).json({
        message: 'Please provide a valid image URL.',
      });
    }

    const result = await cloudinary.uploader.upload(link, {
      folder: 'Nestopia/Places',
      resource_type: 'image',
    });

    return res.status(200).json(result.secure_url);
  } catch (error) {
    console.error('Upload by link error:', error);

    return res.status(500).json({
      message: error.message || 'Unable to upload image.',
    });
  }
});

// Upload photos from computer
router.post(
  '/upload',
  (req, res, next) => {
    upload.array('photos', 100)(req, res, (error) => {
      if (error) {
        return res.status(400).json({
          message: error.message || 'Photo upload validation failed.',
        });
      }

      next();
    });
  },
  async (req, res) => {
    try {
      if (!req.files || req.files.length === 0) {
        return res.status(400).json({
          message: 'Please select at least one photo.',
        });
      }

      const imageArray = [];

      for (const file of req.files) {
        const result = await cloudinary.uploader.upload(file.path, {
          folder: 'Nestopia/Places',
          resource_type: 'image',
        });

        imageArray.push(result.secure_url);
      }

      return res.status(200).json(imageArray);
    } catch (error) {
      console.error('Photo upload error:', error);

      return res.status(500).json({
        message: error.message || 'Unable to upload photos.',
      });
    }
  }
);

// Existing application routes
router.use('/user', require('./user'));
router.use('/places', require('./place'));
router.use('/bookings', require('./booking'));
router.use('/admin', require('./admin'));

module.exports = router;
