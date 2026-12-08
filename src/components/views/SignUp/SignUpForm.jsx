import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function SignUpForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    studentId: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [status, setStatus] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setStatus('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setStatus('Passwords do not match.');
      return;
    }
    setStatus(`Account created for ${formData.fullName} (${formData.email}).`);
  }

  return (
    <section>
      <h1>Create a CampusCare Account</h1>
      {status && (
        <p role="status">
          <strong>{status}</strong>
        </p>
      )}
      <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>Student Registration</legend>
          <p>
            <label htmlFor="signup-fullName">Full Name:</label>
            <br />
            <input
              id="signup-fullName"
              name="fullName"
              type="text"
              required
              value={formData.fullName}
              onChange={handleChange}
            />
          </p>
          <p>
            <label htmlFor="signup-studentId">Student ID:</label>
            <br />
            <input
              id="signup-studentId"
              name="studentId"
              type="text"
              required
              value={formData.studentId}
              onChange={handleChange}
            />
          </p>
          <p>
            <label htmlFor="signup-email">Campus Email:</label>
            <br />
            <input
              id="signup-email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
            />
          </p>
          <p>
            <label htmlFor="signup-password">Password:</label>
            <br />
            <input
              id="signup-password"
              name="password"
              type="password"
              required
              value={formData.password}
              onChange={handleChange}
            />
          </p>
          <p>
            <label htmlFor="signup-confirmPassword">Confirm Password:</label>
            <br />
            <input
              id="signup-confirmPassword"
              name="confirmPassword"
              type="password"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
            />
          </p>
          <p>
            <button type="submit">Sign Up</button>
          </p>
        </fieldset>
      </form>
      <p>
        Already have an account? <Link to="/signin">Sign In</Link>
      </p>
    </section>
  );
}
