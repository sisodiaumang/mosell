// src/components/Layout.js
import React from 'react';
import { Outlet } from 'react-router-dom';
import { useTheme } from './ThemeContext';

import Navbar from './Navbar';
import Footer from './Footer';

const Layout = () => {
  const { theme } = useTheme();

  return (
    // ✅ REMOVED flex, flex-col, and min-h-screen.
    // We are keeping overflow-x-hidden to fix the double scrollbar issue.
    <div
      className="overflow-x-hidden bg-background text-foreground"
      data-theme={theme === 'light' ? 'lightTheme' : 'darkTheme'}
    >
      <Navbar />

      {/* ✅ REMOVED flex-grow. The main content will now only be as tall as its content. */}
      <main>
        <Outlet /> {/* Your page content renders here */}
      </main>

      {/* The footer will now appear immediately after the main content. */}
    </div>
  );
};

export default Layout;