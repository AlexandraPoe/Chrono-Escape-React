import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { FaCompass, FaComments, FaGlasses, FaChartLine, FaUser } from 'react-icons/fa';
import { 
  NavContainer, 
  Logo, 
  NavLinks, 
  NavItem, 
  NavIcon, 
  NavText,
  ProfileButton,
  GearDecoration
} from './Navbar.styles';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/explorations', icon: <FaCompass />, text: 'Explorations' },
    { path: '/debate-simulations', icon: <FaComments />, text: 'Debate Simulations' },
    { path: '/historical-lens', icon: <FaGlasses />, text: 'Historical Lens' },
    { path: '/pattern-identification', icon: <FaChartLine />, text: 'Pattern Identification' }
  ];

  return (
    <NavContainer scrolled={scrolled}>
      <GearDecoration className="gear-1" />
      <GearDecoration className="gear-2" />
      
      <Logo to="/">
        <span className="logo-text">Chrono-Escape Academy</span>
      </Logo>
      
      <NavLinks>
        {navItems.map((item) => (
          <NavItem 
            key={item.path} 
            to={item.path}
            className={location.pathname === item.path ? 'active' : ''}
          >
            <NavIcon>{item.icon}</NavIcon>
            <NavText>{item.text}</NavText>
          </NavItem>
        ))}
      </NavLinks>
      
      <ProfileButton to="/profile">
        <FaUser />
      </ProfileButton>
    </NavContainer>
  );
};

export default Navbar;
