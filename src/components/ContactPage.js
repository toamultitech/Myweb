import React from 'react';
import './ContactPage.css';

const ContactPage = () => {
  return (
    <div className="contact-page">
      <div className="container">
        <h2>Contact Us</h2>
        <p>If you have any questions or would like to discuss a project, please feel free to get in touch. You can reach us using the contact information below or by filling out the contact form.</p>

        <div className="contact-info">
          <p><strong>Email:</strong> contact@softwarecompany.com</p>
          <p><strong>Phone:</strong> (123) 456-7890</p>
        </div>

        <form className="contact-form">
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5"></textarea>
          </div>
          <button type="submit" className="submit-button">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;
