import React, { useEffect, useState } from 'react';
import axios from 'axios'
import { Link } from 'react-router-dom';
function MyPosts() {
  const[data, setData] =  useState([])
  useEffect(()=> {
  axios.get("https://68848e23745306380a389d2e.mockapi.io/order/a1/Orders")
  .then((res)=> setData(res.data) )
  }, [])

  return (
    <div>
      MyPosts
    {data.map((n)=>{
      return(
        <div>
       <Link to={`/myposts/${n.id}`}>{n.name}</Link>
          <p>{n.baga}</p>
          <p>{n.text}</p>
        </div>
      )
    })}
    </div>
  );
}

export default MyPosts;
