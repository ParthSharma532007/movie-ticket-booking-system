import { useState } from 'react';

function SignIn({ onClose, onSignIn }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !password.trim()) {
      setFormError('Please fill in all fields.');
      return;
    }

    try {
      setIsSubmitting(true);
      setFormError('');

      await onSignIn({
        name: name.trim(),
        email: email.trim(),
        password,
      });

      setName('');
      setEmail('');
      setPassword('');
    } catch (error) {
      setFormError(error.message || 'Sign in failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="auth-header">
        <div>
          <p className="auth-eyebrow">Welcome back</p>
          <h2>Sign in</h2>
          <p className="auth-copy">Use your details to open your account menu and sign out later.</p>
        </div>
        <button type="button" className="auth-close" onClick={onClose} aria-label="Close sign in panel">
          ×
        </button>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        {formError && <p className="auth-error">{formError}</p>}
        <label>
          Name
          <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" />
        </label>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="name@example.com"
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter password"
          />
        </label>

        <div className="auth-actions">
          <button type="button" className="btn auth-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn auth-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Signing in...' : 'Sign in'}
          </button>
        </div>
      </form>
    </>
  );
}

export default SignIn;