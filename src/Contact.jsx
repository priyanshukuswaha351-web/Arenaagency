import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Yahan par backend se connect kar sakte ho aage (fetch/axios se POST karo)
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <h2 className="contact-title">Contact Me</h2>
        <p className="contact-subtitle">Let's Discuss Your Next Project!</p>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            rows="5"
            placeholder="Type your message..."
            value={form.message}
            onChange={handleChange}
            required
          />
          <button type="submit" className="contact-btn">Send Message 🚀</button>
          {submitted && <div className="contact-success">Thank you! I'll get back to you soon.</div>}
        </form>
        <div className="contact-links">
          <a href="priyanshukuswaha351@email.com" className="contact-link neon">Email</a>
          <a href="https://wa.me/919889820911" className="contact-link neon" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
      </div>
    </section>
  );
};

export default Contact;