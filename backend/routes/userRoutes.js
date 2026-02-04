const express = require('express');
const { 
  registerUser, 
  loginUser, 
  sendVerificationCode, 
  verifyAndRegister 
} = require('../controllers/userController');
const router = express.Router();

// Email verification routes
router.post('/signup/send-code', sendVerificationCode);
router.post('/signup/verify', verifyAndRegister);

// Original routes
router.post('/register', registerUser);
router.post('/login', loginUser);

module.exports = router;