import React from 'react';
import Notices from './notices';
//import './NoticeBoard.css'; // Optional for additional styling

const NoticeBoard = () => {
  // Simple way to check if user is secretary - modify as needed
  const isSecretary = window.location.pathname.includes('secretary');
  
  return (
    <div className="notice-board-container">
      {/*<h1>Community Notice Board</h1>*/}
      <Notices isSecretary={isSecretary} />
    </div>
  );
};

export default NoticeBoard;