const { getAllMovies, getMovieById, bookSeats } = require('../models/movieModel');

function listMovies(req, res) {
  res.json(getAllMovies());
}

function getMovie(req, res) {
  const movie = getMovieById(req.params.id);
  if (!movie) {
    return res.status(404).json({ error: 'Movie not found' });
  }

  return res.json(movie);
}

function createBooking(req, res) {
  const { movieId, theater, showtime, selectedSeats } = req.body;

  if (!movieId || !theater || !showtime || !Array.isArray(selectedSeats) || selectedSeats.length === 0) {
    return res.status(400).json({ error: 'Invalid booking details' });
  }

  const result = bookSeats({ movieId, theater, showtime, selectedSeats });
  return res.status(result.status).json(result.body);
}

module.exports = {
  listMovies,
  getMovie,
  createBooking,
};
