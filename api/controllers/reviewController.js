
const Review = require('../models/Review');
const Place = require('../models/Place');

// Add a review
exports.addReview = async (req, res) => {
  try {
    const { place, rating, comment } = req.body;

    if (!place || !rating || !comment?.trim()) {
      return res.status(400).json({
        message: 'Please provide rating and comment.',
      });
    }

    if (
      !Number.isInteger(Number(rating)) ||
      Number(rating) < 1 ||
      Number(rating) > 5
    ) {
      return res.status(400).json({
        message: 'Rating must be between 1 and 5.',
      });
    }

    const selectedPlace = await Place.findById(place);

    if (!selectedPlace) {
      return res.status(404).json({
        message: 'Accommodation not found.',
      });
    }

    // Check whether this user has already reviewed this accommodation
    const existingReview = await Review.findOne({
      user: req.user._id,
      place: place,
    });

    if (existingReview) {
      return res.status(400).json({
        message: 'You have already reviewed this accommodation.',
      });
    }

    // Create the review
    const review = await Review.create({
      user: req.user._id,
      place,
      rating: Number(rating),
      comment: comment.trim(),
    });

    return res.status(201).json({
      message: 'Review added successfully.',
      review,
    });
  } catch (error) {
    console.error('Add review error:', error);

    return res.status(500).json({
      message: 'Unable to add review.',
    });
  }
};

// Get reviews for an accommodation
exports.getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      place: req.params.placeId,
    })
      .populate('user', 'name')
      .sort({ createdAt: -1 });

    return res.status(200).json({ reviews });
  } catch (error) {
    console.error('Get reviews error:', error);

    return res.status(500).json({
      message: 'Unable to fetch reviews.',
    });
  }
};
