const express = require('express');
const { 
  registerUser, 
  loginUser, 
  sendVerificationCode, 
  verifyAndRegister 
} = require('../controllers/userController');
const {
  userSendCodeValidators,
  verifyAndRegisterValidators,
  registerValidators,
  loginValidators,
  handleValidation
} = require('../middleware/validation');

const router = express.Router();

// Email verification routes with validation
router.post('/signup/send-code', userSendCodeValidators, handleValidation, sendVerificationCode);
router.post('/signup/verify', verifyAndRegisterValidators, handleValidation, verifyAndRegister);

// Original routes with validation
router.post('/register', registerValidators, handleValidation, registerUser);
router.post('/login', loginValidators, handleValidation, loginUser);

module.exports = router;