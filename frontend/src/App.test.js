import { render, screen, waitFor } from '@testing-library/react';
import { act } from 'react';
import userEvent from '@testing-library/user-event';
import App from './App';

const movies = [
  {
    id: 1,
    title: 'Demo Movie',
    rating: 'UA',
    language: 'English',
    duration: '2h 10m',
    location: 'Demo City',
    image: 'https://example.com/demo.jpg',
    basePrice: 200,
    showtimes: [
      {
        theater: 'Demo PVR',
        time: '10:00 AM',
        totalSeats: 20,
        sold: 0,
        seatMap: [
          { seat: 'A1', status: 'available' },
          { seat: 'A2', status: 'available' },
        ],
      },
    ],
  },
];

test('opens the sign in panel from the profile button', async () => {
  const signedInUser = {
    name: 'Parth',
    email: 'parth@example.com',
  };

  const jsonResponse = (payload, ok = true) => ({
    ok,
    headers: {
      get: (name) => (name.toLowerCase() === 'content-type' ? 'application/json' : ''),
    },
    json: async () => payload,
  });

  jest.spyOn(window, 'fetch').mockImplementation(async (url, options = {}) => {
    if (url === 'http://localhost:5000/api/movies') {
      return jsonResponse(movies);
    }

    if (url === 'http://localhost:5000/api/auth/signin') {
      return jsonResponse({
        message: 'Signed in successfully',
        user: signedInUser,
      });
    }

    if (url === 'http://localhost:5000/api/auth/signout') {
      return jsonResponse({ message: 'Signed out successfully' });
    }

    if (url === 'http://localhost:5000/api/auth/me') {
      return jsonResponse({ error: 'Not signed in' }, false);
    }

    return jsonResponse({ error: `Unexpected request: ${options.method || 'GET'} ${url}` }, false);
  });

  render(<App />);

  expect(await screen.findByText(/top movies and shows near you/i)).toBeInTheDocument();

  await userEvent.click(screen.getByRole('button', { name: /open sign in/i }));

  expect(screen.getByRole('heading', { name: /sign in/i })).toBeInTheDocument();

  await userEvent.type(screen.getByLabelText(/name/i), 'Parth');
  await userEvent.type(screen.getByLabelText(/email/i), 'parth@example.com');
  await userEvent.type(screen.getByLabelText(/password/i), 'secret123');
  await userEvent.click(screen.getByRole('button', { name: /^sign in$/i }));

  await waitFor(() =>
    expect(screen.getByRole('button', { name: /open account menu for parth/i })).toBeInTheDocument()
  );

  await act(async () => {
    await userEvent.click(screen.getByRole('button', { name: /open account menu for parth/i }));
    await userEvent.click(screen.getByRole('button', { name: /^sign out$/i }));
  });

  await waitFor(() => expect(screen.getByRole('button', { name: /open sign in/i })).toBeInTheDocument());
});
