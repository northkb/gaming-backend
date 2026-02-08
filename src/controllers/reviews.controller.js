const Review = require('../models/Review.model');

const createReview = async (req, res, next) => {
  try {
    const { title, content, gameName, rating } = req.body;
    const review = await Review.create({
      title,
      content,
      gameName,
      rating,
      author: req.user.id,
    });
    await review.populate('author', 'username avatar');
    res.status(201).json(review);
  } catch (error) {
    next(error);
  }
};

const getAllReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ author: req.user.id })
      .sort({ createdAt: -1 })
      .populate('author', 'username avatar');
    res.status(200).json(reviews);
  } catch (error) {
    next(error);
  }
};

const getReviewById = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id).populate(
      'author',
      'username avatar'
    );
    if (!review) {
      return res.status(404).json({ message: 'Review not found.' });
    }
    const authorId = review.author._id ? review.author._id.toString() : review.author.toString();
    if (authorId !== req.user.id.toString()) {
      return res.status(403).json({ message: 'Access denied. Not your review.' });
    }
    res.status(200).json(review);
  } catch (error) {
    next(error);
  }
};

const updateReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ message: 'Review not found.' });
    }
    if (review.author.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Access denied. Not your review.' });
    }
    const { title, content, gameName, rating } = req.body;
    Object.assign(review, { title, content, gameName, rating });
    await review.save();
    await review.populate('author', 'username avatar');
    res.status(200).json(review);
  } catch (error) {
    next(error);
  }
};

const deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ message: 'Review not found.' });
    }
    if (review.author.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Access denied. Not your review.' });
    }
    await Review.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Review deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createReview,
  getAllReviews,
  getReviewById,
  updateReview,
  deleteReview,
};
