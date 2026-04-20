const express = require('express');
const asyncHandler = require('../middleware/asyncHandler');
const {
  signIn,
  getCurrentUser,
  signOut,
} = require('../controllers/authController');

const router = express.Router();

router.post('/signin', asyncHandler(signIn));
router.get('/me', asyncHandler(getCurrentUser));
router.post('/signout', asyncHandler(signOut));

module.exports = router;
