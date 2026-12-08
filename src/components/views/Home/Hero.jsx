import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section>
      <h1>Welcome to CampusCare Student Support</h1>
      <p>
        CampusCare Student Support connects enrolled students with confidential counseling,
        academic advising, emergency financial relief, housing assistance, accessibility
        services, and 24/7 campus safety.
      </p>
      <p>
        <Link to="/contact">Request Support</Link> |{' '}
        <Link to="/about">Learn About Our Team</Link>
      </p>
    </section>
  );
}
