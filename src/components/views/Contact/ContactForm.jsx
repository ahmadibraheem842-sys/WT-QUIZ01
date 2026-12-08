import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    category: 'Counseling',
    urgency: 'Standard',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section>
      <h2>Send a Support Request</h2>
      {submitted && (
        <p role="status">
          <strong>Request received:</strong> Thank you, {formData.fullName}. Your{' '}
          {formData.category} request ({formData.urgency}) has been recorded.
        </p>
      )}
      <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>Student Support Form</legend>
          <p>
            <label htmlFor="contact-fullName">Full Name:</label>
            <br />
            <input
              id="contact-fullName"
              name="fullName"
              type="text"
              required
              value={formData.fullName}
              onChange={handleChange}
            />
          </p>
          <p>
            <label htmlFor="contact-email">Campus Email:</label>
            <br />
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
            />
          </p>
          <p>
            <label htmlFor="contact-category">Support Category:</label>
            <br />
            <select
              id="contact-category"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="Counseling">Counseling</option>
              <option value="Academic">Academic Advising</option>
              <option value="Financial Aid">Financial Relief</option>
              <option value="Housing">Housing Care</option>
              <option value="IT & Access">Accessibility &amp; Tech</option>
              <option value="Safety">Campus Safety</option>
            </select>
          </p>
          <p>
            <label htmlFor="contact-urgency">Urgency:</label>
            <br />
            <select
              id="contact-urgency"
              name="urgency"
              value={formData.urgency}
              onChange={handleChange}
            >
              <option value="Standard">Standard</option>
              <option value="Priority">Priority</option>
              <option value="Immediate">Immediate</option>
            </select>
          </p>
          <p>
            <label htmlFor="contact-message">Details:</label>
            <br />
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              cols={40}
              required
              value={formData.message}
              onChange={handleChange}
            />
          </p>
          <p>
            <button type="submit">Submit Request</button>
          </p>
        </fieldset>
      </form>
    </section>
  );
}
