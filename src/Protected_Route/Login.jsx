import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
function Login({setIsAuthenticated}) {
  const[email, setEmail] =  useState()
  const[password, setPassword] =  useState()
  const navigate = useNavigate()
  function handleLogin(){
    if(email=='admin@gmail.com' && password=='12345678'){

    setIsAuthenticated(true)
    } 
    else{
     alert('Құпиясөз немесе емайл дұрыс емес')
    }
    navigate('/dashboard')
  }
  return (
    <div>
      <input type="email" onChange={(e)=> setEmail(e.target.value)}/>
    <input type="password" onChange={(e)=> setPassword(e.target.value)}/>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
