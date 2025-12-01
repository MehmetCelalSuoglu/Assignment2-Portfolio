import React, { useState } from 'react';
import "./index.css";

export default function Contact() {
  return (
    <section id="contact" className="page">
      <h2 className="page-title">Contact Me</h2>

      <p className="page-lead">
        If you would like to contact me, you can send a message using the form below.
        I will try to reply as soon as possible.
      </p>

      <div className="contact-layout">
        <div className="contact-info">
          <h3>Get in touch</h3>
          <p><strong>Email:</strong> celalsuoglu@gmail.com</p>
          <p><strong>Phone:</strong> +1 (416) 555-1234</p>
          <p className="contact-note">
            You can contact me about web projects, school work, or collaboration ideas.
          </p>
        </div>

        <form className="contact-form">
          <div className="form-row">
            <label htmlFor="firstName">First Name</label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              required
            />
          </div>

          <div className="form-row">
            <label htmlFor="lastName">Last Name</label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              required
            />
          </div>

          <div className="form-row">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              required
            />
          </div>

          <div className="form-row">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              required
            />
          </div>

          <button type="submit" className="btn contact-btn">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}