import { useState } from 'react';

function SignOut({ user, onClose, onSignOut }) {
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState('');

  const initials = user.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

  return (
    <>
      <div className="auth-header">
        <div>
          <p className="auth-eyebrow">Account</p>
          <h2>Signed in</h2>
          <p className="auth-copy">You are currently signed in on this device.</p>
        </div>
        <button type="button" className="auth-close" onClick={onClose} aria-label="Close account panel">
          ×
        </button>
      </div>

      <div className="account-card">
        <div className="account-avatar" aria-hidden="true">
          {initials || 'U'}
        </div>
        <div>
          <strong>{user.name}</strong>
          <p>{user.email}</p>
        </div>
      </div>

      {signOutError && <p className="auth-error">{signOutError}</p>}

      <div className="auth-actions">
        <button type="button" className="btn auth-secondary" onClick={onClose}>
          Close
        </button>
        <button
          type="button"
          className="btn auth-danger"
          disabled={isSigningOut}
          onClick={async () => {
            try {
              setIsSigningOut(true);
              setSignOutError('');
              await onSignOut();
            } catch (error) {
              setSignOutError(error.message || 'Sign out failed.');
            } finally {
              setIsSigningOut(false);
            }
          }}
        >
          {isSigningOut ? 'Signing out...' : 'Sign out'}
        </button>
      </div>
    </>
  );
}

export default SignOut;