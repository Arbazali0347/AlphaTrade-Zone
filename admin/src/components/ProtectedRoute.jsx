import { Navigate } from 'react-router-dom';
import { useAdmin } from '../Context/useAdmin';

const ProtectedRoute = ({ children }) => {
    const { token } = useAdmin();

    // Agar token nahi hai, to login page pe bhej do
    if (!token) {
        return <Navigate to="/" replace />;
    }

    // Agar token hai, to baki page dikhao
    return children;
};

export default ProtectedRoute;