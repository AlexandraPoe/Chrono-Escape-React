import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  PageContainer,
  PageHeader,
  PageTitle,
  GameInterface,
  TimelineContainer,
  TimelineControls,
  ControlButton,
  EventNode,
  EventConnection,
  EventDetails,
  EventTitle,
  EventDescription,
  PredictionPanel,
  PredictionInput,
  SubmitPrediction
} from '../styles/pages/PatternIdentificationPage.styles';

const PatternIdentificationPage = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [prediction, setPrediction] = useState('');
  
  const events = [
    { id: 1, x: '10%', y: '40%', title: 'Agricultural Revolution', year: '10,000 BCE', description: 'Transition from hunting and gathering to farming.' },
    { id: 2, x: '25%', y: '30%', title: 'Bronze Age', year: '3,300 BCE', description: 'Development of bronze tools and weapons.' },
    { id: 3, x: '40%', y: '50%', title: 'Iron Age', year: '1,200 BCE', description: 'Widespread use of iron tools and weapons.' },
    { id: 4, x: '55%', y: '35%', title: 'Industrial Revolution', year: '1760 CE', description: 'Transition to new manufacturing processes.' },
    { id: 5, x: '70%', y: '45%', title: 'Digital Revolution', year: '1950 CE', description: 'Shift from mechanical to digital technology.' },
    { id: 6, x: '85%', y: '25%', title: 'AI Revolution', year: '2010 CE', description: 'Rise of artificial intelligence and automation.' }
  ];
  
  const handleEventClick = (event) => {
    setSelectedEvent(event);
  };
  
  const handlePredictionChange = (e) => {
    setPrediction(e.target.value);
  };
  
  const handleSubmitPrediction = () => {
    // In a real app, this would process the prediction
    alert('Prediction submitted! In a complete app, this would be analyzed.');
    setPrediction('');
  };

  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>Pattern Identification</PageTitle>
      </PageHeader>
      
      <GameInterface>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <TimelineContainer>
            {/* Event connections */}
            <EventConnection style={{ left: '10%', top: '40%', width: '15%', transform: 'rotate(-15deg)' }} />
            <EventConnection style={{ left: '25%', top: '30%', width: '15%', transform: 'rotate(30deg)' }} />
            <EventConnection style={{ left: '40%', top: '50%', width: '15%', transform: 'rotate(-25deg)' }} />
            <EventConnection style={{ left: '55%', top: '35%', width: '15%', transform: 'rotate(15deg)' }} />
            <EventConnection style={{ left: '70%', top: '45%', width: '15%', transform: 'rotate(-30deg)' }} />
            
            {/* Event nodes */}
            {events.map((event) => (
              <EventNode 
                key={event.id}
                style={{ left: event.x, top: event.y }}
                className={selectedEvent?.id === event.id ? 'active' : ''}
                onClick={() => handleEventClick(event)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="event-year">{event.year}</span>
              </EventNode>
            ))}
            
            <TimelineControls>
              <ControlButton>Zoom In</ControlButton>
              <ControlButton>Zoom Out</ControlButton>
              <ControlButton>Reset</ControlButton>
            </TimelineControls>
          </TimelineContainer>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {selectedEvent ? (
            <EventDetails>
              <EventTitle>{selectedEvent.title}</EventTitle>
              <div className="event-year">{selectedEvent.year}</div>
              <EventDescription>{selectedEvent.description}</EventDescription>
              
              <div className="event-patterns">
                <h4>Observed Patterns:</h4>
                <ul>
                  <li>Technological innovation drives societal change</li>
                  <li>Each revolution decreases time to next revolution</li>
                  <li>Increased efficiency in resource utilization</li>
                </ul>
              </div>
            </EventDetails>
          ) : (
            <EventDetails className="no-selection">
              <p>Select an event on the timeline to view details</p>
            </EventDetails>
          )}
          
          <PredictionPanel>
            <h3>Make a Prediction</h3>
            <p>Based on the patterns you've observed, what might be the next major revolution?</p>
            
            <PredictionInput
              value={prediction}
              onChange={handlePredictionChange}
              placeholder="Enter your prediction..."
              rows={4}
            />
            
            <SubmitPrediction onClick={handleSubmitPrediction}>
              Submit Prediction
            </SubmitPrediction>
          </PredictionPanel>
        </motion.div>
      </GameInterface>
    </PageContainer>
  );
};

export default PatternIdentificationPage;
