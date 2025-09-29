import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  PageContainer,
  PageHeader,
  PageTitle,
  DebateInterface,
  DebateCharacters,
  CharacterAvatar,
  CharacterInfo,
  DebateContent,
  ArgumentBox,
  ArgumentInput,
  SubmitButton,
  DebateHistory,
  HistoryItem,
  KeyPoint
} from '../styles/pages/DebateSimulationPage.styles';

const DebateSimulationPage = () => {
  const [userArgument, setUserArgument] = useState('');
  const [debateHistory, setDebateHistory] = useState([
    {
      character: 'hamilton',
      text: 'A national bank is essential for our new nation\'s economic stability and growth.',
      keyPoints: ['Economic stability', 'National growth']
    },
    {
      character: 'jefferson',
      text: 'Such a bank exceeds the powers granted to the federal government and threatens states\' rights.',
      keyPoints: ['Constitutional limits', 'States\' rights']
    }
  ]);
  
  const handleArgumentChange = (e) => {
    setUserArgument(e.target.value);
  };
  
  const handleSubmit = () => {
    if (userArgument.trim() === '') return;
    
    // In a real app, this would process the user's argument and generate a response
    const newUserEntry = {
      character: 'user',
      text: userArgument,
      keyPoints: ['User argument']
    };
    
    // Simulated response from Hamilton
    const hamiltonResponse = {
      character: 'hamilton',
      text: 'An excellent point. However, consider that a national economy requires national institutions to function properly.',
      keyPoints: ['National institutions', 'Economic function']
    };
    
    setDebateHistory([...debateHistory, newUserEntry, hamiltonResponse]);
    setUserArgument('');
  };

  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>Historical Debate Simulation</PageTitle>
      </PageHeader>
      
      <DebateInterface>
        <DebateCharacters>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <CharacterAvatar className="hamilton">
              <div className="avatar-image" />
              <CharacterInfo>
                <h3>Alexander Hamilton</h3>
                <p>First Secretary of the Treasury</p>
              </CharacterInfo>
            </CharacterAvatar>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="versus">VS</div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <CharacterAvatar className="jefferson">
              <div className="avatar-image" />
              <CharacterInfo>
                <h3>Thomas Jefferson</h3>
                <p>Secretary of State</p>
              </CharacterInfo>
            </CharacterAvatar>
          </motion.div>
        </DebateCharacters>
        
        <DebateContent>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3>Topic: The National Bank Controversy (1791)</h3>
            
            <DebateHistory>
              {debateHistory.map((item, index) => (
                <HistoryItem 
                  key={index}
                  className={item.character}
                >
                  <p>{item.text}</p>
                  <div className="key-points">
                    {item.keyPoints.map((point, i) => (
                      <KeyPoint key={i}>{point}</KeyPoint>
                    ))}
                  </div>
                </HistoryItem>
              ))}
            </DebateHistory>
            
            <ArgumentBox>
              <ArgumentInput
                value={userArgument}
                onChange={handleArgumentChange}
                placeholder="Enter your argument or question..."
              />
              <SubmitButton onClick={handleSubmit}>
                Submit
              </SubmitButton>
            </ArgumentBox>
          </motion.div>
        </DebateContent>
      </DebateInterface>
    </PageContainer>
  );
};

export default DebateSimulationPage;
