
const Place = require('../models/Place');

// Adds a new accommodation
exports.addPlace = async (req, res) => {
  try {
    const userData = req.user;

    const {
      title,
      address,
      addedPhotos,
      description,
      perks,
      extraInfo,
      maxGuests,
      price,
    } = req.body;

    const place = await Place.create({
      owner: userData.id,
      title,
      address,
      photos: addedPhotos,
      description,
      perks,
      extraInfo,
      maxGuests,
      price,
    });

    return res.status(200).json({ place });
  } catch (err) {
    console.error('Add place error:', err);
    return res.status(500).json({
      message: 'Internal server error',
      error: err.message,
    });
  }
};

// Returns user-specific accommodations
exports.userPlaces = async (req, res) => {
  try {
    const userId = req.user.id;
    const places = await Place.find({ owner: userId });

    return res.status(200).json(places);
  } catch (err) {
    console.error('User places error:', err);
    return res.status(500).json({
      message: 'Internal server error',
      error: err.message,
    });
  }
};

// Updates an accommodation
exports.updatePlace = async (req, res) => {
  try {
    const userId = req.user.id;

    const {
      id,
      title,
      address,
      addedPhotos,
      description,
      perks,
      extraInfo,
      maxGuests,
      price,
    } = req.body;

    const place = await Place.findById(id);

    if (!place) {
      return res.status(404).json({
        message: 'Place not found',
      });
    }

    if (userId !== place.owner.toString()) {
      return res.status(403).json({
        message: 'You are not authorized to update this place',
      });
    }

    place.set({
      title,
      address,
      photos: addedPhotos,
      description,
      perks,
      extraInfo,
      maxGuests,
      price,
    });

    await place.save();

    return res.status(200).json({
      message: 'Place updated successfully!',
      place,
    });
  } catch (err) {
    console.error('Update place error:', err);
    return res.status(500).json({
      message: 'Internal server error',
      error: err.message,
    });
  }
};

// Deletes an accommodation
exports.deletePlace = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const place = await Place.findById(id);

    if (!place) {
      return res.status(404).json({
        message: 'Place not found',
      });
    }

    if (userId !== place.owner.toString()) {
      return res.status(403).json({
        message: 'You are not authorized to delete this place',
      });
    }

    await Place.findByIdAndDelete(id);

    return res.status(200).json({
      message: 'Place deleted successfully!',
    });
  } catch (err) {
    console.error('Delete place error:', err);
    return res.status(500).json({
      message: 'Internal server error',
      error: err.message,
    });
  }
};

// Returns all accommodations
exports.getPlaces = async (req, res) => {
  try {
    const places = await Place.find();

    return res.status(200).json({
      places,
    });
  } catch (err) {
    console.error('Get places error:', err);
    return res.status(500).json({
      message: 'Internal server error',
      error: err.message,
    });
  }
};

// Returns a single accommodation
exports.singlePlace = async (req, res) => {
  try {
    const { id } = req.params;
    const place = await Place.findById(id);

    if (!place) {
      return res.status(404).json({
        message: 'Place not found',
      });
    }

    return res.status(200).json({ place });
  } catch (err) {
    console.error('Single place error:', err);
    return res.status(500).json({
      message: 'Internal server error',
      error: err.message,
    });
  }
};

// Search and filter accommodations
exports.searchPlaces = async (req, res) => {
  try {
    // Read search keyword
    const searchword = (req.params.key || '').trim();
    const keyword = searchword.toLowerCase() === 'all' ? '' : searchword;

    // Read filter values
    const { minPrice, maxPrice, guests } = req.query;

    // Start with an empty filter
    const filter = {};

    // Search by accommodation title or address
    if (keyword) {
      const safeKeyword = keyword.replace(
        /[.*+?^${}()|[\]\\]/g,
        '\\$&'
      );

      filter.$or = [
        {
          title: {
            $regex: safeKeyword,
            $options: 'i',
          },
        },
        {
          address: {
            $regex: safeKeyword,
            $options: 'i',
          },
        },
      ];
    }

    // Filter by minimum price
    if (minPrice !== undefined && minPrice !== '') {
      const min = Number(minPrice);

      if (!Number.isFinite(min) || min < 0) {
        return res.status(400).json({
          success: false,
          message: 'Please enter a valid minimum price.',
        });
      }

      filter.price = {
        ...filter.price,
        $gte: min,
      };
    }

    // Filter by maximum price
    if (maxPrice !== undefined && maxPrice !== '') {
      const max = Number(maxPrice);

      if (!Number.isFinite(max) || max < 0) {
        return res.status(400).json({
          success: false,
          message: 'Please enter a valid maximum price.',
        });
      }

      filter.price = {
        ...filter.price,
        $lte: max,
      };
    }

    // Check that minimum price is not greater than maximum price
    if (
      filter.price?.$gte !== undefined &&
      filter.price?.$lte !== undefined &&
      filter.price.$gte > filter.price.$lte
    ) {
      return res.status(400).json({
        success: false,
        message: 'Minimum price cannot exceed maximum price.',
      });
    }

    // Filter by minimum guest capacity
    if (guests !== undefined && guests !== '') {
      const guestCount = Number(guests);

      if (!Number.isInteger(guestCount) || guestCount < 1) {
        return res.status(400).json({
          success: false,
          message: 'Please enter a valid guest count.',
        });
      }

      filter.maxGuests = {
        $gte: guestCount,
      };
    }

    // Find matching accommodations
    const places = await Place.find(filter);

    return res.status(200).json({
      success: true,
      count: places.length,
      places,
    });
  } catch (err) {
    console.error('Search places error:', err);

    return res.status(500).json({
      success: false,
      message: 'Unable to search accommodations.',
      error: err.message,
    });
  }
};
