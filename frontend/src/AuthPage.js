import SignIn from './SignIn';
import SignOut from './SignOut';

function AuthPage({ user, onClose, onSignIn, onSignOut, theme, onToggleTheme }) {
  return (
    <main className="auth-screen">
      <section className="auth-screen-hero">
        <div className="auth-brand-row">
          <div className="brand">Movie Booking</div>
          <button type="button" className="theme-toggle auth-theme-toggle" onClick={onToggleTheme}>
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
        </div>

        <p className="auth-kicker">Secure access</p>
        <h1>Sign in to book your tickets</h1>
        <p className="auth-hero-copy">
          Use your account to unlock checkout, keep your booking session active, and continue from any device.
        </p>

        <div className="auth-points">
          <div>
            <strong>Faster checkout</strong>
            <p>Proceed to payment only after authentication.</p>
          </div>
          <div>
            <strong>Google sign-in</strong>
            <p>Continue with a Gmail address from the same screen.</p>
          </div>
          <div>
            <strong>Session restore</strong>
            <p>Your signed-in state stays active on refresh.</p>
          </div>
        </div>
      </section>

      <section className="auth-screen-panel">
        <button type="button" className="auth-screen-close" onClick={onClose} aria-label="Close sign in screen">
          ×
        </button>

        {user ? (
          <SignOut user={user} onClose={onClose} onSignOut={onSignOut} />
        ) : (
          <SignIn onClose={onClose} onSignIn={onSignIn} />
        )}
      </section>
    </main>
  );
}

export default AuthPage;