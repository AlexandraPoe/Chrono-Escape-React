import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const NavContainer = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 80px;
  background-color: ${props => props.scrolled ? 'rgba(26, 42, 58, 0.95)' : 'var(--primary-dark)'};
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
  z-index: 1000;
  transition: all 0.3s ease;
  box-shadow: ${props => props.scrolled ? '0 2px 10px rgba(0, 0, 0, 0.3)' : 'none'};
  border-bottom: 2px solid var(--accent-brass);
`;

export const Logo = styled(Link)`
  display: flex;
  align-items: center;
  
  .logo-text {
    font-family: var(--font-heading);
    font-size: 1.5rem;
    color: var(--accent-gold);
    letter-spacing: 1px;
    text-transform: uppercase;
  }
`;

export const NavLinks = styled.nav`
  display: flex;
  gap: 1.5rem;
`;

export const NavItem = styled(Link)`
  display: flex;
  flex-direction: column;
  align-items: center;
  color: var(--text-light);
  padding: 0.5rem;
  transition: all 0.3s ease;
  position: relative;
  
  &:hover, &.active {
    color: var(--accent-gold);
    
    &::after {
      width: 100%;
    }
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 0;
    height: 2px;
    background-color: var(--accent-gold);
    transition: width 0.3s ease;
  }
`;

export const NavIcon = styled.div`
  font-size: 1.5rem;
  margin-bottom: 0.25rem;
`;

export const NavText = styled.span`
  font-size: 0.8rem;
  font-weight: 500;
`;

export const ProfileButton = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: var(--primary-medium);
  color: var(--text-light);
  font-size: 1.2rem;
  transition: all 0.3s ease;
  border: 1px solid var(--accent-brass);
  
  &:hover {
    background-color: var(--accent-gold);
    color: var(--primary-dark);
  }
`;

export const GearDecoration = styled.div`
  position: absolute;
  background-image: url('/src/assets/gear.svg');
  background-size: contain;
  background-repeat: no-repeat;
  opacity: 0.2;
  z-index: -1;
  
  &.gear-1 {
    width: 60px;
    height: 60px;
    top: -20px;
    left: 20px;
    animation: rotate 20s linear infinite;
  }
  
  &.gear-2 {
    width: 40px;
    height: 40px;
    bottom: -10px;
    right: 40px;
    animation: rotate-reverse 15s linear infinite;
  }
  
  @keyframes rotate {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  
  @keyframes rotate-reverse {
    from { transform: rotate(360deg); }
    to { transform: rotate(0deg); }
  }
`;
