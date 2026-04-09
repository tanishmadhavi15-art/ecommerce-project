import { useState } from 'react';
import './SignIn.css';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function SignIn({ onBack, onAuthSuccess }) {
  const [isCreateMode, setIsCreateMode] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const resetMessages = () => {
    setErrorMessage('');
    setSuccessMessage('');
  };

  const toggleMode = () => {
    resetMessages();
    setIsCreateMode((prev) => !prev);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    resetMessages();
    setIsSubmitting(true);

    try {
      if (isCreateMode) {
        const signupResponse = await fetch(`${API_BASE}/users/signup`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password }),
        });

        const signupData = await signupResponse.json();
        if (!signupResponse.ok) {
          throw new Error(signupData.error || 'Unable to create account');
        }

        setSuccessMessage('Account created successfully. You can now sign in.');
        setIsCreateMode(false);
        setName('');
        setPassword('');
        return;
      }

      const signinResponse = await fetch(`${API_BASE}/users/signin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, remember_me: rememberMe }),
      });

      const signinData = await signinResponse.json();
      if (!signinResponse.ok) {
        throw new Error(signinData.error || 'Unable to sign in');
      }

      console.log('Signin response:', signinData);
      console.log('User from backend:', signinData.user);
      
      localStorage.setItem('token', signinData.token);
      localStorage.setItem('user', JSON.stringify(signinData.user));
      setSuccessMessage('Signed in successfully.');
      if (onAuthSuccess) {
        onAuthSuccess(signinData.user);
      }
    } catch (error) {
      setErrorMessage(error.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="signin-page">
      <section className="signin-panel">
        <div className="brand-column">
          {onBack && (
            <button type="button" className="back-home-btn" onClick={onBack}>
              Back to home
            </button>
          )}
          <p className="brand-kicker">Welcome back</p>
          <h1>SwiftCart</h1>
          <p className="brand-copy">
            Sign in to SwiftCart to continue shopping, track orders, and unlock member-only offers.
          </p>
          <ul className="brand-points" aria-label="Account benefits">
            <li>Fast checkout in one click</li>
            <li>Exclusive daily discount drops</li>
            <li>Order updates delivered instantly</li>
          </ul>
        </div>

        <div className="form-card">
          <h2>{isCreateMode ? 'Create your account' : 'Sign in to your account'}</h2>
          <p>
            {isCreateMode
              ? 'Create a new account using your email and password.'
              : 'Use your email and password to continue.'}
          </p>

          {errorMessage && <p className="form-feedback error">{errorMessage}</p>}
          {successMessage && <p className="form-feedback success">{successMessage}</p>}

          <form className="signin-form" onSubmit={handleSubmit}>
            {isCreateMode && (
              <>
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  required={isCreateMode}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </>
            )}
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />

            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />

            {!isCreateMode && (
              <div className="signin-row">
                <label className="remember-wrap" htmlFor="remember">
                  <input
                    id="remember"
                    name="remember"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(event) => setRememberMe(event.target.checked)}
                  />
                  Remember me
                </label>
                <a href="#!">Forgot password?</a>
              </div>
            )}

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? (isCreateMode ? 'Creating account...' : 'Signing in...')
                : (isCreateMode ? 'Create Account' : 'Sign In')}
            </button>
          </form>

          <p className="signup-line">
            {isCreateMode ? 'Already have an account?' : 'New here?'}{' '}
            <button type="button" className="link-btn" onClick={toggleMode}>
              {isCreateMode ? 'Sign in' : 'Create an account'}
            </button>
          </p>
        </div>
      </section>
    </main>
  );
}

export default SignIn;
