import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const FooterContainer = styled.footer`
  background-color: var(--primary-dark);
  border-top: 2px solid var(--accent-brass);
  padding: 1.5rem 0;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--accent-gold), transparent);
  }
`;

export const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
`;

export const FooterLogo = styled.div`
  font-family: var(--font-heading);
  font-size: 1.2rem;
  color: var(--accent-gold);
  letter-spacing: 1px;
`;

export const FooterLinks = styled.div`
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
  justify-content: center;
`;

export const FooterLink = styled(Link)`
  color: var(--text-light);
  font-size: 0.9rem;
  transition: color 0.3s ease;
  
  &:hover {
    color: var(--accent-gold);
  }
`;

export const Copyright = styled.div`
  font-size: 0.8rem;
  color: var(--text-light);
  opacity: 0.7;
  text-align: center;
  margin-top: 0.5rem;
`;
