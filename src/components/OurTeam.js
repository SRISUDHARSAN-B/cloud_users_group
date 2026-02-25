import React from 'react';
import './OurTeam.css';

function OurTeam() {
  const teamMembers = [
    { name: 'John Doe', role: 'President', photo: '/john.jpg', description: 'Description of John Doe.' },
    { name: 'Jane Smith', role: 'Vice President', photo: '/jane.jpg', description: 'Description of Jane Smith.' },
  ];

  return (
    <div className="team-page">
      <h2>Our Team</h2>
      <div className="team-members">
        {teamMembers.map((member, index) => (
          <div className="team-member" key={index}>
            <img src={member.photo} alt={member.name} />
            <h3>{member.name}</h3>
            <p>{member.role}</p>
            <p>{member.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OurTeam;