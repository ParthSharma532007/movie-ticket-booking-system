import React from 'react';

function MoviesList({ onOpenMovie }) {
  const popularMovies = [
    {
      id: 1,
      title: 'Avatar: The Way of Water',
      rating: 'U/A',
      language: 'English',
      location: 'Gurugram',
      duration: '3h 12m',
      image: 'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg',
      year: '2022',
      imdbRating: '7.6',
      director: 'James Cameron',
      starring: 'Sam Worthington, Zoe Saldaña, Sigourney Weaver',
      genre: 'Action, Adventure, Sci-Fi',
      description: 'Jake Sully lives with his new family on the planet of Pandora and must protect them from a familiar threat returning to finish what was previously started.',
      basePrice: 350,
    },
    
    {
      id: 2,
      title: 'Dune: Part Two',
      rating: 'U/A',
      language: 'English',
      location: 'Delhi',
      duration: '2h 46m',
      image: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
      year: '2024',
      imdbRating: '8.7',
      director: 'Denis Villeneuve',
      starring: 'Timothée Chalamet, Zendaya, Rebecca Ferguson',
      genre: 'Action, Adventure, Drama',
      description: 'Paul Atreides unites with the Fremen and begins a spiritual and political journey to avenge his family and shape the fate of the universe.',
      basePrice: 340,
    },
    {
      id: 3,
      title: 'The Nun II',
      rating: 'A',
      language: 'English',
      location: 'Jaipur',
      duration: '2h 50m',
      image: 'https://image.tmdb.org/t/p/w500/5gzzkR7y3hnY8AD1wXjCnVlHba5.jpg',
      year: '2023',
      imdbRating: '5.6',
      director: 'Michael Chaves',
      starring: 'Taissa Farmiga, Jonas Bloquet, Storm Reid',
      genre: 'Horror, Mystery, Thriller',
      description: 'Sister Irene once again faces the demonic force known as Valak in a chilling story set in 1950s Europe.',
      basePrice: 310,
    },
    {
      id: 4,
      title: 'Oppenheimer',
      rating: 'A',
      language: 'English',
      location: 'Goa',
      duration: '3h 0m',
      image: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
      year: '2023',
      imdbRating: '8.3',
      director: 'Christopher Nolan',
      starring: 'Cillian Murphy, Emily Blunt, Robert Downey Jr.',
      genre: 'Biography, Drama, History',
      description: 'The story of J. Robert Oppenheimer and the creation of the atomic bomb, shown through a tense and dramatic lens.',
      basePrice: 330,
    },
    {
      id: 5,
      title: 'Animal',
      rating: 'A',
      language: 'Hindi',
      location: 'Gurugram',
      duration: '3h 15m',
      image: 'https://image.tmdb.org/t/p/w500/8FhKnPpql374qyyHAkZDld93IUw.jpg',
      year: '2023',
      imdbRating: '6.1',
      director: 'Sandeep Reddy Vanga',
      starring: 'Ranbir Kapoor, Anil Kapoor, Bobby Deol',
      genre: 'Action, Crime, Drama',
      description: 'A son’s troubled relationship with his father pushes him into a violent world of revenge and emotional conflict.',
      basePrice: 290,
    },
    {
      id: 6,
      title: 'The Marvels',
      rating: 'U/A',
      language: 'English',
      location: 'Mumbai',
      duration: '1h 45m',
      image: 'https://image.tmdb.org/t/p/w500/Ag3D9qXjhJ2FUkrlJ0Cv1pgxqYQ.jpg',
      year: '2023',
      imdbRating: '5.5',
      director: 'Nia DaCosta',
      starring: 'Brie Larson, Teyonah Parris, Iman Vellani',
      genre: 'Action, Adventure, Fantasy',
      description: 'Captain Marvel, Ms. Marvel, and Monica Rambeau are forced to work together after their powers become entangled.',
      basePrice: 320,
    },
    {
      id: 7,
      title: 'Killers of the Flower Moon',
      rating: 'A',
      language: 'English',
      location: 'Delhi',
      duration: '3h 26m',
      image: 'https://image.tmdb.org/t/p/w500/dB6Krk806zeqd0YNp2ngQ9zXteH.jpg',
      year: '2023',
      imdbRating: '7.8',
      director: 'Martin Scorsese',
      starring: 'Leonardo DiCaprio, Robert De Niro, Lily Gladstone',
      genre: 'Crime, Drama, History',
      description: 'Based on true events, the film follows the Osage murders and the birth of the FBI investigation in 1920s Oklahoma.',
      basePrice: 330,
    },
    {
      id: 8,
      title: 'Bade Miyan Chote Miyan',
      rating: 'U/A',
      language: 'Hindi',
      location: 'Bengaluru',
      duration: '2h 37m',
      image: 'https://upload.wikimedia.org/wikipedia/en/3/3f/Bade_Miyan_Chote_Miyan_film_poster.jpg',
      year: '2024',
      imdbRating: '4.6',
      director: 'Ali Abbas Zafar',
      starring: 'Akshay Kumar, Tiger Shroff, Prithviraj Sukumaran',
      genre: 'Action, Thriller',
      description: 'Two elite soldiers are brought together to stop a masked enemy and save the nation in a fast-paced action ride.',
      basePrice: 275,
    },
    {
      id: 9,
      title: 'Pushpa 2: The Rule',
      rating: 'U/A',
      language: 'Telugu',
      location: 'Kolkata',
      duration: '3h 20m',
      image: 'https://cinetvartistcard.com/wp-content/uploads/2024/12/img_8803-1.jpg',
      year: '2024',
      imdbRating: '7.7',
      director: 'Sukumar',
      starring: 'Allu Arjun, Rashmika Mandanna, Fahadh Faasil',
      genre: 'Action, Crime, Drama',
      description: 'Pushpa’s empire grows stronger as he faces new enemies, power struggles, and personal battles in this sequel.',
      basePrice: 300,
    },
    {
      id: 10,
      title: 'Gadar 2',
      rating: 'U/A',
      language: 'Hindi',
      location: 'Pune',
      duration: '2h 42m',
      image: 'https://m.media-amazon.com/images/M/MV5BZDAxZTliYWUtMjBiNS00NDBlLTgzNGMtYjhjZjc3ZmU5Y2Q1XkEyXkFqcGc@._V1_.jpg',
      year: '2023',
      imdbRating: '5.1',
      director: 'Anil Sharma',
      starring: 'Sunny Deol, Ameesha Patel, Utkarsh Sharma',
      genre: 'Action, Drama',
      description: 'Tara Singh crosses borders again to save his family and country in a high-emotion patriotic sequel.',
      basePrice: 260,
    },
    {
      id: 11,
      title: 'Jawan',
      rating: 'A',
      language: 'Hindi',
      location: 'Jaipur',
      duration: '2h 49m',
      image: 'https://image.tmdb.org/t/p/w500/jFt1gS4BGHlK8xt76Y81Alp4dbt.jpg',
      year: '2023',
      imdbRating: '7.2',
      director: 'Atlee',
      starring: 'Shah Rukh Khan, Nayanthara, Vijay Sethupathi',
      genre: 'Action, Thriller, Drama',
      description: 'A vigilante on a mission creates a chain of daring heists and justice-driven retaliation to expose corruption.',
      basePrice: 280,
    },
    {
      id: 12,
      title: 'Barbie',
      rating: 'U',
      language: 'English',
      location: 'Goa',
      duration: '2h 14m',
      image: 'https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg',
      year: '2023',
      imdbRating: '6.8',
      director: 'Greta Gerwig',
      starring: 'Margot Robbie, Ryan Gosling, America Ferrera',
      genre: 'Adventure, Comedy, Fantasy',
      description: 'Barbie leaves her perfect world and discovers what it means to live in the real world in a bright, playful story.',
      basePrice: 290,
    }
  ];

  return (
    <>
      <section className="hero">
        <h1>Popular Movies Near You</h1>
        <p>Browse and book tickets for the latest releases</p>
      </section>

      <section className="card-grid">
        {popularMovies.map((movie) => (
          <article key={movie.id} className="activity-card" onClick={() => onOpenMovie(movie)}>
            <div
              className="card-image"
              style={{ backgroundImage: `url(${movie.image})` }}
              aria-label={movie.title}
            >
              <span className="tag">{movie.rating} | {movie.language}</span>
            </div>
            <div className="card-body">
              <h2>{movie.title}</h2>
              <p className="subtitle">{movie.duration}</p>
              <p className="meta">{movie.location}</p>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}

export default MoviesList;
