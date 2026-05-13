// src/App.jsx
import React, { useEffect } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeContext';
import { ProtectedRoute } from './components/ProtectedRoute';

// Import page components
import Home from './pages/home';
import Services from './pages/services';
import Profile from './pages/profile';
import Contact from './pages/contact';
import Login from './pages/login';
import About from './pages/about';
import Aimodel from './pages/aimodel';
import ModelPricingPage from './pages/modelpricingpage';
import AuthCallback from './pages/AuthCallback'; // ✅ Added

import './index.css';

const App = () => {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  const router = createBrowserRouter([
    {
      children: [
        { path: "/", element: <Home /> },
        { path: "/services", element: <Services /> },
        { 
          path: "/profile", 
          element: (
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          )
        },
        { path: "/contact", element: <Contact /> },
        { path: "/about", element: <About /> },
        { path: "/login", element: <Login /> },
        { path: "/auth/callback", element: <AuthCallback /> }, // ✅ OAuth callback route
        { path: "/services/:modelId", element: <Aimodel /> },
        { path: "/pricing/:modelId", element: <ModelPricingPage /> },
      ],
    },
  ]);

  return (
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
};

export default App;