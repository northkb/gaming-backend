const express = require('express');
const router = express.Router();
const reviewsController = require('../controllers/reviews.controller');
const { protect } = require('../middleware/auth.middleware');
const {
  validate,
  reviewSchema,
} = require('../middleware/validate.middleware');

router.use(protect);

router.post('/', validate(reviewSchema), reviewsController.createReview);
router.get('/', reviewsController.getAllReviews);
router.get('/:id', reviewsController.getReviewById);
router.put('/:id', validate(reviewSchema), reviewsController.updateReview);
router.delete('/:id', reviewsController.deleteReview);

module.exports = router;
