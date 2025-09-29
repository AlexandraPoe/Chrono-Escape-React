import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../Navigation/Navbar';
import Footer from '../Footer/Footer';
import { LayoutContainer } from './Layout.styles';

const Layout = () => {
  return (
    <LayoutContainer>
      <Navbar />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </LayoutContainer>
  );
};

export default Layout;
