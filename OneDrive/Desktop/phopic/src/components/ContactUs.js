import React, { useState } from 'react';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    email: '',
    contact: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFeedback('');
    setIsSubmitting(true);

    // ==========================================================
    // == API CALL GOES HERE ==
    // ==========================================================
    // You would send the `formData` to your backend endpoint.
    // e.g., fetch('/api/contact', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(formData)
    // })
    // .then(res => res.json())
    // .then(data => {
    //   setFeedback('Message sent successfully!');
    //   setIsSubmitting(false);
    //   setFormData({ email: '', contact: '', message: '' });
    // })
    // .catch(err => {
    //   setFeedback('Error sending message. Please try again.');
    //   setIsSubmitting(false);
    // });

    // --- MOCK SUBMISSION (Remove this) ---
    console.log('Form data:', formData);
    setTimeout(() => {
      setFeedback('Message sent successfully! (Mock)');
      setIsSubmitting(false);
      setFormData({ email: '', contact: '', message: '' });
    }, 1000);
    // --- End Mock Submission ---
  };

  return (
    <section id="contact" className="contact-section">
      <h2 className="section-title">Get In Touch</h2>
      <p>Have a question or want to say hi? Drop us a line!</p>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            className="form-input"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="contact">Contact Number (Optional)</label>
          <input
            type="tel"
            id="contact"
            name="contact"
            className="form-input"
            value={formData.contact}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            className="form-textarea"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
        </div>
        <button type="submit" className="submit-button" disabled={isSubmitting}>
          {isSubmitting ? 'Sending...' : 'Submit Message'}
        </button>
        {feedback && <p>{feedback}</p>}
      </form>
    </section>
  );
};

export default ContactUs;