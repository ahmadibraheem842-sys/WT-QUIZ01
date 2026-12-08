const TEAM_MEMBERS = [
  {
    name: 'Dr. Elena Brooks',
    role: 'Director of Student Counseling & Wellness',
    office: 'Wellness Pavilion, 3rd Floor',
    email: 'counseling@campuscare.edu',
  },
  {
    name: 'Maya Patel',
    role: 'Lead Academic Success Advisor',
    office: 'Founders Hall, Suite 110',
    email: 'advising@campuscare.edu',
  },
  {
    name: 'David Chen',
    role: 'Student Financial Relief Coordinator',
    office: 'Administration West, Room 104',
    email: 'aid@campuscare.edu',
  },
  {
    name: 'Hannah Al-Mansoor',
    role: 'Housing & Accessibility Specialist',
    office: 'Maple Commons, Office 12',
    email: 'housing@campuscare.edu',
  },
];

export default function Team() {
  return (
    <section>
      <h2>Our Support Team</h2>
      <ul>
        {TEAM_MEMBERS.map((member) => (
          <li key={member.email}>
            <p>
              <strong>{member.name}</strong> — {member.role}
            </p>
            <p>
              Office: {member.office} | Email: {member.email}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
