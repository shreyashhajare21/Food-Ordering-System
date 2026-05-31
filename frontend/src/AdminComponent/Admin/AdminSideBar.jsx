import React from "react";
import { Drawer, Divider, useMediaQuery } from "@mui/material";
import { Dashboard, ShoppingBag, ShopTwo, Category, Fastfood, Event, AdminPanelSettings, Logout } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../../component/State/Authentication/Action";

const drawerWidth = 240;

const menu = [
  { title: "Dashboard", icon: <Dashboard />, path: "/" },
  { title: "Orders", icon: <ShoppingBag />, path: "/orders" },
  { title: "Menu", icon: <ShopTwo />, path: "/menu" },
  { title: "Food Category", icon: <Category />, path: "/category" },
  { title: "Ingredients", icon: <Fastfood />, path: "/ingredients" },
  { title: "Events", icon: <Event />, path: "/events" },
  { title: "Details", icon: <AdminPanelSettings />, path: "/details" },
  { title: "Logout", icon: <Logout />, path: "/" },
];

const AdminSideBar = ({ handleClose }) => {
  const isSmallScreen = useMediaQuery("(max-width:1080px)");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleNavigate = (item) => {
    if (item.title === "Logout") {
      dispatch(logout());
      navigate("/");
    } else {
      navigate(`/admin/restaurants${item.path}`);
    }
    handleClose();
  };

  return (
    <Drawer
      variant={isSmallScreen ? "temporary" : "permanent"}
      open={true}
      onClose={handleClose}
      anchor="left"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
        },
        zIndex: 1300, 
      }}
    >
      <div className="h-full flex flex-col justify-start pt-10 space-y-6 px-4">
        {menu.map((item, index) => (
          <div key={item.title}>
            <div
              onClick={() => handleNavigate(item)}
              className="flex items-center gap-4 cursor-pointer hover:bg-gray-700 rounded p-2"
            >
              {item.icon}
              <span>{item.title}</span>
            </div>
            {index !== menu.length - 1 && <Divider />}
          </div>
        ))}
      </div>
    </Drawer>
  );
};

export default AdminSideBar;