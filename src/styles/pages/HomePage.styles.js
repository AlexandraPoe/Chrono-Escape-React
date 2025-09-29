import styled from 'styled-components';

export const HomeContainer = styled.div`
  width: 100%;
`;

export const FeaturesSection = styled.section`
  max-width: 1200px;
  margin: 4rem auto;
  padding: 0 1rem;
  text-align: center;
  
  h2 {
    font-size: 2.5rem;
    margin-bottom: 3rem;
    color: var(--accent-gold);
    position: relative;
    display: inline-block;
    
    &::after {
      content: '';
      position: absolute;
      bottom: -10px;
      left: 50%;
      transform: translateX(-50%);
      width: 100px;
      height: 3px;
      background: linear-gradient(90deg, transparent, var(--accent-gold), transparent);
    }
  }
`;

export const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 4rem;
`;

export const CallToAction = styled.div`
  margin-top: 3rem;
  padding: 2rem;
  background: linear-gradient(to right, rgba(26, 42, 58, 0.8), rgba(44, 62, 80, 0.8));
  border-radius: 10px;
  border: 1px solid var(--accent-brass);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
  
  h3 {
    font-size: 1.8rem;
    margin-bottom: 1.5rem;
    color: var(--accent-gold);
  }
  
  .cta-button {
    display: inline-block;
    padding: 1rem 2rem;
    background-color: var(--accent-gold);
    color: var(--primary-dark);
    font-family: var(--font-heading);
    font-size: 1.1rem;
    border-radius: 5px;
    transition: all 0.3s ease;
    border: 1px solid var(--accent-copper);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    
    &:hover {
      background-color: var(--accent-copper);
      transform: translateY(-2px);
      box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
    }
    
    &:active {
      transform: translateY(0);
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    }
  }
`;
