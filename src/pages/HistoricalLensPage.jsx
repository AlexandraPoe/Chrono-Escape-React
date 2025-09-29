import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  PageContainer,
  PageHeader,
  PageTitle,
  LensInterface,
  ArtifactViewer,
  ArtifactModel,
  LensSelector,
  LensButton,
  PerspectiveContent,
  PerspectiveTitle,
  PerspectiveText,
  ContextualInfo
} from '../styles/pages/HistoricalLensPage.styles';

const HistoricalLensPage = () => {
  const [activeLens, setActiveLens] = useState('soldier');
  
  const lenses = [
    { id: 'soldier', name: 'Soldier\'s View' },
    { id: 'peasant', name: 'Peasant\'s Perspective' },
    { id: 'political', name: 'Political Leader\'s Analysis' },
    { id: 'merchant', name: 'Merchant\'s Viewpoint' }
  ];
  
  const perspectives = {
    soldier: {
      title: 'Soldier\'s View',
      text: 'This helmet provided crucial protection in battle. The design allowed for visibility while guarding against sword strikes. The weight was substantial but manageable during combat. Many of my comrades personalized their helmets with distinctive plumes to identify their unit in the chaos of battle.',
      context: 'Roman soldiers served for 25 years before receiving citizenship and land. Their equipment was often passed down through generations of soldiers.'
    },
    peasant: {
      title: 'Peasant\'s Perspective',
      text: 'These helmets represented the authority and power of the empire. When soldiers wearing such helmets entered our village, we knew to be respectful and compliant. The metal used in these helmets was worth more than what my family could earn in months of labor.',
      context: 'Peasants often had to provide food and supplies to passing military units. The relationship between civilians and military was complex and often tense.'
    },
    political: {
      title: 'Political Leader\'s Analysis',
      text: 'The standardization of military equipment like this helmet represented our empire\'s organizational strength. By ensuring all soldiers had proper protection, we maximized our military effectiveness. The distinctive design also served as a symbol of our authority throughout conquered territories.',
      context: 'Roman political leaders often rose through military service. Military success was closely tied to political advancement.'
    },
    merchant: {
      title: 'Merchant\'s Viewpoint',
      text: 'The production of these helmets required significant resources and skilled labor. As a merchant, I could profit by supplying the raw materials or by trading in used military equipment. The empire\'s expansion created constant demand for military supplies.',
      context: 'Merchants often followed armies to trade goods and services. Military campaigns created economic opportunities for traders.'
    }
  };
  
  const handleLensChange = (lensId) => {
    setActiveLens(lensId);
  };

  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>Historical Lens Tool</PageTitle>
      </PageHeader>
      
      <LensInterface>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <ArtifactViewer>
            <h3>Roman Legionary Helmet (1st Century CE)</h3>
            <ArtifactModel>
              {/* In a real app, this would be a 3D model using Three.js */}
              <div className="model-placeholder" />
              <div className="model-controls">
                <button className="control-button">Rotate</button>
                <button className="control-button">Zoom</button>
                <button className="control-button">Reset</button>
              </div>
            </ArtifactModel>
          </ArtifactViewer>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <LensSelector>
            <h3>Select a Perspective</h3>
            <div className="lens-buttons">
              {lenses.map((lens) => (
                <LensButton
                  key={lens.id}
                  className={activeLens === lens.id ? 'active' : ''}
                  onClick={() => handleLensChange(lens.id)}
                >
                  {lens.name}
                </LensButton>
              ))}
            </div>
          </LensSelector>
          
          <PerspectiveContent>
            <PerspectiveTitle>
              {perspectives[activeLens].title}
            </PerspectiveTitle>
            <PerspectiveText>
              {perspectives[activeLens].text}
            </PerspectiveText>
            <ContextualInfo>
              <h4>Historical Context</h4>
              <p>{perspectives[activeLens].context}</p>
            </ContextualInfo>
          </PerspectiveContent>
        </motion.div>
      </LensInterface>
    </PageContainer>
  );
};

export default HistoricalLensPage;
