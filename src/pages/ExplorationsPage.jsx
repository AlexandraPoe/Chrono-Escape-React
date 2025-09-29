import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  PageContainer,
  PageHeader,
  PageTitle,
  ExplorationInterface,
  SourceDocument,
  SourceContent,
  InteractiveTools,
  KeyTakeaways,
  TakeawayItem,
  NoteSection,
  NoteInput,
  AnalyzeButton
} from '../styles/pages/ExplorationsPage.styles';

const ExplorationsPage = () => {
  const [notes, setNotes] = useState('');
  const [takeaways, setTakeaways] = useState([
    'The letter reveals tensions between colonial powers',
    'Economic motivations were primary drivers of conflict',
    'Indigenous perspectives are notably absent'
  ]);
  
  const handleNoteChange = (e) => {
    setNotes(e.target.value);
  };
  
  const handleAnalyze = () => {
    // In a real app, this would trigger an analysis of the source
    alert('Analysis feature would be implemented here!');
  };

  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>Primary Source Exploration</PageTitle>
      </PageHeader>
      
      <ExplorationInterface>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <SourceDocument>
            <h3>Letter from Governor Thomas Hutchinson, 1768</h3>
            <SourceContent>
              <p>To the Right Honorable Earl of Hillsborough,</p>
              <p>My Lord,</p>
              <p>The situation of affairs in this province has been such for the twelve months past that I have been unwilling to trouble your Lordship with a particular account of them, hoping from time to time that I might be able to advise that they had taken a more favorable turn.</p>
              <p>The inhabitants in many parts of the province began several years ago to assemble together and cause stampings upon the ground, burning of effigies, etc. These assemblies became in every respect mobs or riots. In the year 1765 they pulled down houses, rifled others, and threatened the lives of divers persons who had rendered themselves obnoxious by their compliance with Acts of Parliament or by their zeal in support of the authority of the King's government.</p>
              <p>I am with the greatest respect, My Lord, your Lordship's most humble and most obedient servant,</p>
              <p>Thomas Hutchinson</p>
            </SourceContent>
          </SourceDocument>
        </motion.div>
        
        <InteractiveTools>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <KeyTakeaways>
              <h3>Key Takeaways</h3>
              <ul>
                {takeaways.map((takeaway, index) => (
                  <TakeawayItem key={index}>
                    {takeaway}
                  </TakeawayItem>
                ))}
              </ul>
            </KeyTakeaways>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <NoteSection>
              <h3>Cornell Notes</h3>
              <NoteInput 
                value={notes}
                onChange={handleNoteChange}
                placeholder="Take notes on this primary source..."
                rows={6}
              />
              <div className="note-hints">
                <p>Consider:</p>
                <ul>
                  <li>Who wrote this document and why?</li>
                  <li>What biases might be present?</li>
                  <li>How does this connect to other events?</li>
                </ul>
              </div>
            </NoteSection>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <AnalyzeButton onClick={handleAnalyze}>
              Analyze Source
            </AnalyzeButton>
          </motion.div>
        </InteractiveTools>
      </ExplorationInterface>
    </PageContainer>
  );
};

export default ExplorationsPage;
