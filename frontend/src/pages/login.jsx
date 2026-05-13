// src/pages/login.js
import React from 'react';
import Auth from '../components/auth'; // Assuming this is the mobile version
import LoginPage from '../components/tlogin'; // Desktop version
import { useIsMobile } from '../hooks/useIsMobile';
import Navbar from '../components/navbar';
import Footer from '../components/footer';

const Login = () => {
  const isMobile = useIsMobile();

  return (
    // ✅ This wrapper now creates a flex container that's at least the full height of the screen.
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* ✅ This main element will now grow to fill all available space, pushing the footer down. */}
      <main className="flex-grow flex flex-col">
        {isMobile ? <Auth /> : <LoginPage />}
      </main>

      <Footer />
    </div>
  );
};

export default Login;