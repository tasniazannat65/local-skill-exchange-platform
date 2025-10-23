import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router';
import { AuthContext } from '../Provider/AuthContext';

const PrivateRoute = ({children}) => {
    const {user} = useContext(AuthContext);
    const location = useLocation();
    if(user && user.email){
        return children;
    }
    return <Navigate state={location.pathname} to={'/auth/login'}></Navigate>;
};

export default PrivateRoute;