import styled from 'styled-components';
import { motion } from 'framer-motion';

export const PageContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
`;

export const PageHeader = styled.header`
  text-align: center;
  margin-bottom: 3rem;
`;

export const PageTitle = styled.h1`
  font-family: var(--font-heading);
  color: var(--accent-gold);
  font-size: 2.5rem;
  position: relative;
  display: inline-block;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 0;
    width: 100%;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--accent-gold), transparent);
  }
`;

export const GameInterface = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const TimelineContainer = styled.div`
  background-color: var(--primary-medium);
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  border: 1px solid var(--accent-brass);
  height: 500px;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: url('/src/assets/timeline-bg.jpg');
    background-size: cover;
    background-position: center;
    opacity: 0.1;
    z-index: 0;
  }
`;

export const TimelineControls = styled.div`
  position: absolute;
  bottom: 1rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.5rem;
  z-index: 10;
`;

export const ControlButton = styled.button`
  background-color: var(--primary-dark);
  color: var(--text-light);
  border: 1px solid var(--accent-brass);
  padding: 0.5rem 1rem;
  border-radius: 5px;
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: var(--accent-brass);
    color: var(--primary-dark);
  }
`;

export const EventNode = styled(motion.div)`
  position: absolute;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background-color: var(--primary-dark);
  border: 2px solid var(--accent-brass);
  cursor: pointer;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  
  &.active {
    background-color: var(--accent-gold);
    border-color: var(--accent-gold);
    box-shadow: 0 0 15px rgba(212, 175, 55, 0.7);
  }
  
  .event-year {
    position: absolute;
    top: -25px;
    left: 50%;
    transform: translateX(-50%);
    white-space: nowrap;
    font-size: 0.7rem;
    color: var(--accent-gold);
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  &:hover .event-year, &.active .event-year {
    opacity: 1;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: var(--accent-gold);
  }
`;

export const EventConnection = styled.div`
  position: absolute;
  height: 2px;
  background: linear-gradient(to right, var(--accent-brass), var(--accent-gold));
  z-index: 1;
  opacity: 0.6;
`;

export const EventDetails = styled.div`
  background-color: var(--primary-medium);
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  border: 1px solid var(--accent-brass);
  margin-bottom: 1.5rem;
  min-height: 200px;
  
  &.no-selection {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--text-light);
    opacity: 0.7;
    font-style: italic;
  }
  
  .event-year {
    color: var(--accent-gold);
    font-size: 1.1rem;
    margin-bottom: 1rem;
    font-family: var(--font-subheading);
  }
  
  .event-patterns {
    margin-top: 1.5rem;
    padding-top: 1rem;
    border-top: 1px dashed var(--accent-brass);
    
    h4 {
      color: var(--accent-gold);
      margin-bottom: 0.5rem;
      font-family: var(--font-heading);
      font-size: 1.1rem;
    }
    
    ul {
      padding-left: 1.5rem;
      
      li {
        margin-bottom: 0.5rem;
      }
    }
  }
`;

export const EventTitle = styled.h3`
  font-family: var(--font-heading);
  color: var(--accent-gold);
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
`;

export const EventDescription = styled.p`
  color: var(--text-light);
  line-height: 1.6;
`;

export const PredictionPanel = styled.div`
  background-color: var(--primary-medium);
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  border: 1px solid var(--accent-brass);
  
  h3 {
    font-family: var(--font-heading);
    color: var(--accent-gold);
    margin-bottom: 1rem;
    font-size: 1.3rem;
  }
  
  p {
    color: var(--text-light);
    margin-bottom: 1.5rem;
  }
`;

export const PredictionInput = styled.textarea`
  width: 100%;
  background-color: var(--background-paper);
  border: 1px solid var(--accent-brass);
  border-radius: 5px;
  padding: 1rem;
  font-family: var(--font-body);
  color: var(--text-dark);
  resize: vertical;
  margin-bottom: 1rem;
  
  &:focus {
    outline: none;
    border-color: var(--accent-gold);
    box-shadow: 0 0 5px rgba(212, 175, 55, 0.5);
  }
`;

export const SubmitPrediction = styled.button`
  background-color: var(--accent-gold);
  color: var(--primary-dark);
  font-family: var(--font-heading);
  font-size: 1.1rem;
  padding: 0.8rem 1.5rem;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  
  &:hover {
    background-color: var(--accent-copper);
    transform: translateY(-2px);
  }
  
  &:active {
    transform: translateY(0);
  }
`;
