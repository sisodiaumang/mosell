import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function AuthCallback() {
  const navigate = useNavigate();

  useEffect(() => {
    // Handle the OAuth callback
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        navigate('/profile');
      } else {
        navigate('/login');
      }
    });
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-light-background dark:bg-dark-blue">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-medium-blue border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-dark-blue dark:text-light-background">Completing sign in...</p>
      </div>
    </div>
  );
}