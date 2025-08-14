import React from 'react'
import Stories from './stories';
import Post from './post';

function feed() {
  return (
    <div>
      <div><Stories/></div>
      <div><Post/></div>
    </div>
  );
};

export default feed;
