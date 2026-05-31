import React, { useState } from 'react';
import ProfileNavigation from './ProfileNavigation';
import { Outlet } from 'react-router-dom';

const Profile = () => {
  const [openSidebar, setSidebar] = useState(false);

  return (
    <div className="flex">
      <ProfileNavigation
        open={openSidebar}
        handleClose={() => setSidebar(false)}
      />

      <div className="flex-1 p-6">
        <Outlet />
      </div>
    </div>
  );
};

export default Profile;