import React from 'react';
import { motion } from 'framer-motion';
import { 
  HeroContainer, 
  HeroContent, 
  HeroTitle, 
  HeroSubtitle,
  MapOverlay,
  GlowEffect,
  TimelineNode
} from './HeroSection.styles';

const HeroSection = () => {
  // Timeline nodes for the interactive map
  const timelineNodes = [
    { id: 1, x: '20%', y: '30%', era: 'Ancient' },
    { id: 2, x: '35%', y: '45%', era: 'Medieval' },
    { id: 3, x: '50%', y: '25%', era: 'Renaissance' },
    { id: 4, x: '65%', y: '55%', era: 'Industrial' },
    { id: 5, x: '80%', y: '35%', era: 'Modern' }
  ];

  return (
    <HeroContainer>
      <MapOverlay>
        <GlowEffect />
        
        {timelineNodes.map((node) => (
          <TimelineNode 
            key={node.id}
            style={{ left: node.x, top: node.y }}
            whileHover={{ scale: 1.2 }}
            data-era={node.era}
          />
        ))}
      </MapOverlay>
      
      <HeroContent>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <HeroTitle>Chrono-Escape Academy</HeroTitle>
          <HeroSubtitle>Unlock History</HeroSubtitle>
        </motion.div>
      </HeroContent>
    </HeroContainer>
  );
};

export default HeroSection;
