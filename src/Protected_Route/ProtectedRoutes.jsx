import React from 'react';
import { Navigate } from 'react-router-dom';
function ProtectedRoutes({isAuthenticated, children}) {
   return  isAuthenticated ? children : <Navigate to='/login'/>
}

export default ProtectedRoutes;
