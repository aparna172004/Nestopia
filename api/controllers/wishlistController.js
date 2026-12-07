
const User = require('../models/User');
const Place = require('../models/Place');

// Add accommodation to wishlist
exports.addToWishlist = async (req, res) => {
  try {
    const { placeId } = req.body;

    if (!placeId) {
      return res.status(400).json({
        success: false,
        message: 'Accommodation ID is required.',
      });
    }

    if (!/^[0-9a-fA-F]{24}$/.test(placeId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid accommodation ID.',
      });
    }

    const place = await Place.findById(placeId);

    if (!place) {
      return res.status(404).json({
        success: false,
        message: 'Accommodation not found.',
      });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found.',
      });
    }

    const alreadySaved = user.wishlist.some(
      (id) => id.toString() === placeId
    );

    if (alreadySaved) {
      return res.status(200).json({
        success: true,
        message: 'Accommodation is already in your wishlist.',
        wishlist: user.wishlist,
      });
    }

    user.wishlist.push(place._id);
    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Accommodation added to wishlist.',
      wishlist: user.wishlist,
    });
  } catch (error) {
    console.error('Add to wishlist error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to add accommodation to wishlist.',
    });
  }
};

// Get user's wishlist
exports.getWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate('wishlist');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found.',
      });
    }

    return res.status(200).json({
      success: true,
      wishlist: user.wishlist,
    });
  } catch (error) {
    console.error('Get wishlist error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to fetch wishlist.',
    });
  }
};

// Remove accommodation from wishlist
exports.removeFromWishlist = async (req, res) => {
  try {
    const { placeId } = req.params;

    if (!/^[0-9a-fA-F]{24}$/.test(placeId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid accommodation ID.',
      });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found.',
      });
    }

    user.wishlist = user.wishlist.filter(
      (id) => id.toString() !== placeId
    );

    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Accommodation removed from wishlist.',
      wishlist: user.wishlist,
    });
  } catch (error) {
    console.error('Remove from wishlist error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to remove accommodation from wishlist.',
    });
  }
};
