// components/AboutUs.js
import React from 'react';
import './AboutUs.css';

function AboutUs() {
  return (
    <div className="about-page">
      <h2>About Us</h2>

      <div className="vision-mission-values">
        <img src="/about_images/students_working.png" alt="Students Working" className="about-image" />

        <div className="content-box">
          <p>
            At CUG, we are passionate about empowering students to reach their full potential. We believe that every student deserves access to a high-quality education that will prepare them for success in the world of cloud technology and beyond.
          </p>
        </div>

        <div className="content-box">
          <h3>Our Vision</h3>
          <p>
            Our vision is to be a leading hub for cloud technology education and collaboration. We want to create a community where students can thrive, learn, and contribute to the ever-evolving cloud landscape.
          </p>
        </div>

        <div className="content-box">
          <h3>Our Mission</h3>
          <p>
            Our mission is to provide students with the tools, knowledge, and network they need to succeed in cloud computing. We do this by organizing workshops, events, and providing access to resources and mentorship.
          </p>
        </div>

        <div className="content-box">
          <h3>Our Values</h3>
          <p>
            We are committed to fostering a culture of learning, innovation, and collaboration. We believe in the power of shared knowledge and strive to create an inclusive environment where everyone can learn and grow. We value integrity, excellence, and the pursuit of continuous improvement.
          </p>
        </div>
      </div>

      <div className="about-images">
        <img src="/event1.jpg" alt="Event 1" />
        <img src="/event2.jpg" alt="Event 2" />
      </div>
    </div>
  );
}

export default AboutUs;