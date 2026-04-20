function generateSeatMap(totalSeats, sold) {
  const map = [];
  for (let i = 0; i < totalSeats; i += 1) {
    map.push({ seat: `S${i + 1}`, status: i < sold ? 'booked' : 'available' });
  }
  return map;
}

let movies = [
  {
    id: 1,
    title: 'Dune: Part Two',
    rating: 'A',
    language: 'English',
    location: 'Gurugram',
    duration: '3h 30m',
    basePrice: 350,
    image: '/media/dune-part-two.jpg',
    showtimes: [
      { time: '11:00 AM', theater: 'PVR Phoenix Mills', totalSeats: 40, sold: 12, seatMap: generateSeatMap(40, 12) },
      { time: '2:30 PM', theater: 'INOX Jio World', totalSeats: 40, sold: 5, seatMap: generateSeatMap(40, 5) },
      { time: '6:00 PM', theater: 'Cinepolis Fun Republic', totalSeats: 40, sold: 23, seatMap: generateSeatMap(40, 23) }
    ]
  },
  {
    id: 2,
    title: 'Jawan',
    rating: 'A',
    language: 'Hindi',
    location: 'Delhi NCR',
    duration: '2h 45m',
    basePrice: 250,
    image: '/media/jawan-alt.jpg',
    showtimes: [
      { time: '12:00 PM', theater: 'PVR Phoenix Mills', totalSeats: 40, sold: 8, seatMap: generateSeatMap(40, 8) },
      { time: '3:45 PM', theater: 'INOX Jio World', totalSeats: 40, sold: 17, seatMap: generateSeatMap(40, 17) },
      { time: '7:15 PM', theater: 'Cinepolis Fun Republic', totalSeats: 40, sold: 29, seatMap: generateSeatMap(40, 29) }
    ]
  },
  {
    id: 3,
    title: 'Barbie',
    rating: 'U',
    language: 'English',
    location: 'Mumbai',
    duration: '2h 10m',
    basePrice: 220,
    image: '/media/barbie.jpg',
    showtimes: [
      { time: '10:30 AM', theater: 'PVR Phoenix Mills', totalSeats: 40, sold: 9, seatMap: generateSeatMap(40, 9) },
      { time: '1:30 PM', theater: 'INOX Jio World', totalSeats: 40, sold: 15, seatMap: generateSeatMap(40, 15) },
      { time: '4:15 PM', theater: 'Cinepolis Fun Republic', totalSeats: 40, sold: 31, seatMap: generateSeatMap(40, 31) }
    ]
  },
  {
    id: 4,
    title: 'Oppenheimer',
    rating: 'A',
    language: 'English',
    location: 'Bengaluru',
    duration: '3h 00m',
    basePrice: 300,
    image: '/media/oppenheimer-alt.jpg',
    showtimes: [
      { time: '10:00 AM', theater: 'PVR Phoenix Mills', totalSeats: 40, sold: 6, seatMap: generateSeatMap(40, 6) },
      { time: '1:15 PM', theater: 'INOX Jio World', totalSeats: 40, sold: 14, seatMap: generateSeatMap(40, 14) },
      { time: '5:30 PM', theater: 'Cinepolis Fun Republic', totalSeats: 40, sold: 22, seatMap: generateSeatMap(40, 22) }
    ]
  },
  {
    id: 5,
    title: 'Animal',
    rating: 'A',
    language: 'Hindi',
    location: 'Chennai',
    duration: '3h 15m',
    basePrice: 260,
    image: '/media/animal-alt.jpg',
    showtimes: [
      { time: '9:30 AM', theater: 'PVR Phoenix Mills', totalSeats: 40, sold: 11, seatMap: generateSeatMap(40, 11) },
      { time: '12:45 PM', theater: 'INOX Jio World', totalSeats: 40, sold: 19, seatMap: generateSeatMap(40, 19) },
      { time: '8:00 PM', theater: 'Cinepolis Fun Republic', totalSeats: 40, sold: 28, seatMap: generateSeatMap(40, 28) }
    ]
  },
  {
    id: 6,
    title: 'Killers of the Flower Moon',
    rating: 'A',
    language: 'English',
    location: 'Hyderabad',
    duration: '3h 26m',
    basePrice: 320,
    image: '/media/killers-of-the-flower-moon.jpg',
    showtimes: [
      { time: '11:30 AM', theater: 'PVR Phoenix Mills', totalSeats: 40, sold: 7, seatMap: generateSeatMap(40, 7) },
      { time: '3:00 PM', theater: 'INOX Jio World', totalSeats: 40, sold: 13, seatMap: generateSeatMap(40, 13) },
      { time: '7:45 PM', theater: 'Cinepolis Fun Republic', totalSeats: 40, sold: 26, seatMap: generateSeatMap(40, 26) }
    ]
  },
  {
    id: 7,
    title: 'Bhool Bhulaiya 3',
    rating: 'U/A',
    language: 'Hindi',
    location: 'Kolkata',
    duration: '2h 20m',
    basePrice: 240,
    image: '/media/bhool-bhulaiyaa-3.jpg',
    showtimes: [
      { time: '10:15 AM', theater: 'PVR Phoenix Mills', totalSeats: 40, sold: 18, seatMap: generateSeatMap(40, 18) },
      { time: '2:00 PM', theater: 'INOX Jio World', totalSeats: 40, sold: 21, seatMap: generateSeatMap(40, 21) },
      { time: '6:30 PM', theater: 'Cinepolis Fun Republic', totalSeats: 40, sold: 33, seatMap: generateSeatMap(40, 33) }
    ]
  },
  {
    id: 8,
    title: 'Pathaan',
    rating: 'U/A',
    language: 'Hindi',
    location: 'Pune',
    duration: '2h 28m',
    basePrice: 270,
    image: '/media/pathaan.jpg',
    showtimes: [
      { time: '11:00 AM', theater: 'PVR Phoenix Mills', totalSeats: 40, sold: 10, seatMap: generateSeatMap(40, 10) },
      { time: '3:30 PM', theater: 'INOX Jio World', totalSeats: 40, sold: 16, seatMap: generateSeatMap(40, 16) },
      { time: '7:00 PM', theater: 'Cinepolis Fun Republic', totalSeats: 40, sold: 30, seatMap: generateSeatMap(40, 30) }
    ]
  },
  {
    id: 9,
    title: 'Pushpa 2: The Rule',
    rating: 'U/A',
    language: 'Telugu',
    location: 'Goa',
    duration: '3h 20m',
    basePrice: 280,
    image: '/media/pushpa-2.jpg',
    showtimes: [
      { time: '12:30 PM', theater: 'PVR Phoenix Mills', totalSeats: 40, sold: 14, seatMap: generateSeatMap(40, 14) },
      { time: '4:00 PM', theater: 'INOX Jio World', totalSeats: 40, sold: 20, seatMap: generateSeatMap(40, 20) },
      { time: '8:15 PM', theater: 'Cinepolis Fun Republic', totalSeats: 40, sold: 25, seatMap: generateSeatMap(40, 25) }
    ]
  },
  {
    id: 10,
    title: 'Gadar 2',
    rating: 'U/A',
    language: 'Hindi',
    location: 'Jaipur',
    duration: '2h 42m',
    basePrice: 250,
    image: '/media/gadar-2.jpg',
    showtimes: [
      { time: '9:45 AM', theater: 'PVR Phoenix Mills', totalSeats: 40, sold: 8, seatMap: generateSeatMap(40, 8) },
      { time: '1:20 PM', theater: 'INOX Jio World', totalSeats: 40, sold: 18, seatMap: generateSeatMap(40, 18) },
      { time: '5:40 PM', theater: 'Cinepolis Fun Republic', totalSeats: 40, sold: 24, seatMap: generateSeatMap(40, 24) }
    ]
  }
];

