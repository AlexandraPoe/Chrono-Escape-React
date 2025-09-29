import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FooterContainer, 
  FooterContent, 
  FooterLogo, 
  FooterLinks,
  FooterLink,
  Copyright
} from './Footer.styles';

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterLogo>
          <span>Chrono-Escape Academy</span>
        </FooterLogo>
        
        <FooterLinks>
          <FooterLink to="/terms">Terms of Service</FooterLink>
          <FooterLink to="/privacy">Privacy Policy</FooterLink>
          <FooterLink to="/contact">Contact</FooterLink>
          <FooterLink to="/about">About</FooterLink>
        </FooterLinks>
        
        <Copyright>
          &copy; {new Date().getFullYear()} Chrono-Escape Academy. All rights reserved.
        </Copyright>
      </FooterContent>
    </FooterContainer>
  );
};

export default Footer;
