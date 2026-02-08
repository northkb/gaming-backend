const express = require('express');
const router = express.Router();
const usersController = require('../controllers/users.controller');
const { protect } = require('../middleware/auth.middleware');
const {
  validate,
  updateProfileSchema,
} = require('../middleware/validate.middleware');

router.use(protect);

router.get('/profile', usersController.getProfile);
router.put('/profile', validate(updateProfileSchema), usersController.updateProfile);

module.exports = router;
