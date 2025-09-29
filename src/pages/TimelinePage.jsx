import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  PageContainer,
  PageHeader,
  PageTitle,
  TimelineInterface,
  TimelineVisualization,
  TimelineControls,
  FilterSection,
  FilterButton,
  EventNode,
  EventDetails,
  EventTitle,
  EventDescription,
  RelatedEvents
} from '../styles/pages/TimelinePage.styles';

const TimelinePage = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedEvent, setSelectedEvent] = useState(null);
  
  const filters = [
    { id: 'all', name: 'All Events' },
    { id: 'political', name: 'Political' },
    { id: 'cultural', name: 'Cultural' },
    { id: 'technological', name: 'Technological' },
    { id: 'social', name: 'Social' }
  ];
  
  const events = [
    { 
      id: 1, 
      x: '10%', 
      y: '30%', 
      title: 'French Revolution', 
      year: '1789', 
      category: 'political',
      description: 'A period of radical social and political upheaval in France that had a lasting impact on French history and more broadly on European history.',
      related: [3, 5]
    },
    { 
      id: 2, 
      x: '25%', 
      y: '50%', 
      title: 'Industrial Revolution', 
      year: '1760-1840', 
      category: 'technological',
      description: 'The transition to new manufacturing processes in Europe and the United States, in the period from about 1760 to sometime between 1820 and 1840.',
      related: [4, 7]
    },
    { 
      id: 3, 
      x: '40%', 
      y: '20%', 
      title: 'American Civil War', 
      year: '1861-1865', 
      category: 'political',
      description: 'A civil war in the United States fought between northern and pacific states and southern states that had declared their secession and formed the Confederate States of America.',
      related: [1, 5]
    },
    { 
      id: 4, 
      x: '55%', 
      y: '60%', 
      title: 'World War I', 
      year: '1914-1918', 
      category: 'political',
      description: 'A global war originating in Europe that lasted from 28 July 1914 to 11 November 1918.',
      related: [5, 6]
    },
    { 
      id: 5, 
      x: '70%', 
      y: '40%', 
      title: 'World War II', 
      year: '1939-1945', 
      category: 'political',
      description: 'A global war that lasted from 1939 to 1945. It involved the vast majority of the world\'s countries forming two opposing military alliances: the Allies and the Axis.',
      related: [3, 4, 6]
    },
    { 
      id: 6, 
      x: '85%', 
      y: '70%', 
      title: 'Digital Revolution', 
      year: '1950s-Present', 
      category: 'technological',
      description: 'The shift from mechanical and analogue electronic technology to digital electronics which began in the latter half of the 20th century.',
      related: [2, 7]
    },
    { 
      id: 7, 
      x: '60%', 
      y: '30%', 
      title: 'Renaissance', 
      year: '14th-17th century', 
      category: 'cultural',
      description: 'A period in European history marking the transition from the Middle Ages to modernity and covering the 14th to the 17th century.',
      related: [1, 2]
    }
  ];
  
  const filteredEvents = activeFilter === 'all' 
    ? events 
    : events.filter(event => event.category === activeFilter);
  
  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    setSelectedEvent(null);
  };
  
  /*const handleEventClick = (event) => {
    setSelectedEvent<boltAction type ="file" filePath="src/pages/TimelinePage.jsx">
    setSelectedEvent(event);
  };*/
  const handleEventClick = (event) => {
    setSelectedEvent(event);
};

  
  const getRelatedEvents = () => {
    if (!selectedEvent) return [];
    return events.filter(event => selectedEvent.related.includes(event.id));
  };

  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>Timeline Visualization</PageTitle>
      </PageHeader>
      
      <TimelineInterface>
        <FilterSection>
          {filters.map((filter) => (
            <FilterButton
              key={filter.id}
              className={activeFilter === filter.id ? 'active' : ''}
              onClick={() => handleFilterChange(filter.id)}
            >
              {filter.name}
            </FilterButton>
          ))}
        </FilterSection>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <TimelineVisualization>
            {filteredEvents.map((event) => (
              <EventNode 
                key={event.id}
                style={{ left: event.x, top: event.y }}
                className={`${event.category} ${selectedEvent?.id === event.id ? 'active' : ''}`}
                onClick={() => handleEventClick(event)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="event-year">{event.year}</span>
                <span className="event-title">{event.title}</span>
              </EventNode>
            ))}
            
            <TimelineControls>
              <button>Zoom In</button>
              <button>Zoom Out</button>
              <button>Reset View</button>
            </TimelineControls>
          </TimelineVisualization>
        </motion.div>
        
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <EventDetails>
              <EventTitle>{selectedEvent.title}</EventTitle>
              <div className="event-year">{selectedEvent.year}</div>
              <div className="event-category">{selectedEvent.category}</div>
              <EventDescription>{selectedEvent.description}</EventDescription>
              
              <RelatedEvents>
                <h4>Related Events</h4>
                <div className="related-list">
                  {getRelatedEvents().map((event) => (
                    <div 
                      key={event.id} 
                      className="related-item"
                      onClick={() => handleEventClick(event)}
                    >
                      <span className="related-title">{event.title}</span>
                      <span className="related-year">{event.year}</span>
                    </div>
                  ))}
                </div>
              </RelatedEvents>
            </EventDetails>
          </motion.div>
        )}
      </TimelineInterface>
    </PageContainer>
  );
};

export default TimelinePage;
