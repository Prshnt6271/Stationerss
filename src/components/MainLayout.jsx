import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function MainLayout() {
  return (
    <>
      <Header />
      <div className="flex-grow">
        {/* Outlet is a placeholder for the actual page component */}
        <Outlet />
      </div>
      <Footer />
    </>
  );
}