import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// If user is not logged in, redirect to login page
export default function PrivateRoute({ children }) {
  const { userInfo } = useAuth();
  return userInfo ? children : <Navigate to="/login" replace />;
}
