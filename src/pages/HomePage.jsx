import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import HeroSection from '../components/Home/HeroSection';
import FeatureCard from '../components/Home/FeatureCard';
import { 
  HomeContainer,
  FeaturesSection,
  FeatureGrid,
  CallToAction
} from '../styles/pages/HomePage.styles';
import { FaCompass, FaComments, FaGlasses, FaChartNetwork } from 'react-icons/fa';

const HomePage = () => {
  const features = [
    {
      id: 1,
      icon: <FaCompass />,
      title: 'Explorations',
      description: 'Dive into primary sources and uncover historical truths through guided explorations.',
      link: '/explorations'
    },
    {
      id: 2,
      icon: <FaComments />,
      title: 'Debate Simulations',
      description: 'Engage in debates with historical figures and understand different perspectives.',
      link: '/debate-simulations'
    },
    {
      id: 3,
      icon: <FaGlasses />,
      title: 'Historical Lens',
      description: 'View artifacts and events through different historical perspectives.',
      link: '/historical-lens'
    },
    {
      id: 4,
      icon: <FaChartNetwork />,
      title: 'Pattern Identification',
      description: 'Identify patterns and connections across historical events and time periods.',
      link: '/pattern-identification'
    }
  ];

  return (
    <HomeContainer>
      <HeroSection />
      
      <FeaturesSection>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Unlock the Secrets of History
        </motion.h2>
        
        <FeatureGrid>
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <FeatureCard 
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                link={feature.link}
              />
            </motion.div>
          ))}
        </FeatureGrid>
        
        <CallToAction>
          <motion.h3
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            Ready to Begin Your Journey?
          </motion.h3>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, type: 'spring' }}
          >
            <Link to="/explorations" className="cta-button">
              Start Your First Exploration
            </Link>
          </motion.div>
        </CallToAction>
      </FeaturesSection>
    </HomeContainer>
  );
};

export default HomePage;
