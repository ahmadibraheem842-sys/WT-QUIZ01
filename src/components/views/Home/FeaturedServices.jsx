const FEATURED_SERVICES = [
  {
    name: 'Counseling & Psychological Care',
    location: 'Wellness Pavilion, 3rd Floor',
    hours: 'Mon-Fri, 8:30 AM - 6:00 PM',
    summary: 'Confidential individual sessions, stress workshops, and same-day crisis triage.',
  },
  {
    name: 'Academic Success & Advising Hub',
    location: 'Founders Hall, Suite 110',
    hours: 'Mon-Fri, 9:00 AM - 5:00 PM',
    summary: 'Course registration guidance, academic recovery plans, and 1-on-1 peer tutoring.',
  },
  {
    name: 'Student Financial Relief Desk',
    location: 'Administration West, Room 104',
    hours: 'Mon-Fri, 9:00 AM - 4:30 PM',
    summary: 'Emergency micro-grants, tuition payment extensions, and textbook vouchers.',
  },
  {
    name: 'Residence Life & Housing Care',
    location: 'Maple Commons, Office 12',
    hours: 'Daily, 8:00 AM - 8:00 PM',
    summary: 'Roommate mediation, temporary emergency housing, and meal plan adjustments.',
  },
  {
    name: 'Accessibility & Assistive Tech',
    location: 'Library Annex, Room 108',
    hours: 'Mon-Fri, 8:30 AM - 5:00 PM',
    summary: 'Exam accommodations, note-taking tools, and loaner laptops.',
  },
  {
    name: 'Campus Safety & Safe-Walk Escort',
    location: 'North Gate Dispatch Center',
    hours: '24 Hours / 7 Days',
    summary: 'Round-the-clock campus patrol and evening walking escorts.',
  },
];

export default function FeaturedServices() {
  return (
    <section>
      <h2>Featured Support Services</h2>
      <ul>
        {FEATURED_SERVICES.map((service) => (
          <li key={service.name}>
            <h3>{service.name}</h3>
            <p>{service.summary}</p>
            <p>
              <strong>Location:</strong> {service.location} |{' '}
              <strong>Hours:</strong> {service.hours}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
