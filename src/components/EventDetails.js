import React from 'react';
import './EventDetails.css';

function EventDetails() {
  const events = [
    {
      category: 'Tech Events',
      items: [
        { name: 'Paper Presentation', description: 'Present your research and ideas.', image: '/event_images/paper_presentation.jpg' },
        { name: 'Coding Competition', description: 'Showcase your coding skills.', image: '/event_images/coding.jpg' },
        { name: 'Web Design Contest', description: 'Design innovative web solutions.', image: '/event_images/web_design.jpg' },
        { name: 'Tech Quiz', description: 'Test your technical knowledge.', image: '/event_images/tech_quiz.jpg' },
      ],
    },
    {
      category: 'Non-Tech Events',
      items: [
        { name: 'IPL Auction', description: 'Bid for your favorite players.', image: '/event_images/ipl_auction.jpg' },
        { name: 'Treasure Hunt', description: 'Solve clues and find the treasure.', image: '/event_images/treasure_hunt.jpg' },
        { name: 'Can You Guess?', description: 'Test your guessing abilities.', image: '/event_images/can_you_guess.png' },
        { name: 'Rush Hour', description: 'Race against time to complete challenges.', image: '/event_images/rush_hour.jpg' },
      ],
    },
  ];

  return (
    <div className="event-details-page">
      <h2>Nacreous 2k25</h2>
      {events.map((eventCategory, index) => (
        <div className="event-category" key={index}>
          <h3>{eventCategory.category}</h3>
          <div className="event-items">
            {eventCategory.items.map((event, eventIndex) => (
              <div className="event-item" key={eventIndex}>
                <img src={event.image} alt={event.name} className="event-image" />
                <h4>{event.name}</h4>
                <p>{event.description}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default EventDetails;