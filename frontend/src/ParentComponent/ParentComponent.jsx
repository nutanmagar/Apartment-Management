import React from 'react';
import NotificationPage from './NotificationPage';

const ParentComponent = () => {
  // Simulating fetching or hardcoding the current user
  const currentUser = {
    id: 1,  // Ensure this matches an existing user in your system
    name: "Abhi Sharma",
    email: "1-101A1@residence.com"
  };

  return (
    <div>
      <NotificationPage currentUser={currentUser} />
    </div>
  );
};

export default ParentComponent;
