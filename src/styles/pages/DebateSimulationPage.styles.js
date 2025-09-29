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

export const DebateInterface = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

export const DebateCharacters = styled.div`
  display: flex;
  justify-content: space-around;
  align-items: center;
  margin-bottom: 2rem;
  
  .versus {
    font-family: var(--font-heading);
    font-size: 2rem;
    color: var(--accent-gold);
    text-shadow: 0 0 10px rgba(212, 175, 55, 0.5);
  }
`;

export const CharacterAvatar = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  
  .avatar-image {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    border: 3px solid var(--accent-brass);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
    background-size: cover;
    background-position: center;
    margin-bottom: 1rem;
  }
  
  &.hamilton .avatar-image {
    background-image: url('/src/assets/hamilton.jpg');
  }
  
  &.jefferson .avatar-image {
    background-image: url('/src/assets/jefferson.jpg');
  }
`;

export const CharacterInfo = styled.div`
  text-align: center;
  
  h3 {
    font-family: var(--font-heading);
    color: var(--accent-gold);
    font-size: 1.3rem;
    margin-bottom: 0.5rem;
  }
  
  p {
    font-size: 0.9rem;
    color: var(--text-light);
    opacity: 0.8;
  }
`;

export const DebateContent = styled.div`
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

export const DebateHistory = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 2rem;
  max-height: 400px;
  overflow-y: auto;
  padding-right: 1rem;
  
  &::-webkit-scrollbar {
    width: 8px;
  }
  
  &::-webkit-scrollbar-track {
    background: var(--primary-dark);
    border-radius: 10px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: var(--accent-brass);
    border-radius: 10px;
  }
`;

export const HistoryItem = styled.div`
  padding: 1.5rem;
  border-radius: 10px;
  position: relative;
  
  p {
    margin-bottom: 1rem;
    line-height: 1.6;
  }
  
  &.hamilton {
    background-color: rgba(212, 175, 55, 0.1);
    border-left: 4px solid var(--accent-gold);
    margin-right: 2rem;
  }
  
  &.jefferson {
    background-color: rgba(184, 115, 51, 0.1);
    border-right: 4px solid var(--accent-copper);
    margin-left: 2rem;
    text-align: right;
    
    .key-points {
      justify-content: flex-end;
    }
  }
  
  &.user {
    background-color: rgba(205, 149, 117, 0.1);
    border: 1px dashed var(--accent-brass);
  }
  
  .key-points {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
`;

export const KeyPoint = styled.span`
  background-color: var(--primary-dark);
  color: var(--accent-gold);
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.8rem;
  display: inline-block;
`;

export const ArgumentBox = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const ArgumentInput = styled.textarea`
  flex: 1;
  background-color: var(--background-paper);
  border: 1px solid var(--accent-brass);
  border-radius: 5px;
  padding: 1rem;
  font-family: var(--font-body);
  color: var(--text-dark);
  resize: vertical;
  min-height: 100px;
  
  &:focus {
    outline: none;
    border-color: var(--accent-gold);
    box-shadow: 0 0 5px rgba(212, 175, 55, 0.5);
  }
`;

export const SubmitButton = styled.button`
  background-color: var(--accent-gold);
  color: var(--primary-dark);
  font-family: var(--font-heading);
  font-size: 1.1rem;
  padding: 1rem 2rem;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  align-self: flex-end;
  
  &:hover {
    background-color: var(--accent-copper);
    transform: translateY(-2px);
  }
  
  &:active {
    transform: translateY(0);
  }
  
  @media (max-width: 768px) {
    align-self: stretch;
  }
`;
