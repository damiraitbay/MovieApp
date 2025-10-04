import React from 'react';
import { useNavigate } from 'react-router-dom';
function Home() {
 const navigate = useNavigate()
  return (
    <div>
      Home
      <button onClick={()=> navigate('/myposts')}>my posts</button>
    </div>
  );
}

export default Home;
