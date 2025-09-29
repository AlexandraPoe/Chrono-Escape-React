import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  CardContainer, 
  CardIcon, 
  CardTitle, 
  CardDescription,
  CardLink
} from './FeatureCard.styles';

const FeatureCard = ({ icon, title, description, link }) => {
  return (
    <CardContainer
      whileHover={{ 
        y: -10,
        boxShadow: '0 15px 30px rgba(0, 0, 0, 0.3)'
      }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <CardIcon>{icon}</CardIcon>
      <CardTitle>{title}</CardTitle>
      <CardDescription>{description}</CardDescription>
      <CardLink to={link}>Explore</CardLink>
    </CardContainer>
  );
};

export default FeatureCard;
