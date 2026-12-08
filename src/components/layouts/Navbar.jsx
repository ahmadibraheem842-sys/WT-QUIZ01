import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <header>
      <p>
        <strong>CampusCare Student Support</strong>
      </p>
      <nav aria-label="Main navigation">
        <Link to="/">Home</Link> |{' '}
        <Link to="/about">About</Link> |{' '}
        <Link to="/contact">Contact</Link> |{' '}
        <Link to="/signin">Sign In</Link> |{' '}
        <Link to="/signup">Sign Up</Link>
      </nav>
      <hr />
    </header>
  );
}
