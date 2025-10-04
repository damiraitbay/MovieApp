import axios from 'axios';
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';

function PostDetail() {
  const {id} = useParams()
  const[post, setPost] =  useState('')
  axios.get(`https://68848e23745306380a389d2e.mockapi.io/order/a1/Orders/${id}`)
  .then((res)=> {
     setPost(res.data)
  })
  return (
    <div>
      PostDetail
     <p>{post.name}</p>
     <p>{post.baga}</p>
     <p>{post.text}</p>
    </div>
  );
}

export default PostDetail;
