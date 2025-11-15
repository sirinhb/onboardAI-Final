import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, requiredRole }) => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  return user.role !== requiredRole ? <Navigate to="/" replace /> : children;
};

export default ProtectedRoute;