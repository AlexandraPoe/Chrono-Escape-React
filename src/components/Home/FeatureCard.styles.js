import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export const CardContainer = styled(motion.div)`
  background: linear-gradient(145deg, var(--primary-medium), var(--primary-dark));
  border-radius: 10px;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  border: 1px solid var(--accent-brass);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 5px;
    background: linear-gradient(90deg, var(--accent-copper), var(--accent-gold), var(--accent-brass));
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    right: 0;
    width: 50px;
    height: 50px;
    background-image: url('/src/assets/gear.svg');
    background-size: contain;
    background-repeat: no-repeat;
    opacity: 0.1;
  }
`;

export const CardIcon = styled.div`
  font-size: 2.5rem;
  color: var(--accent-gold);
  margin-bottom: 1.5rem;
  
  svg {
    filter: drop-shadow(0 2px 5px rgba(0, 0, 0, 0.3));
  }
`;

export const CardTitle = styled.h3`
  font-family: var(--font-heading);
  font-size: 1.5rem;
  color: var(--accent-gold);
  margin-bottom: 1rem;
`;

export const CardDescription = styled.p`
  color: var(--text-light);
  font-size: 1rem;
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

export const CardLink = styled(Link)`
  display: inline-block;
  padding: 0.5rem 1.5rem;
  background-color: var(--primary-light);
  color: var(--accent-gold);
  border: 1px solid var(--accent-brass);
  border-radius: 5px;
  font-weight: 500;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: var(--accent-gold);
    color: var(--primary-dark);
  }
`;
