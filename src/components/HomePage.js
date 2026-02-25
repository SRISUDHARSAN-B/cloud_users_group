// components/HomePage.js
import React, { useState } from 'react';
import './HomePage.css';

function HomePage() {
  const [showRegistration, setShowRegistration] = useState(false);
  const [showLearnMore, setShowLearnMore] = useState(false); // New state for "Learn More"

  const [formData, setFormData] = useState({
    name: '',
    rollno: '',
    department: '',
    email: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Registration Successful!");
    setShowRegistration(false);
    setFormData({ name: '', rollno: '', department: '', email: '' });
  };

  const learnMoreContent = (
    <div className="learn-more-content">
      <h2>About the Cloud Users Group (CUG)</h2>
      <p>
        The Cloud Users Group (CUG) is a vibrant community dedicated to exploring, learning, and advancing cloud computing technologies. We are a collective of students, enthusiasts, and professionals who share a passion for cloud platforms and their vast potential.
      </p>

      <h3>Our Focus</h3>
      <p>
        We delve into various cloud services, including Infrastructure as a Service (IaaS), Platform as a Service (PaaS), and Software as a Service (SaaS). We cover major cloud providers like AWS, Azure, Google Cloud Platform, and more. Our activities range from hands-on workshops and technical seminars to industry talks and collaborative projects.
      </p>

      <h3>What We Offer</h3>
      <ul>
        <li><strong>Workshops and Training:</strong> We conduct regular workshops to build practical skills in cloud technologies.</li>
        <li><strong>Industry Talks:</strong> We invite experts to share insights on the latest trends and real-world applications of cloud computing.</li>
        <li><strong>Networking:</strong> We provide a platform to connect with like-minded individuals and industry professionals.</li>
        <li><strong>Collaborative Projects:</strong> We encourage members to work on projects that solve real-world problems using cloud solutions.</li>
        <li><strong>Resource Sharing:</strong> We curate and share valuable resources, including tutorials, documentation, and tools.</li>
      </ul>

      <h3>Our Mission</h3>
      <p>
        Our mission is to empower our members with the knowledge and skills necessary to excel in the cloud computing domain. We aim to foster a collaborative learning environment where everyone can contribute and grow.
      </p>

      <h3>Join Us!</h3>
      <p>
        Whether you're a beginner or an experienced cloud professional, CUG welcomes you. Join us to explore the limitless possibilities of cloud computing!
      </p>
      <button onClick={() => setShowLearnMore(false)}>Close</button>
    </div>
  );

  return (
    <div className="home-page">
      <section className="hero">
        <img src="/hero-image.jpg" alt="Hero Banner" className="hero-image" />
        <div className="hero-content">
          <h1>Welcome to CUG</h1>
          <p>Join our community and explore the world of cloud technology.</p>
          <button className="cta-button" onClick={() => setShowRegistration(true)}>
            Register Now
          </button>
          <button className="cta-button" onClick={() => setShowLearnMore(true)}>
            Learn More
          </button>
        </div>
      </section>
      {showRegistration && (
        <div className="registration-form">
          <h2>Registration</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="rollno"
              placeholder="Roll No"
              value={formData.rollno}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="department"
              placeholder="Department"
              value={formData.department}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <button type="submit">Submit</button>
            <button type="button" onClick={() => setShowRegistration(false)}>Cancel</button>
          </form>
        </div>
      )}
      {showLearnMore && learnMoreContent} {/* Render "Learn More" content */}
      <section className="gallery">
        <h2>Gallery</h2>
        <div className="gallery-images">
          <img src="/activity1.jpg" alt="Activity 1" />
          <img src="/activity2.jpg" alt="Activity 2" />
          <img src="/activity3.jpg" alt="Activity 3" />
        </div>
      </section>
    </div>
  );
}

export default HomePage;