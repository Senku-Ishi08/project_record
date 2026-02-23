const { body, validationResult } = require('express-validator');

const userSendCodeValidators = [
  body('email').isEmail().withMessage('A valid email is required')
];

const verifyAndRegisterValidators = [
  body('name').isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('email').isEmail().withMessage('A valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 10 characters'),
  body('code').notEmpty().withMessage('Verification code is required')
];

const registerValidators = [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('A valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 10 characters')
];

const loginValidators = [
  body('email').isEmail().withMessage('A valid email is required'),
  body('password').notEmpty().withMessage('Password is required')
];

const projectValidators = [
  body('title').isLength({ min: 3 }).withMessage('Title must be at least 3 characters'),
  body('description').isLength({ min: 10 }).withMessage('Description must be at least 10 characters'),
  body('budget').notEmpty().withMessage('Budget is required').bail().isFloat({ gt: 0 }).withMessage('Budget must be a positive number'),
  body('startDate').optional().isISO8601().withMessage('startDate must be a valid ISO8601 date'),
  body('targetCompletion').optional().isISO8601().withMessage('targetCompletion must be a valid ISO8601 date'),
  body('projectStage').optional().isIn(['Ongoing', 'Planned', 'Completed']).withMessage('Invalid project stage')
];

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array().map(e => ({ field: e.param, message: e.msg })) });
  }
  next();
};

module.exports = {
  userSendCodeValidators,
  verifyAndRegisterValidators,
  registerValidators,
  loginValidators,
  projectValidators,
  handleValidation
};
