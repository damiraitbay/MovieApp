import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import MyPosts from './MyPosts';
import PostDetail from './PostDetail';
function App() {
  return (
   <div>
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/myposts" element={<MyPosts/>}/>
        <Route path="/myposts/:id" element={<PostDetail/>}/>
      </Routes>
    </Router>
   </div>
  );
}

export default App;
