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

export const AnalysisInterface = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
  
  .no-selection-message {
    background-color: var(--primary-medium);
    padding: 2rem;
    border-radius: 10px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    border: 1px solid var(--accent-brass);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--text-light);
    opacity: 0.7;
    font-style: italic;
    height: 200px;
  }
`;

export const SelectionPanel = styled.div`
  background-color: var(--primary-medium);
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  border: 1px solid var(--accent-brass);
  
  h3 {
    font-family: var(--font-heading);
    color: var(--accent-gold);
    margin-bottom: 1.5rem;
    font-size: 1.3rem;
    text-align: center;
  }
`;

export const SelectionCategory = styled.div`
  margin-bottom: 1.5rem;
  
  h4 {
    font-family: var(--font-subheading);
    color: var(--accent-gold);
    margin-bottom: 0.8rem;
    font-size: 1.1rem;
    border-bottom: 1px solid var(--accent-brass);
    padding-bottom: 0.5rem;
  }
  
  .items-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 0.8rem;
  }
`;

export const SelectionItem = styled.div`
  background-color: var(--primary-dark);
  padding: 0.8rem;
  border-radius: 5px;
  border: 1px solid var(--accent-brass);
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
  font-size: 0.9rem;
  
  &:hover {
    background-color: var(--primary-light);
  }
  
  &.selected {
    background-color: var(--accent-gold);
    color: var(--primary-dark);
    font-weight: 500;
  }
`;

export const ComparisonMatrix = styled.div`
  background-color: var(--primary-medium);
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  border: 1px solid var(--accent-brass);
  margin-bottom: 1.5rem;
`;

export const MatrixHeader = styled.div`
  display: grid;
  grid-template-columns: 150px repeat(3, 1fr);
  gap: 0.5rem;
  margin-bottom: 1rem;
  
  .header-cell {
    background-color: var(--primary-dark);
    padding: 0.8rem;
    border-radius: 5px;
    border: 1px solid var(--accent-brass);
    text-align: center;
    font-weight: 500;
    color: var(--accent-gold);
    font-family: var(--font-subheading);
    
    &:first-child {
      background-color: transparent;
      border: none;
    }
  }
`;

export const MatrixRow = styled.div`
  display: grid;
  grid-template-columns: 150px repeat(3, 1fr);
  gap: 0.5rem;
  margin-bottom: 0.5rem;
  
  .row-header {
    background-color: var(--primary-dark);
    padding: 0.8rem;
    border-radius: 5px;
    border: 1px solid var(--accent-brass);
    display: flex;
    align-items: center;
    font-weight: 500;
  }
`;

export const MatrixCell = styled.div`
  background-color: var(--primary-light);
  padding: 0.8rem;
  border-radius: 5px;
  border: 1px solid var(--accent-brass);
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
  
  &:hover {
    background-color: var(--accent-brass);
    color: var(--primary-dark);
  }
  
  &.selected {
    background-color: var(--accent-gold);
    color: var(--primary-dark);
    font-weight: 500;
  }
  
  .has-data {
    color: var(--accent-gold);
    font-weight: 500;
  }
  
  .no-data {
    opacity: 0.5;
  }
`;

export const DetailPanel = styled.div`
  background-color: var(--primary-medium);
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  border: 1px solid var(--accent-brass);
`;

export const DetailTitle = styled.h3`
  font-family: var(--font-heading);
  color: var(--accent-gold);
  margin-bottom: 1rem;
  font-size: 1.3rem;
  text-align: center;
`;

export const DetailContent = styled.p`
  color: var(--text-light);
  line-height: 1.8;
  padding: 1rem;
  background-color: var(--primary-dark);
  border-radius: 5px;
  border: 1px dashed var(--accent-brass);
`;
