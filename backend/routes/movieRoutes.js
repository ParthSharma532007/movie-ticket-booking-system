const express = require('express');
const asyncHandler = require('../middleware/asyncHandler');
const {
  listMovies,
  getMovie,
  createBooking,
} = require('../controllers/movieController');

const router = express.Router();

router.get('/movies', asyncHandler(listMovies));
router.get('/movies/:id', asyncHandler(getMovie));
router.post('/book', asyncHandler(createBooking));

module.exports = router;
