import React from 'react';
import tyImage from './assets/ty.png'; // Adjust relative path as needed

export default function Sidebar() {
  return (
    <div className="m-3">
    <div className='d-flex flex-column gap-3'>
      <img className="logotext" src={tyImage} alt="Logo" />
      <div><i className="bi bi-house-heart-fill"></i>home</div>
      <div><i className="bi bi-search-heart"></i>search</div>
      <div><i className="bi bi-balloon-heart-fill"></i>explore</div>
      <div><i className="bi bi-camera-reels"></i>reels</div>
      <div><i className="bi bi-send"></i>messages</div>
      <div><i className="bi bi-hypnotize"></i>notification</div>
      <div><i className="bi bi-calendar-plus-fill"></i>create</div>
      <div><i className="bi bi-person-circle"></i>profile</div>
    </div>
    <div  className='position-fixed bottom-0 d-flex flex-column gap-3'>
        <div><i className="bi bi-fire"></i>threds</div>
        <div><i className="bi bi-three-dots"></i>more</div>
    </div>
    </div>
  );
}
