import styled from 'styled-components';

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

export const LensInterface = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const ArtifactViewer = styled.div`
  background-color: var(--primary-medium);
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  border: 1px solid var(--accent-brass);
  
  h3 {
    font-family: var(--font-heading);
    color: var(--accent-gold);
    text-align: center;
    margin-bottom: 1.5rem;
    font-size: 1.5rem;
  }
`;

export const ArtifactModel = styled.div`
  position: relative;
  
  .model-placeholder {
    width: 100%;
    height: 400px;
    background-color: var(--primary-dark);
    border-radius: 5px;
    background-image: url('/src/assets/roman-helmet.jpg');
    background-size: contain;
    background-position: center;
    background-repeat: no-repeat;
    border: 1px solid var(--accent-brass);
  }
  
  .model-controls {
    display: flex;
    justify-content: center;
    gap: 1rem;
    margin-top: 1rem;
  }
  
  .control-button {
    background-color: var(--primary-light);
    color: var(--text-light);
    border: 1px solid var(--accent-brass);
    padding: 0.5rem 1rem;
    border-radius: 5px;
    cursor: pointer;
    transition: all 0.3s ease;
    
    &:hover {
      background-color: var(--accent-brass);
      color: var(--primary-dark);
    }
  }
`;

export const LensSelector = styled.div`
  background-color: var(--primary-medium);
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  border: 1px solid var(--accent-brass);
  margin-bottom: 1.5rem;
  
  h3 {
    font-family: var(--font-heading);
    color: var(--accent-gold);
    margin-bottom: 1rem;
    font-size: 1.3rem;
    text-align: center;
  }
  
  .lens-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    justify-content: center;
  }
`;

export const LensButton = styled.button`
  background-color: var(--primary-dark);
  color: var(--text-light);
  border: 1px solid var(--accent-brass);
  padding: 0.5rem 1rem;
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

export const PerspectiveContent = styled.div`
  background-color: var(--primary-medium);
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  border: 1px solid var(--accent-brass);
`;

export const PerspectiveTitle = styled.h3`
  font-family: var(--font-heading);
  color: var(--accent-gold);
  margin-bottom: 1rem;
  font-size: 1.5rem;
  text-align: center;
`;

export const PerspectiveText = styled.p`
  color: var(--text-light);
  line-height: 1.8;
  margin-bottom: 2rem;
  font-style: italic;
  position: relative;
  padding: 0 1rem;
  
  &::before, &::after {
    content: '"';
    font-size: 2rem;
    color: var(--accent-brass);
    opacity: 0.5;
    position: absolute;
  }
  
  &::before {
    top: -10px;
    left: 0;
  }
  
  &::after {
    bottom: -20px;
    right: 0;
  }
`;

export const ContextualInfo = styled.div`
  background-color: var(--primary-dark);
  padding: 1.5rem;
  border-radius: 5px;
  border: 1px dashed var(--accent-brass);
  
  h4 {
    font-family: var(--font-heading);
    color: var(--accent-gold);
    margin-bottom: 0.5rem;
    font-size: 1.1rem;
  }
  
  p {
    color: var(--text-light);
    font-size: 0.9rem;
    line-height: 1.6;
  }
`;
