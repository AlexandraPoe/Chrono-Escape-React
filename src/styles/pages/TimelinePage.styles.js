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

export const TimelineInterface = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

export const FilterSection = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 1rem;
`;

export const FilterButton = styled.button`
  background-color: var(--primary-medium);
  color: var(--text-light);
  border: 1px solid var(--accent-brass);
  padding: 0.5rem 1.5rem;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover, &.active {
    background-color: var(--accent-gold);
    color: var(--primary-dark);
  }
  
  &.active {
    box-shadow: 0 0 10px rgba(212, 175, 55, 0.5);
  }
`;

export const TimelineVisualization = styled.div`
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
  
  button {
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
  }
`;

export const EventNode = styled(motion.div)`
  position: absolute;
  width: 25px;
  height: 25px;
  border-radius: 50%;
  background-color: var(--primary-dark);
  cursor: pointer;
  z-index: 5;
  transition: all 0.3s ease;
  
  &.political {
    border: 2px solid #e74c3c;
  }
  
  &.cultural {
    border: 2px solid #3498db;
  }
  
  &.technological {
    border: 2px solid #2ecc71;
  }
  
  &.social {
    border: 2px solid #9b59b6;
  }
  
  &.active {
    box-shadow: 0 0 15px rgba(212, 175, 55, 0.7);
    transform: scale(1.2);
  }
  
  .event-year, .event-title {
    position: absolute;
    white-space: nowrap;
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  .event-year {
    top: -25px;
    left: 50%;
    transform: translateX(-50%);
    font-size: 0.7rem;
    color: var(--accent-gold);
  }
  
  .event-title {
    bottom: -25px;
    left: 50%;
    transform: translateX(-50%);
    font-size: 0.8rem;
    color: var(--text-light);
    max-width: 150px;
    text-overflow: ellipsis;
    overflow: hidden;
  }
  
  &:hover .event-year, 
  &:hover .event-title,
  &.active .event-year,
  &.active .event-title {
    opacity: 1;
  }
`;

export const EventDetails = styled.div`
  background-color: var(--primary-medium);
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  border: 1px solid var(--accent-brass);
  margin-top: 2rem;
  
  .event-year {
    color: var(--accent-gold);
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
    font-family: var(--font-subheading);
  }
  
  .event-category {
    display: inline-block;
    padding: 0.3rem 0.8rem;
    border-radius: 20px;
    font-size: 0.8rem;
    text-transform: capitalize;
    margin-bottom: 1rem;
    
    &:first-letter {
      text-transform: uppercase;
    }
  }
`;

export const EventTitle = styled.h3`
  font-family: var(--font-heading);
  color: var(--accent-gold);
  font-size: 1.8rem;
  margin-bottom: 0.5rem;
`;

export const EventDescription = styled.p`
  color: var(--text-light);
  line-height: 1.8;
  margin-bottom: 2rem;
`;

export const RelatedEvents = styled.div`
  border-top: 1px dashed var(--accent-brass);
  padding-top: 1.5rem;
  
  h4 {
    font-family: var(--font-heading);
    color: var(--accent-gold);
    margin-bottom: 1rem;
    font-size: 1.2rem;
  }
  
  .related-list {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
  }
  
  .related-item {
    background-color: var(--primary-dark);
    padding: 0.8rem;
    border-radius: 5px;
    border: 1px solid var(--accent-brass);
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    flex-direction: column;
    
    &:hover {
      background-color: var(--primary-light);
      transform: translateY(-2px);
    }
  }
  
  .related-title {
    font-weight: 500;
    margin-bottom: 0.3rem;
  }
  
  .related-year {
    font-size: 0.8rem;
    color: var(--accent-gold);
  }
`;
