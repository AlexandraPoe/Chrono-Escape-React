import styled from 'styled-components';
import { motion } from 'framer-motion';
import mapBackground from '../../assets/ancient-map.jpg';

export const HeroContainer = styled.section`
  height: 80vh;
  width: 100%;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--primary-dark);
`;

export const MapOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url(${mapBackground});
  background-size: cover;
  background-position: center;
  opacity: 0.6;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      to bottom,
      rgba(26, 42, 58, 0.8) 0%,
      rgba(26, 42, 58, 0.5) 50%,
      rgba(26, 42, 58, 0.8) 100%
    );
  }
`;

export const GlowEffect = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 200px;
  height: 200px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(212, 175, 55, 0.4) 0%,
    rgba(212, 175, 55, 0.1) 50%,
    rgba(212, 175, 55, 0) 70%
  );
  filter: blur(10px);
  animation: pulse 4s infinite alternate;
  
  @keyframes pulse {
    0% {
      transform: translate(-50%, -50%) scale(1);
      opacity: 0.5;
    }
    100% {
      transform: translate(-50%, -50%) scale(1.2);
      opacity: 0.8;
    }
  }
`;

export const TimelineNode = styled(motion.div)`
  position: absolute;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background-color: var(--accent-gold);
  box-shadow: 0 0 10px var(--accent-gold);
  cursor: pointer;
  z-index: 2;
  
  &::before {
    content: attr(data-era);
    position: absolute;
    top: -25px;
    left: 50%;
    transform: translateX(-50%);
    white-space: nowrap;
    color: var(--text-light);
    font-size: 0.8rem;
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  &:hover::before {
    opacity: 1;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;<boltAction type="file" filePath="src/components/Home/HeroSection.styles.js">
    transform: translate(-50%, -50%);
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background-color: transparent;
    border: 1px solid var(--accent-gold);
    opacity: 0.5;
    animation: ripple 2s infinite;
  }
  
  @keyframes ripple {
    0% {
      width: 0;
      height: 0;
      opacity: 0.8;
    }
    100% {
      width: 30px;
      height: 30px;
      opacity: 0;
    }
  }
`;

export const HeroContent = styled.div`
  position: relative;
  z-index: 3;
  text-align: center;
  padding: 2rem;
  max-width: 800px;
`;

export const HeroTitle = styled.h1`
  font-family: var(--font-heading);
  font-size: 4rem;
  color: var(--accent-gold);
  margin-bottom: 1rem;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
  letter-spacing: 2px;
  
  @media (max-width: 768px) {
    font-size: 3rem;
  }
`;

export const HeroSubtitle = styled.h2`
  font-family: var(--font-heading);
  font-size: 2rem;
  color: var(--text-light);
  text-shadow: 0 2px 5px rgba(0, 0, 0, 0.5);
  letter-spacing: 3px;
  
  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;
