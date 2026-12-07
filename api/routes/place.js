
const express = require('express');
const router = express.Router();

const { isLoggedIn } = require('../middlewares/user');

const {
  addPlace,
  getPlaces,
  updatePlace,
  singlePlace,
  userPlaces,
  searchPlaces,
  deletePlace,
} = require('../controllers/placeController');

router.route('/').get(getPlaces);

// Protected routes
router.route('/add-places').post(isLoggedIn, addPlace);
router.route('/user-places').get(isLoggedIn, userPlaces);
router.route('/update-place').put(isLoggedIn, updatePlace);
router.route('/:id').delete(isLoggedIn, deletePlace);

// Public routes
router.route('/:id').get(singlePlace);
router.route('/search/:key').get(searchPlaces);

module.exports = router;
