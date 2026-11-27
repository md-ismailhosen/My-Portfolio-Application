import { use } from 'react';
import { AuthContext } from '../context/AuthContext/AuthContext';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({children}) => {
    const { user, loading } = use(AuthContext);

    const location = useLocation();
    if(loading){
        return <span className="loading loading-spinner text-warning">....</span>
    }
    if(user){
        return children;
    }
    return <Navigate state={{ from: location.pathname }} to="/login" replace />;
};

export default PrivateRoute;