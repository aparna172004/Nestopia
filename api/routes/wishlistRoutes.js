
const express = require('express');
const router = express.Router();

const {
  addToWishlist,
  getWishlist,
  removeFromWishlist,
} = require('../controllers/wishlistController');

const { isLoggedIn } = require('../middlewares/user');

// Add accommodation to wishlist
router.post('/add', isLoggedIn, addToWishlist);

// Get logged-in user's wishlist
router.get('/', isLoggedIn, getWishlist);

// Remove accommodation from wishlist
router.delete('/remove/:placeId', isLoggedIn, removeFromWishlist);

module.exports = router;
