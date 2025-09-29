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

export const ExplorationInterface = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const SourceDocument = styled.div`
  background-color: var(--background-paper);
  color: var(--text-dark);
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  position: relative;
  border: 1px solid var(--accent-brass);
  
  h3 {
    font-family: var(--font-subheading);
    color: var(--primary-dark);
    margin-bottom: 1.5rem;
    text-align: center;
    font-size: 1.5rem;
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 10px;
    left: 10px;
    right: 10px;
    bottom: 10px;
    border: 1px dashed var(--accent-copper);
    border-radius: 5px;
    pointer-events: none;
    opacity: 0.5;
  }
`;

export const SourceContent = styled.div`
  font-family: 'Playfair Display', serif;
  line-height: 1.8;
  
  p {
    margin-bottom: 1.2rem;
    text-indent: 1.5rem;
  }
  
  p:first-of-type, p:nth-of-type(2) {
    text-indent: 0;
    font-style: italic;
  }
  
  p:last-of-type {
    text-align: right;
    font-style: italic;
    margin-top: 2rem;
  }
`;

export const InteractiveTools = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const KeyTakeaways = styled.div`
  background-color: var(--primary-medium);
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  border: 1px solid var(--accent-brass);
  
  h3 {
    font-family: var(--font-heading);
    color: var(--accent-gold);
    margin-bottom: 1rem;
    font-size: 1.3rem;
  }
`;

export const TakeawayItem = styled.li`
  margin-bottom: 0.8rem;
  position: relative;
  padding-left: 1.5rem;
  
  &::before {
    content: '•';
    position: absolute;
    left: 0;
    color: var(--accent-gold);
    font-size: 1.2rem;
  }
`;

export const NoteSection = styled.div`
  background-color: var(--primary-medium);
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  border: 1px solid var(--accent-brass);
  
  h3 {
    font-family: var(--font-heading);
    color: var(--accent-gold);
    margin-bottom: 1rem;
    font-size: 1.3rem;
  }
  
  .note-hints {
    margin-top: 1rem;
    font-size: 0.9rem;
    opacity: 0.8;
    
    p {
      margin-bottom: 0.5rem;
    }
    
    ul {
      padding-left: 1.5rem;
    }
    
    li {
      margin-bottom: 0.3rem;
    }
  }
`;

export const NoteInput = styled.textarea`
  width: 100%;
  background-color: var(--background-paper);
  border: 1px solid var(--accent-brass);
  border-radius: 5px;
  padding: 1rem;
  font-family: var(--font-body);
  color: var(--text-dark);
  resize: vertical;
  
  &:focus {
    outline: none;
    border-color: var(--accent-gold);
    box-shadow: 0 0 5px rgba(212, 175, 55, 0.5);
  }
`;

export const AnalyzeButton = styled.button`
  background-color: var(--accent-gold);
  color: var(--primary-dark);
  font-family: var(--font-heading);
  font-size: 1.1rem;
  padding: 1rem;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  width: 100%;
  
  &:hover {
    background-color: var(--accent-copper);
    transform: translateY(-2px);
  }
  
  &:active {
    transform: translateY(0);
  }
`;
