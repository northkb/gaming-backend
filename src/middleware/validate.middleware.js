const Joi = require('joi');

const registerSchema = Joi.object({
  username: Joi.string().min(2).max(50).trim().required(),
  email: Joi.string().email().trim().lowercase().required(),
  password: Joi.string().min(6).required(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().trim().lowercase().required(),
  password: Joi.string().required(),
});

const updateProfileSchema = Joi.object({
  username: Joi.string().min(2).max(50).trim(),
  avatar: Joi.string().trim().allow(''),
  bio: Joi.string().max(500).allow(''),
}).min(1);

const reviewSchema = Joi.object({
  title: Joi.string().max(200).trim().required(),
  content: Joi.string().trim().required(),
  gameName: Joi.string().max(200).trim().required(),
  rating: Joi.number().min(1).max(10).required(),
});

const validate = (schema, property = 'body') => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[property], { abortEarly: false });
    if (error) {
      const message = error.details.map((d) => d.message).join('; ');
      return res.status(400).json({ message });
    }
    req[property] = value;
    next();
  };
};

module.exports = {
  validate,
  registerSchema,
  loginSchema,
  updateProfileSchema,
  reviewSchema,
};