function getAllMovies() {
  return movies;
}

function getMovieById(movieId) {
  return movies.find((movie) => movie.id === Number(movieId));
}

function bookSeats({ movieId, theater, showtime, selectedSeats }) {
  const movie = getMovieById(movieId);
  if (!movie) {
    return { status: 404, body: { error: 'Movie not found' } };
  }

  const show = movie.showtimes.find((item) => item.time === showtime && item.theater === theater);
  if (!show) {
    return { status: 404, body: { error: 'Showtime not found' } };
  }

  const unavailable = selectedSeats.filter((seat) => {
    const seatObj = show.seatMap.find((item) => item.seat === seat);
    return !seatObj || seatObj.status !== 'available';
  });

  if (unavailable.length > 0) {
    return {
      status: 409,
      body: { error: 'Some seats are already booked', unavailable },
    };
  }

  selectedSeats.forEach((seat) => {
    const seatObj = show.seatMap.find((item) => item.seat === seat);
    if (seatObj) {
      seatObj.status = 'booked';
    }
  });

  show.sold += selectedSeats.length;

  return {
    status: 200,
    body: {
      message: 'Booking confirmed',
      movie: movie.title,
      showtime,
      seats: selectedSeats,
      total: selectedSeats.length * movie.basePrice,
      remaining: show.totalSeats - show.sold,
    },
  };
}

module.exports = {
  getAllMovies,
  getMovieById,
  bookSeats,
};
