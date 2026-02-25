import React, { useState } from 'react';
import './ContactUs.css';

function ContactUs() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Your Message has been sent!")

  };

  return (
    <div className="contact-page">
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name" onChange={handleChange} />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} />
        <textarea name="message" placeholder="Message" onChange={handleChange} />
        <button type="submit">Submit</button>
      </form>
      <div className="social-links">
        <a href="https://placeholder.com/facebook"><i className="fab fa-facebook"></i></a>
        <a href="https://placeholder.com/twitter"><i className="fab fa-twitter"></i></a>
      </div>
    </div>
  );
}

export default ContactUs;