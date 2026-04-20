import SignIn from './SignIn';
import SignOut from './SignOut';

function AuthPanel({ open, user, onClose, onSignIn, onSignOut }) {
  if (!open) {
    return null;
  }

  return (
    <div className="auth-overlay" onClick={onClose}>
      <section className="auth-panel" onClick={(event) => event.stopPropagation()}>
        {user ? (
          <SignOut user={user} onClose={onClose} onSignOut={onSignOut} />
        ) : (
          <SignIn onClose={onClose} onSignIn={onSignIn} />
        )}
      </section>
    </div>
  );
}

export default AuthPanel;