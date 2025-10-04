import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './Dashboard';
import Login from './Login'
import ProtectedRoutes from './ProtectedRoutes';
function App() {
  const[isAuthenticated, setIsAuthenticated]=  useState(false)
  return (
    <div>
<Router>
  <Routes>
  <Route path='/login' element={<Login setIsAuthenticated={setIsAuthenticated}/>}/>
  <Route path="/dashboard" element={
    <ProtectedRoutes isAuthenticated={isAuthenticated}>
      <Dashboard/>
    </ProtectedRoutes>
  }/>
  </Routes>
</Router>
    </div>
  );
}

export default App;
