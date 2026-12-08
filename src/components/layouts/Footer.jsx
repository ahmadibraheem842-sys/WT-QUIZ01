import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer>
      <hr />
      <p>
        <strong>CampusCare Student Support</strong> — Confidential support for student wellness,
        academics, housing, financial relief, and campus safety.
      </p>
      <p>
        <Link to="/">Home</Link> |{' '}
        <Link to="/about">About</Link> |{' '}
        <Link to="/contact">Contact</Link> |{' '}
        <Link to="/signin">Sign In</Link> |{' '}
        <Link to="/signup">Sign Up</Link>
      </p>
      <p>
        <small>&copy; {new Date().getFullYear()} CampusCare Student Support</small>
      </p>
    </footer>
  );
}
