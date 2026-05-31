import { Divider, Drawer, useMediaQuery } from '@mui/material';
import React from 'react';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import FavoriteIcon from '@mui/icons-material/Favorite';
import HomeIcon from '@mui/icons-material/Home';
import EventIcon from '@mui/icons-material/Event';
import LogoutIcon from '@mui/icons-material/Logout';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../State/Authentication/Action';

const drawerWidth = 240;

const menu = [
  { title: "Orders", path: "orders", icon: <ShoppingBagIcon /> },
  { title: "Favorites", path: "favorites", icon: <FavoriteIcon /> },
  { title: "Address", path: "address", icon: <HomeIcon /> },
  { title: "Payments", path: "payment", icon: <AccountBalanceWalletIcon /> },
  { title: "Notifications", path: "notification", icon: <NotificationsActiveIcon /> },
  { title: "Events", path: "events", icon: <EventIcon /> },
  { title: "Logout", path: "/", icon: <LogoutIcon /> }
];

const ProfileNavigation = ({ open, handleClose }) => {
  const isSmallScreen = useMediaQuery("(max-width:1080px)");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleNavigate = (item) => {
    if (item.title === "Logout") {
      dispatch(logout());
      navigate("/")
    }

    else
    {
      navigate(`/my-profile/${item.title.toLowerCase()}`);
    }
    
  };

  return (

    <Drawer
        variant={isSmallScreen ? "temporary" : "permanent"}
        open={isSmallScreen ? open : true}
        onClose={handleClose}
        anchor="left"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            position: isSmallScreen ? 'fixed' : 'relative'
          },
        }}
      >
      <div className="h-full flex flex-col text-lg gap-6 pt-16 px-4">
        {menu.map((item, i) => (
          <React.Fragment key={i}>
            <div
              onClick={() => handleNavigate(item)}
              className="flex items-center space-x-4 cursor-pointer hover:bg-gray-800 p-2 rounded transition"
            >
              {item.icon}
              <span>{item.title}</span>
            </div>
            {i !== menu.length - 1 && <Divider />}
          </React.Fragment>
        ))}
      </div>
    </Drawer>
  );
};

export default ProfileNavigation;