
const express = require('express');
const router = express.Router();

const {
  addReview,
  getReviews,
} = require('../controllers/reviewController');

const { isLoggedIn } = require('../middlewares/user');

// Add a review (login required)
router.post('/', isLoggedIn, addReview);

// Get reviews for a particular accommodation
router.get('/:placeId', getReviews);

module.exports = router;
