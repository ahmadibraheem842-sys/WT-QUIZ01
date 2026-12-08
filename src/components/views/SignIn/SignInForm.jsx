import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function SignInForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    setMessage(`Signed in as ${email}.`);
  }

  return (
    <section>
      <h1>Sign In to CampusCare</h1>
      {message && (
        <p role="status">
          <strong>{message}</strong>
        </p>
      )}
      <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>Student Account Sign In</legend>
          <p>
            <label htmlFor="signin-email">Campus Email:</label>
            <br />
            <input
              id="signin-email"
              type="email"
              required
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setMessage('');
              }}
            />
          </p>
          <p>
            <label htmlFor="signin-password">Password:</label>
            <br />
            <input
              id="signin-password"
              type="password"
              required
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setMessage('');
              }}
            />
          </p>
          <p>
            <button type="submit">Sign In</button>
          </p>
        </fieldset>
      </form>
      <p>
        Need a student support account? <Link to="/signup">Sign Up</Link>
      </p>
    </section>
  );
}
