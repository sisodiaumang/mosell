import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-light-background dark:bg-dark-blue">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-medium-blue border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-dark-blue dark:text-light-background">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};