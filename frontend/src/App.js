import { useEffect, useMemo, useState } from 'react';
import './App.css';
import ForYou from './ForYou';
import Dining from './Dining';
import Movies from './Movies';
import MoviesList from './MoviesList';
import MovieDetails from './MovieDetails';
import IPL from './IPL';
import IPLDetails from './IPLDetails';
import IPLBooking from './IPLBooking';
import AuthPage from './AuthPage';
import Payment from './Payment';
import { createInitialIplMatches } from './iplMatchesData';
import TopNav from './components/layout/TopNav';
import LocationPanel from './components/layout/LocationPanel';
import AppFooter from './components/layout/AppFooter';
import LegalModal from './components/layout/LegalModal';
import { LEGAL_CONTENT } from './constants/legalContent';
import { ALL_CITIES, POPULAR_CITIES } from './constants/cities';
import { readJsonResponse } from './utils/readJsonResponse';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';

function App() {
  const [movies, setMovies] = useState([]);
  const [view, setView] = useState('home'); // home, cinema, seats, payment
  const [selectedMovieId, setSelectedMovieId] = useState(null);
  const [selectedTheater, setSelectedTheater] = useState('');
  const [selectedShowtime, setSelectedShowtime] = useState('');
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [locationPanelOpen, setLocationPanelOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState('Gurugram');
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authPageOpen, setAuthPageOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);
  const [selectedMovieDetail, setSelectedMovieDetail] = useState(null);
  const [iplMatches, setIplMatches] = useState(() => createInitialIplMatches());
  const [selectedIplMatchId, setSelectedIplMatchId] = useState(null);
  const [selectedIplSeats, setSelectedIplSeats] = useState([]);
  const [activeLegalKey, setActiveLegalKey] = useState(null);
  const [theme, setTheme] = useState(() => {
    const storedTheme = localStorage.getItem('movieTicketTheme');
    return storedTheme === 'dark' ? 'dark' : 'light';
  });
  const [authUser, setAuthUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem('movieTicketUser');
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const persistedCity = localStorage.getItem('selectedCity');
    if (persistedCity) {
      setSelectedCity(persistedCity);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('selectedCity', selectedCity);
  }, [selectedCity]);

  useEffect(() => {
    localStorage.setItem('movieTicketTheme', theme);
    document.body.dataset.theme = theme;
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (authUser) {
      localStorage.setItem('movieTicketUser', JSON.stringify(authUser));
    } else {
      localStorage.removeItem('movieTicketUser');
    }
  }, [authUser]);

  useEffect(() => {
    // Restore server-side session (Passport) on refresh.
    let cancelled = false;

    async function loadSessionUser() {
      try {
        const res = await fetch(`${API_BASE_URL}/api/auth/me`, {
          credentials: 'include',
        });

        if (!res.ok) {
          throw new Error('Not signed in');
        }

        const data = await readJsonResponse(res, 'Unable to load session');

        if (!cancelled) {
          setAuthUser(data.user);
        }
      } catch {
        if (!cancelled) {
          setAuthUser(null);
        }
      }
    }

    loadSessionUser();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    async function fetchMovies() {
      try {
        const res = await fetch(`${API_BASE_URL}/api/movies`, { cache: 'no-store' });
        if (!res.ok) throw new Error('Failed to load movies');
        const data = await res.json();
        setMovies(data);
        setSelectedMovieId(data.length ? data[0].id : null);
        setSelectedShowtime(data.length ? data[0].showtimes[0].time : '');
        setSelectedTheater(data.length ? data[0].showtimes[0].theater : '');
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchMovies();
  }, []);

  const selectedMovie = useMemo(
    () => movies.find((movie) => movie.id === Number(selectedMovieId)) || null,
    [movies, selectedMovieId]
  );

  const selectedShow = useMemo(() => {
    if (!selectedMovie || !selectedShowtime || !selectedTheater) return null;
    return selectedMovie.showtimes.find(
      (show) => show.time === selectedShowtime && show.theater === selectedTheater
    );
  }, [selectedMovie, selectedShowtime, selectedTheater]);

  const selectedIplMatch = useMemo(
    () => iplMatches.find((match) => match.id === selectedIplMatchId) || null,
    [iplMatches, selectedIplMatchId]
  );

  const theatersWithTimes = useMemo(() => {
    if (!selectedMovie) return [];
    const grouped = selectedMovie.showtimes.reduce((acc, show) => {
      if (!acc[show.theater]) {
        acc[show.theater] = { theater: show.theater, timings: [] };
      }
      acc[show.theater].timings.push(show);
      return acc;
    }, {});
    return Object.values(grouped);
  }, [selectedMovie]);

  const handleSelectSeat = (seatId) => {
    if (!selectedShow) return;
    const seat = selectedShow.seatMap.find((x) => x.seat === seatId);
    if (!seat || seat.status !== 'available') return;

    setSelectedSeats((prev) =>
      prev.includes(seatId) ? prev.filter((s) => s !== seatId) : [...prev, seatId]
    );
  };

  const handleConfirmPayment = async () => {
    if (!selectedMovie || !selectedShowtime || selectedSeats.length === 0) {
      throw new Error('Please select showtime and at least 1 available seat.');
    }

    const res = await fetch(`${API_BASE_URL}/api/book`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        movieId: selectedMovie.id,
        theater: selectedTheater,
        showtime: selectedShowtime,
        selectedSeats
      })
    });

    const data = await readJsonResponse(res, 'Booking failed');

    if (!res.ok) {
      throw new Error(data.error || 'Booking failed');
    }

    try {
      const refreshed = await fetch(`${API_BASE_URL}/api/movies`, { cache: 'no-store' });
      if (refreshed.ok) {
        setMovies(await refreshed.json());
      }
    } catch {
      // Ignore refresh failures after booking confirmation so success screen still appears.
    }

    setSelectedSeats([]);

    return data;
  };

  const handleSignIn = async (credentials) => {
    const res = await fetch(`${API_BASE_URL}/api/auth/signin`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    const data = await readJsonResponse(res, 'Sign in failed');

    if (!res.ok) {
      throw new Error(data.error || 'Sign in failed');
    }

    setAuthUser(data.user);
    setAuthPageOpen(false);

    if (pendingAction === 'payment') {
      setView('payment');
      setPendingAction(null);
    } else if (pendingAction === 'iplPayment') {
      setView('iplPayment');
      setPendingAction(null);
    }
  };

  const handleSignOut = async () => {
    await fetch(`${API_BASE_URL}/api/auth/signout`, {
      method: 'POST',
      credentials: 'include',
    });

    setAuthUser(null);
    setAuthPageOpen(false);
  };

  const openAuthPage = (action = null) => {
    setPendingAction(action);
    setAuthPageOpen(true);
  };

  const handleProceedToPayment = () => {
    if (!authUser) {
      openAuthPage('payment');
      return;
    }

    if (!selectedSeats.length) {
      return;
    }

    setView('payment');
  };

  const handleSelectIplSeat = (seatId) => {
    if (!selectedIplMatch) return;
    const seat = selectedIplMatch.seatMap.find((item) => item.seat === seatId);
    if (!seat || seat.status !== 'available') return;

    setSelectedIplSeats((prev) =>
      prev.includes(seatId) ? prev.filter((item) => item !== seatId) : [...prev, seatId]
    );
  };

  const handleProceedToIplPayment = () => {
    if (!authUser) {
      openAuthPage('iplPayment');
      return;
    }

    if (!selectedIplSeats.length) {
      return;
    }

    setView('iplPayment');
  };

  const handleConfirmIplPayment = async () => {
    if (!selectedIplMatch || !selectedIplSeats.length) {
      throw new Error('Please select at least 1 available seat.');
    }

    const unavailable = selectedIplSeats.filter((seatId) => {
      const seat = selectedIplMatch.seatMap.find((item) => item.seat === seatId);
      return !seat || seat.status !== 'available';
    });

    if (unavailable.length) {
      throw new Error('Some IPL seats are already booked. Please reselect seats.');
    }

    setIplMatches((prev) =>
      prev.map((match) => {
        if (match.id !== selectedIplMatch.id) return match;

        const nextSeatMap = match.seatMap.map((seat) =>
          selectedIplSeats.includes(seat.seat) ? { ...seat, status: 'booked' } : seat
        );

        return {
          ...match,
          seatMap: nextSeatMap,
          sold: match.sold + selectedIplSeats.length,
        };
      })
    );

    setSelectedIplSeats([]);
  };

  const openMovieDetails = (movie) => {
    setSelectedMovieDetail(movie);
    setView('movieDetails');
    setError(null);
  };

  const handleBookFromDetails = () => {
    if (!selectedMovieDetail) {
      return;
    }

    const matchedMovie = movies.find(
      (movie) => movie.title.toLowerCase() === selectedMovieDetail.title.toLowerCase()
    );

    if (matchedMovie) {
      setSelectedMovieId(matchedMovie.id);
      setView('cinema');
      setSelectedTheater('');
      setSelectedShowtime('');
      setSelectedSeats([]);
      setError(null);
      return;
    }

    setView('home');
  };

  const handleToggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  const activeLegalContent = activeLegalKey ? LEGAL_CONTENT[activeLegalKey] : null;

  if (authPageOpen) {
    return (
      <AuthPage
        user={authUser}
        onClose={() => {
          setAuthPageOpen(false);
          setPendingAction(null);
        }}
        onSignIn={handleSignIn}
        onSignOut={handleSignOut}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />
    );
  }

  if (isLoading) {
    return <div className="loader">Loading movies...</div>;
  }

  if (error && !movies.length) {
    return <div className="error-box">Error: {error}</div>;
  }

  return (
    <main className="app-shell">
      <TopNav
        view={view}
        selectedCity={selectedCity}
        onOpenLocation={() => setLocationPanelOpen(true)}
        onSetView={setView}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        authUser={authUser}
        onOpenAuth={() => openAuthPage()}
      />

      {locationPanelOpen && (
        <LocationPanel
          selectedCity={selectedCity}
          onChangeCity={setSelectedCity}
          popularCities={POPULAR_CITIES}
          allCities={ALL_CITIES}
          onClose={() => setLocationPanelOpen(false)}
          onLocationError={setError}
        />
      )}

      {view === 'home' && (
        <ForYou 
          movies={movies} 
          onSelectMovie={(movieId) => {
            setSelectedMovieId(movieId);
            setView('cinema');
            setSelectedTheater('');
            setSelectedShowtime('');
            setSelectedSeats([]);
            setError(null);
          }}
        />
      )}

      {view === 'dining' && <Dining />}

      {view === 'movies' && (
        <MoviesList 
          onOpenMovie={openMovieDetails}
        />
      )}

      {view === 'movieDetails' && (
        <MovieDetails
          movie={selectedMovieDetail}
          onBack={() => setView('movies')}
        />
      )}

      {view === 'ipl' && (
        <IPL
          matches={iplMatches}
          onOpenMatchDetails={(match) => {
            setSelectedIplMatchId(match.id);
            setSelectedIplSeats([]);
            setView('iplDetails');
          }}
        />
      )}

      {view === 'iplDetails' && (
        <IPLDetails
          match={selectedIplMatch}
          onBack={() => setView('ipl')}
          onBookTickets={() => {
            setSelectedIplSeats([]);
            setView('iplSeats');
          }}
        />
      )}

      {view === 'iplSeats' && (
        <IPLBooking
          match={selectedIplMatch}
          selectedSeats={selectedIplSeats}
          onSelectSeat={handleSelectIplSeat}
          onProceedToPayment={handleProceedToIplPayment}
          onBack={() => setView('iplDetails')}
        />
      )}

      {view === 'iplPayment' && selectedIplMatch && (
        <Payment
          selectedMovie={{
            title: selectedIplMatch.title,
            basePrice: selectedIplMatch.basePrice,
          }}
          selectedTheater={selectedIplMatch.stadium}
          selectedShowtime={selectedIplMatch.date}
          selectedSeats={selectedIplSeats}
          onConfirmPayment={handleConfirmIplPayment}
          onBackToSeats={() => setView('iplSeats')}
          onDone={() => {
            setView('ipl');
            setSelectedIplSeats([]);
          }}
        />
      )}

      {(view === 'cinema' || view === 'seats') && (
        <Movies
          view={view}
          selectedMovie={selectedMovie}
          selectedTheater={selectedTheater}
          selectedShowtime={selectedShowtime}
          selectedSeats={selectedSeats}
          theatersWithTimes={theatersWithTimes}
          selectedShow={selectedShow}
          onSelectTheater={(theater) => setSelectedTheater(theater)}
          onSelectShowtime={(theater, time) => {
            setSelectedTheater(theater);
            setSelectedShowtime(time);
            setView('seats');
            setSelectedSeats([]);
            setError(null);
          }}
          onSelectSeat={handleSelectSeat}
          onProceedToPayment={() => {
            handleProceedToPayment();
          }}
          onBackToCinema={() => {
            setView('cinema');
            setSelectedSeats([]);
          }}
          onBackToHome={() => {
            setView('home');
            setSelectedSeats([]);
          }}
        />
      )}

      {view === 'payment' && (
        <Payment
          selectedMovie={selectedMovie}
          selectedTheater={selectedTheater}
          selectedShowtime={selectedShowtime}
          selectedSeats={selectedSeats}
          onConfirmPayment={handleConfirmPayment}
          onBackToSeats={() => setView('seats')}
          onDone={() => {
            setView('home');
            setSelectedSeats([]);
            setSelectedShowtime('');
            setSelectedTheater('');
          }}
        />
      )}

      <AppFooter onOpenLegal={setActiveLegalKey} />

      <LegalModal content={activeLegalContent} onClose={() => setActiveLegalKey(null)} />
    </main>
  );
}

export default App;

